import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import zlib from "node:zlib";
import express from "express";
import {
  buildProxiedUrl,
  createDataProxyMiddleware,
  DEFAULT_EOX_MCP_PUBLIC_URL,
  isBlockedHostname,
  isBlockedIpAddress,
  resolveRequestPublicBaseUrl,
  validateProxyTargetUrl,
} from "../proxy.js";
import {
  EOX_MCP_DIRECT_ORIGINS_META,
  EOX_MCP_PROXY_BASE_META,
  installRuntimeProxyInterceptor,
  readRuntimeProxyConfig,
  rewriteRuntimeUrl,
} from "../ui/proxy-fetch.js";

/**
 * Start an HTTP server on an ephemeral loopback port.
 *
 * @param {import("node:http").RequestListener} handler
 * @returns {Promise<{ server: import("node:http").Server; port: number; baseUrl: string }>}
 */
function listenEphemeral(handler) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(handler);
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = /** @type {import("node:net").AddressInfo} */ (
        server.address()
      );
      resolve({
        server,
        port: addr.port,
        baseUrl: `http://127.0.0.1:${addr.port}`,
      });
    });
  });
}

/**
 * Close an HTTP server cleanly.
 *
 * @param {import("node:http").Server | undefined} server
 * @returns {Promise<void>}
 */
function closeServer(server) {
  if (!server) return Promise.resolve();
  return new Promise((resolve) => server.close(() => resolve()));
}

describe("mcp-server SSRF validation & URL rewriting (proxy.js)", () => {
  it("blocks loopback, RFC1918, CGNAT, link-local metadata, multicast, and IPv4-mapped IPv6 addresses", () => {
    const blockedIps = [
      "0.0.0.0",
      "0.1.2.3",
      "10.0.0.1",
      "10.255.255.254",
      "100.64.0.1",
      "100.127.255.254",
      "127.0.0.1",
      "127.0.1.1",
      "169.254.169.254",
      "169.254.0.1",
      "172.16.0.1",
      "172.31.255.254",
      "192.0.0.1",
      "192.168.0.1",
      "192.168.178.20",
      "198.18.0.1",
      "198.19.255.254",
      "224.0.0.1",
      "239.255.255.250",
      "240.0.0.1",
      "255.255.255.255",
      "::",
      "::1",
      "[::1]",
      "fc00::1",
      "fd12:3456:789a::1",
      "fe80::1",
      "fe80::1%eth0",
      "ff02::1",
      "::ffff:127.0.0.1",
      "::ffff:10.0.0.1",
      "::ffff:169.254.169.254",
      "[::ffff:169.254.169.254]",
      "::ffff:a9fe:a9fe",
      "64:ff9b::169.254.169.254",
      "2002:a9fe:a9fe::1",
    ];
    for (const ip of blockedIps) {
      assert.equal(
        isBlockedIpAddress(ip),
        true,
        `Expected IP '${ip}' to be blocked`,
      );
    }

    const publicIps = [
      "8.8.8.8",
      "1.1.1.1",
      "52.218.100.10",
      "100.63.255.254",
      "172.15.255.254",
      "172.32.0.1",
      "192.0.2.1",
      "2001:4860:4860::8888",
      "2606:4700:4700::1111",
      "::ffff:8.8.8.8",
    ];
    for (const ip of publicIps) {
      assert.equal(
        isBlockedIpAddress(ip),
        false,
        `Expected public IP '${ip}' to be allowed`,
      );
    }
  });

  it("validates hostnames, schemes, credentials, and preserves template tokens in buildProxiedUrl()", () => {
    assert.equal(isBlockedHostname("localhost"), true);
    assert.equal(isBlockedHostname("api.localhost"), true);
    assert.equal(isBlockedHostname("cluster.local"), true);
    assert.equal(isBlockedHostname("metadata.google.internal"), true);
    assert.equal(isBlockedHostname("internal"), true);
    assert.equal(
      isBlockedHostname("sentinel-cogs.s3.us-west-2.amazonaws.com"),
      false,
    );

    // Rejects http:// by default
    assert.equal(
      validateProxyTargetUrl("http://example.org/data.tif").valid,
      false,
    );
    // Rejects embedded credentials
    assert.equal(
      validateProxyTargetUrl("https://user:secret@example.org/data.tif").valid,
      false,
    );

    // Preserves {z}/{x}/{y}, {bbox-epsg-3857}, and .zarr subpaths verbatim
    const xyz = buildProxiedUrl(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      "https://elements.mcp.eox.at",
      { allowTemplates: true },
    );
    assert.deepEqual(xyz, {
      valid: true,
      url: "https://elements.mcp.eox.at/proxy/https/tile.openstreetmap.org/{z}/{x}/{y}.png",
    });

    const wms = buildProxiedUrl(
      "https://ows.example.org/wms?SERVICE=WMS&BBOX={bbox-epsg-3857}",
      "https://elements.mcp.eox.at/",
      { allowTemplates: true },
    );
    assert.deepEqual(wms, {
      valid: true,
      url: "https://elements.mcp.eox.at/proxy/https/ows.example.org/wms?SERVICE=WMS&BBOX={bbox-epsg-3857}",
    });

    const zarr = buildProxiedUrl(
      "https://s3.eu-central-1.amazonaws.com/bucket/cube.zarr/measurements/reflectance",
      "http://localhost:3000",
    );
    assert.deepEqual(zarr, {
      valid: true,
      url: "http://localhost:3000/proxy/https/s3.eu-central-1.amazonaws.com/bucket/cube.zarr/measurements/reflectance",
    });
  });

  it("derives public origin from --public-url, EOX_MCP_PUBLIC_URL, or x-forwarded-* / host headers", () => {
    const prevEnv = process.env.EOX_MCP_PUBLIC_URL;
    delete process.env.EOX_MCP_PUBLIC_URL;
    try {
      assert.equal(
        resolveRequestPublicBaseUrl(
          { headers: { host: "localhost:3000" }, protocol: "http" },
          "https://custom.mcp.example.org/",
        ),
        "https://custom.mcp.example.org",
      );

      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: {
            "x-forwarded-proto": "https",
            "x-forwarded-host": "elements.mcp.eox.at",
            host: "127.0.0.1:3000",
          },
        }),
        "https://elements.mcp.eox.at",
      );

      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: { host: "localhost:3000" },
          protocol: "http",
        }),
        "http://localhost:3000",
      );

      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: { host: "127.0.0.1:3000" },
          protocol: "http",
        }),
        "http://127.0.0.1:3000",
      );

      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: { host: "[::1]:3000" },
          protocol: "http",
        }),
        "http://[::1]:3000",
      );

      // Falls back to DEFAULT_EOX_MCP_PUBLIC_URL when reverse-proxied with a loopback Host
      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: {
            "x-forwarded-proto": "https",
            host: "[::1]:3000",
          },
        }),
        DEFAULT_EOX_MCP_PUBLIC_URL,
      );

      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: {
            "x-forwarded-proto": "https",
            host: "127.0.0.1:3000",
          },
        }),
        DEFAULT_EOX_MCP_PUBLIC_URL,
      );

      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: {
            "x-forwarded-proto": "https",
            host: "localhost:3000",
          },
        }),
        DEFAULT_EOX_MCP_PUBLIC_URL,
      );

      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: {
            "x-forwarded-for": "1.2.3.4",
            host: "[::1]:3000",
          },
        }),
        DEFAULT_EOX_MCP_PUBLIC_URL,
      );

      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: {
            forwarded: "for=1.2.3.4;proto=https",
            host: "[::1]:3000",
          },
        }),
        DEFAULT_EOX_MCP_PUBLIC_URL,
      );

      // Falls back when x-forwarded-host itself is a loopback host behind https / x-forwarded-for
      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: {
            "x-forwarded-proto": "https",
            "x-forwarded-host": "localhost:3000",
            host: "[::1]:3000",
          },
        }),
        DEFAULT_EOX_MCP_PUBLIC_URL,
      );

      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: {
            "x-forwarded-for": "1.2.3.4",
            "x-forwarded-host": "127.0.0.1:3000",
          },
        }),
        DEFAULT_EOX_MCP_PUBLIC_URL,
      );

      // Preserves non-loopback x-forwarded-host even when Host is loopback
      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: {
            "x-forwarded-proto": "https",
            "x-forwarded-host": "elements.mcp.eox.at",
            host: "[::1]:3000",
          },
        }),
        "https://elements.mcp.eox.at",
      );

      // Rejects injected/malformed Host headers safely
      assert.equal(
        resolveRequestPublicBaseUrl({
          headers: { host: 'evil.example.org/bad"<script>' },
        }),
        DEFAULT_EOX_MCP_PUBLIC_URL,
      );
    } finally {
      if (prevEnv !== undefined) {
        process.env.EOX_MCP_PUBLIC_URL = prevEnv;
      }
    }
  });
});

describe("mcp-server /proxy Express 5 middleware integration", () => {
  const sampleBytes = Buffer.alloc(1024);
  for (let i = 0; i < sampleBytes.length; i++) {
    sampleBytes[i] = i % 251;
  }
  const gzippedZarrChunk = zlib.gzipSync(
    Buffer.from("geozarr-compressed-binary-chunk-payload"),
  );

  /** @type {import("node:http").Server} */
  let upstreamServer;
  /** @type {number} */
  let upstreamPort;
  /** @type {import("node:http").Server} */
  let proxyServer;
  /** @type {string} */
  let proxyBaseUrl;
  /** @type {import("node:http").Server} */
  let strictProxyServer;
  /** @type {string} */
  let strictProxyBaseUrl;
  /** @type {Array<{ url: string; method: string; headers: import("node:http").IncomingHttpHeaders }>} */
  const recordedUpstreamRequests = [];

  before(async () => {
    const upstream = await listenEphemeral((req, res) => {
      recordedUpstreamRequests.push({
        url: req.url || "",
        method: req.method || "",
        headers: req.headers,
      });

      if (req.url === "/cog/sample.tif") {
        res.setHeader("Accept-Ranges", "bytes");
        res.setHeader("Content-Type", "image/tiff");
        res.setHeader("ETag", '"cog-etag-1"');
        const rangeHeader = req.headers.range;
        if (typeof rangeHeader === "string") {
          const m = /^bytes=(\d+)-(\d+)$/.exec(rangeHeader);
          if (m) {
            const start = Number(m[1]);
            const end = Math.min(Number(m[2]), sampleBytes.length - 1);
            const slice = sampleBytes.subarray(start, end + 1);
            res.statusCode = 206;
            res.setHeader(
              "Content-Range",
              `bytes ${start}-${end}/${sampleBytes.length}`,
            );
            res.setHeader("Content-Length", String(slice.length));
            res.end(req.method === "HEAD" ? undefined : slice);
            return;
          }
        }
        res.statusCode = 200;
        res.setHeader("Content-Length", String(sampleBytes.length));
        res.end(req.method === "HEAD" ? undefined : sampleBytes);
        return;
      }

      if (req.url === "/cube.zarr/" || req.url === "/cube.zarr/zarr.json") {
        const body = JSON.stringify({
          zarr_format: 3,
          exactUrl: req.url,
        });
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(body);
        return;
      }

      if (req.url === "/cube.zarr/c/0/0/0") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/octet-stream");
        res.setHeader("Content-Encoding", "gzip");
        res.setHeader("Content-Length", String(gzippedZarrChunk.length));
        res.end(gzippedZarrChunk);
        return;
      }

      if (req.url === "/redirect-307") {
        res.statusCode = 307;
        res.setHeader(
          "Location",
          `http://127.0.0.1:${upstreamPort}/cog/sample.tif`,
        );
        res.end();
        return;
      }

      if (req.url === "/redirect-to-ssrf") {
        res.statusCode = 307;
        res.setHeader("Location", "http://169.254.169.254/latest/meta-data/");
        res.end();
        return;
      }

      if (req.url === "/slow") {
        // Intentionally delay response beyond short timeout test
        setTimeout(() => {
          res.statusCode = 200;
          res.end("late");
        }, 300);
        return;
      }

      if (req.url === "/oversized.bin") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/octet-stream");
        res.setHeader("Content-Length", "2048");
        res.end(Buffer.alloc(2048, 0xaa));
        return;
      }

      if (req.url === "/oversized-chunked.bin") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/octet-stream");
        res.write(Buffer.alloc(600, 0xbb));
        res.end(Buffer.alloc(600, 0xcc));
        return;
      }

      res.statusCode = 404;
      res.end("Not Found");
    });
    upstreamServer = upstream.server;
    upstreamPort = upstream.port;

    const app = express();
    app.use(
      "/proxy",
      createDataProxyMiddleware({
        allowHttp: true,
        allowPrivateNetworks: true,
        maxBytes: 1500,
      }),
    );
    app.use(express.json());
    const proxy = await listenEphemeral(app);
    proxyServer = proxy.server;
    proxyBaseUrl = proxy.baseUrl;

    const strictApp = express();
    strictApp.use(
      "/proxy",
      createDataProxyMiddleware({
        allowHttp: true,
        allowPrivateNetworks: false,
        lookup: async (hostname) => {
          if (hostname === "rebind.attacker.example.org") {
            return [
              { address: "93.184.216.34", family: 4 },
              { address: "169.254.169.254", family: 4 },
            ];
          }
          if (hostname === "public-redirect.example.org") {
            // Simulate DNS resolving to a public IP initially; the server will test redirect target validation
            return [{ address: "127.0.0.1", family: 4 }];
          }
          return [{ address: "127.0.0.1", family: 4 }];
        },
      }),
    );
    const strictProxy = await listenEphemeral(strictApp);
    strictProxyServer = strictProxy.server;
    strictProxyBaseUrl = strictProxy.baseUrl;
  });

  after(async () => {
    await Promise.all([
      closeServer(proxyServer),
      closeServer(strictProxyServer),
      closeServer(upstreamServer),
    ]);
  });

  it("handles OPTIONS preflight, HEAD, and exposes Range CORS headers for sandboxed iframes", async () => {
    const optRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/cog/sample.tif`,
      { method: "OPTIONS" },
    );
    assert.equal(optRes.status, 204);
    assert.equal(optRes.headers.get("access-control-allow-origin"), "*");
    assert.ok(
      optRes.headers.get("access-control-allow-methods")?.includes("GET"),
    );
    assert.ok(
      optRes.headers.get("access-control-allow-headers")?.includes("Range"),
    );
    const expose = optRes.headers.get("access-control-expose-headers") || "";
    assert.ok(expose.includes("Content-Range"));
    assert.ok(expose.includes("Content-Length"));
    assert.ok(expose.includes("Accept-Ranges"));

    const headRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/cog/sample.tif`,
      { method: "HEAD" },
    );
    assert.equal(headRes.status, 200);
    assert.equal(headRes.headers.get("content-length"), "1024");
    assert.equal(headRes.headers.get("accept-ranges"), "bytes");
    assert.equal((await headRes.arrayBuffer()).byteLength, 0);
  });

  it("streams 206 Partial Content HTTP Range reads byte-accurately and strips sensitive headers", async () => {
    recordedUpstreamRequests.length = 0;
    const rangeRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/cog/sample.tif`,
      {
        headers: {
          Range: "bytes=100-199",
          Cookie: "session=secret",
          Authorization: "Bearer super-secret",
        },
      },
    );
    assert.equal(rangeRes.status, 206);
    assert.equal(rangeRes.headers.get("content-range"), "bytes 100-199/1024");
    assert.equal(rangeRes.headers.get("content-length"), "100");
    assert.ok(
      rangeRes.headers
        .get("access-control-expose-headers")
        ?.includes("Content-Range"),
    );

    const buf = Buffer.from(await rangeRes.arrayBuffer());
    assert.equal(buf.length, 100);
    assert.deepEqual(buf, sampleBytes.subarray(100, 200));

    const upstreamReq = recordedUpstreamRequests[0];
    assert.ok(upstreamReq);
    assert.equal(upstreamReq.headers.range, "bytes=100-199");
    assert.equal(upstreamReq.headers["accept-encoding"], "identity");
    assert.equal(upstreamReq.headers.cookie, undefined);
    assert.equal(upstreamReq.headers.authorization, undefined);
  });

  it("preserves GeoZarr trailing slashes and raw compressed Content-Encoding byte streams", async () => {
    const dirRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/cube.zarr/`,
    );
    assert.equal(dirRes.status, 200);
    assert.deepEqual(await dirRes.json(), {
      zarr_format: 3,
      exactUrl: "/cube.zarr/",
    });

    // Verify raw node:http check that proxy did NOT decompress Content-Encoding: gzip on the wire
    const rawChunk = await new Promise((resolve, reject) => {
      http
        .get(
          `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/cube.zarr/c/0/0/0`,
          (res) => {
            /** @type {Buffer[]} */
            const chunks = [];
            res.on("data", (c) => chunks.push(c));
            res.on("end", () =>
              resolve({
                statusCode: res.statusCode,
                headers: res.headers,
                body: Buffer.concat(chunks),
              }),
            );
          },
        )
        .on("error", reject);
    });
    assert.equal(rawChunk.statusCode, 200);
    assert.equal(rawChunk.headers["content-encoding"], "gzip");
    assert.equal(
      rawChunk.headers["content-length"],
      String(gzippedZarrChunk.length),
    );
    assert.deepEqual(rawChunk.body, gzippedZarrChunk);
  });

  it("follows 307 redirects with Range headers, rejects POST with 405, and enforces maxBytes cap", async () => {
    const redirRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/redirect-307`,
      { headers: { Range: "bytes=0-31" } },
    );
    assert.equal(redirRes.status, 206);
    assert.equal(redirRes.headers.get("content-range"), "bytes 0-31/1024");
    assert.deepEqual(
      Buffer.from(await redirRes.arrayBuffer()),
      sampleBytes.subarray(0, 32),
    );

    const postRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/cog/sample.tif`,
      { method: "POST", body: "{}" },
    );
    assert.equal(postRes.status, 405);
    assert.equal(postRes.headers.get("allow"), "GET, HEAD, OPTIONS");
    assert.equal(postRes.headers.get("access-control-allow-origin"), "*");

    const tooLargeRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/oversized.bin`,
    );
    assert.equal(tooLargeRes.status, 413);

    // Self-loop targeting /proxy on same host returns 508 Loop Detected
    const proxyHost = new URL(proxyBaseUrl).host;
    const loopRes = await fetch(
      `${proxyBaseUrl}/proxy/http/${proxyHost}/proxy/http/127.0.0.1:${upstreamPort}/cog/sample.tif`,
    );
    assert.equal(loopRes.status, 508);

    // Upstream timeout returns 504 Gateway Timeout
    const timeoutApp = express();
    timeoutApp.use(
      "/proxy",
      createDataProxyMiddleware({
        allowHttp: true,
        allowPrivateNetworks: true,
        timeoutMs: 50,
      }),
    );
    const timeoutSrv = await listenEphemeral(timeoutApp);
    try {
      const slowRes = await fetch(
        `${timeoutSrv.baseUrl}/proxy/http/127.0.0.1:${upstreamPort}/slow`,
      );
      assert.equal(slowRes.status, 504);
    } finally {
      await closeServer(timeoutSrv.server);
    }
  });

  it("blocks SSRF private/loopback/metadata IPs, localhost, and DNS-rebinding records when allowPrivateNetworks is false", async () => {
    const ssrfPaths = [
      "/proxy/http/127.0.0.1/latest",
      "/proxy/http/10.0.0.1/internal",
      "/proxy/http/169.254.169.254/latest/meta-data/",
      "/proxy/http/[::1]/secret",
      "/proxy/http/[::ffff:169.254.169.254]/latest/meta-data/",
      "/proxy/http/localhost:3000/health",
      "/proxy/http/rebind.attacker.example.org/cube.zarr/zarr.json",
    ];

    for (const path of ssrfPaths) {
      const res = await fetch(`${strictProxyBaseUrl}${path}`);
      assert.equal(
        res.status,
        403,
        `Expected ${path} to be rejected with 403, got ${res.status}`,
      );
      assert.equal(res.headers.get("access-control-allow-origin"), "*");
    }
  });
});

describe("mcp-server client-side runtime sub-URL interceptor (ui/proxy-fetch.js)", () => {
  it("rewrites non-allowlisted https:// fetch and XHR sub-URLs while keeping direct-origins untouched", async () => {
    const mockDoc = /** @type {any} */ ({
      querySelector(/** @type {string} */ sel) {
        if (sel.includes(EOX_MCP_PROXY_BASE_META)) {
          return {
            getAttribute: () => "https://elements.mcp.eox.at",
          };
        }
        if (sel.includes(EOX_MCP_DIRECT_ORIGINS_META)) {
          return {
            getAttribute: () =>
              "https://tiles.maps.eox.at,https://s2maps-tiles.eu,https://s3.explorer.eopf.copernicus.eu",
          };
        }
        return null;
      },
    });

    const cfg = readRuntimeProxyConfig(mockDoc);
    assert.ok(cfg);
    assert.equal(cfg.proxyBaseUrl, "https://elements.mcp.eox.at");
    assert.ok(cfg.directOrigins.has("https://tiles.maps.eox.at"));
    assert.ok(cfg.directOrigins.has("https://s3.explorer.eopf.copernicus.eu"));

    assert.equal(
      rewriteRuntimeUrl(
        "https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/4/5/8.jpg",
        cfg,
      ),
      "https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/4/5/8.jpg",
    );
    assert.equal(
      rewriteRuntimeUrl(
        "https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/TCI.tif",
        cfg,
      ),
      "https://elements.mcp.eox.at/proxy/https/sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/TCI.tif",
    );
    // Already-proxied URL is never double-proxied
    assert.equal(
      rewriteRuntimeUrl(
        "https://elements.mcp.eox.at/proxy/https/sentinel-cogs.s3.us-west-2.amazonaws.com/TCI.tif",
        cfg,
      ),
      "https://elements.mcp.eox.at/proxy/https/sentinel-cogs.s3.us-west-2.amazonaws.com/TCI.tif",
    );

    /** @type {string[]} */
    const fetchedUrls = [];
    /** @type {string[]} */
    const xhrUrls = [];

    class MockXhr {
      /**
       * @param {string} _method
       * @param {string} url
       */
      open(_method, url) {
        xhrUrls.push(String(url));
      }
    }

    const mockGlobal = /** @type {any} */ ({
      document: mockDoc,
      Request,
      XMLHttpRequest: MockXhr,
      fetch: async (/** @type {any} */ input) => {
        const u =
          typeof input === "string"
            ? input
            : input instanceof URL
              ? input.href
              : input.url;
        fetchedUrls.push(u);
        return { ok: true };
      },
    });

    installRuntimeProxyInterceptor(mockGlobal);

    await mockGlobal.fetch(
      "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2A",
    );
    await mockGlobal.fetch(
      new Request(
        "https://s3.explorer.eopf.copernicus.eu/bucket/cube.zarr/zarr.json",
      ),
    );
    const xhr = new MockXhr();
    xhr.open("GET", "https://wmts.example.org/tiles/5/10/12.png");

    assert.deepEqual(fetchedUrls, [
      "https://elements.mcp.eox.at/proxy/https/earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2A",
      "https://s3.explorer.eopf.copernicus.eu/bucket/cube.zarr/zarr.json",
    ]);
    assert.deepEqual(xhrUrls, [
      "https://elements.mcp.eox.at/proxy/https/wmts.example.org/tiles/5/10/12.png",
    ]);

    // Also verify HTMLImageElement.prototype.src & setAttribute("src", ...) rewriting
    class MockImg {
      constructor() {
        this._src = "";
        this.crossOrigin = null;
      }
      get src() {
        return this._src;
      }
      set src(v) {
        this._src = v;
      }
      /**
       * @param {string} name
       * @param {string} val
       */
      setAttribute(name, val) {
        if (name === "src") this._src = val;
      }
    }
    const mockGlobalWithImg = /** @type {any} */ ({
      document: mockDoc,
      HTMLImageElement: MockImg,
    });
    installRuntimeProxyInterceptor(mockGlobalWithImg);

    const img1 = new MockImg();
    img1.src = "https://wmts.example.org/tile/1/2/3.png";
    assert.equal(
      img1.src,
      "https://elements.mcp.eox.at/proxy/https/wmts.example.org/tile/1/2/3.png",
    );
    assert.equal(img1.crossOrigin, "anonymous");

    const img2 = new MockImg();
    img2.setAttribute(
      "src",
      "https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/1/2/3.jpg",
    );
    assert.equal(
      img2.src,
      "https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/1/2/3.jpg",
    );
    assert.equal(img2.crossOrigin, null);
  });
});
