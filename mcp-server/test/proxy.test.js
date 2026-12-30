import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import zlib from "node:zlib";
import express from "express";
import {
  BLOCKED_UPSTREAM_MIME_TYPES,
  buildProxiedUrl,
  createDataProxyMiddleware,
  DEFAULT_EOX_MCP_PUBLIC_URL,
  getBlockedUpstreamMimeType,
  isBlockedHostname,
  isBlockedIpAddress,
  PROXY_SECURITY_HEADERS,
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

      if (req.url === "/active/page.html") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(
          '<!doctype html><html><body><script>document.cookie="pwned=1; domain=.eox.at"</script></body></html>',
        );
        return;
      }

      if (req.url === "/active/page.xhtml") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/xhtml+xml");
        res.end(
          '<html xmlns="http://www.w3.org/1999/xhtml"><script>alert(1)</script></html>',
        );
        return;
      }

      if (req.url === "/active/icon.svg") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "image/svg+xml");
        res.end(
          '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(document.domain)"/>',
        );
        return;
      }

      if (req.url === "/active/app.js") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/javascript");
        res.end("window.__XSS_EXECUTED__ = true;");
        return;
      }

      if (req.url?.startsWith("/active/custom-mime?")) {
        const params = new URL(req.url, "http://127.0.0.1").searchParams;
        res.statusCode = 200;
        res.setHeader("Content-Type", params.get("type") || "text/html");
        res.end("ACTIVE_SCRIPT_PAYLOAD_MARKER");
        return;
      }

      if (req.url === "/features.geojson") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/geo+json; charset=utf-8");
        res.end(JSON.stringify({ type: "FeatureCollection", features: [] }));
        return;
      }

      if (req.url === "/tiles/0/0/0.pbf") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/vnd.mapbox-vector-tile");
        res.end(Buffer.from([0x1a, 0x03, 0x6d, 0x76, 0x74]));
        return;
      }

      if (req.url === "/wms-caps.xml") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/xml");
        res.end('<WMS_Capabilities version="1.3.0"/>');
        return;
      }

      if (req.url === "/no-content-type.bin") {
        res.statusCode = 200;
        res.removeHeader("Content-Type");
        res.end(Buffer.from([0xde, 0xad, 0xbe, 0xef]));
        return;
      }

      if (req.url === "/redirect-302-html-to-geojson") {
        res.statusCode = 302;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.setHeader(
          "Location",
          `http://127.0.0.1:${upstreamPort}/features.geojson`,
        );
        res.end(
          "<html><body>302 Found: Redirecting to GeoJSON...</body></html>",
        );
        return;
      }

      if (req.url === "/redirect-307-html-to-cog") {
        res.statusCode = 307;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.setHeader(
          "Location",
          `http://127.0.0.1:${upstreamPort}/cog/sample.tif`,
        );
        res.end("<html><body>307 Temporary Redirect to COG...</body></html>");
        return;
      }

      if (req.url === "/redirect-302-to-html") {
        res.statusCode = 302;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.setHeader(
          "Location",
          `http://127.0.0.1:${upstreamPort}/active/page.html`,
        );
        res.end("<html><body>Redirecting to HTML page...</body></html>");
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
      assert.equal(
        res.headers.get("content-security-policy"),
        "default-src 'none'; sandbox",
      );
      assert.equal(
        res.headers.get("cross-origin-resource-policy"),
        "cross-origin",
      );
      assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    }
  });

  it("sets sandbox CSP, cross-origin CORP, and nosniff headers on upstream and error /proxy responses", async () => {
    assert.equal(
      PROXY_SECURITY_HEADERS["Content-Security-Policy"],
      "default-src 'none'; sandbox",
    );
    assert.equal(
      PROXY_SECURITY_HEADERS["Cross-Origin-Resource-Policy"],
      "cross-origin",
    );
    assert.equal(PROXY_SECURITY_HEADERS["X-Content-Type-Options"], "nosniff");

    const assertSecurityHeaders = (/** @type {Response} */ res) => {
      assert.equal(
        res.headers.get("content-security-policy"),
        "default-src 'none'; sandbox",
      );
      assert.equal(
        res.headers.get("cross-origin-resource-policy"),
        "cross-origin",
      );
      assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    };

    // 200 GeoJSON response
    const geojsonRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/features.geojson`,
    );
    assert.equal(geojsonRes.status, 200);
    assertSecurityHeaders(geojsonRes);
    assert.deepEqual(await geojsonRes.json(), {
      type: "FeatureCollection",
      features: [],
    });

    // 206 Partial Content Range response
    const rangeRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/cog/sample.tif`,
      { headers: { Range: "bytes=0-15" } },
    );
    assert.equal(rangeRes.status, 206);
    assertSecurityHeaders(rangeRes);

    // Vector tile, XML capabilities, and missing Content-Type fallback
    const mvtRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/tiles/0/0/0.pbf`,
    );
    assert.equal(mvtRes.status, 200);
    assert.equal(
      mvtRes.headers.get("content-type"),
      "application/vnd.mapbox-vector-tile",
    );
    assertSecurityHeaders(mvtRes);

    const xmlRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/wms-caps.xml`,
    );
    assert.equal(xmlRes.status, 200);
    assert.equal(xmlRes.headers.get("content-type"), "application/xml");
    assertSecurityHeaders(xmlRes);

    const fallbackRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/no-content-type.bin`,
    );
    assert.equal(fallbackRes.status, 200);
    assert.equal(
      fallbackRes.headers.get("content-type"),
      "application/octet-stream",
    );
    assertSecurityHeaders(fallbackRes);
    assert.deepEqual(
      Buffer.from(await fallbackRes.arrayBuffer()),
      Buffer.from([0xde, 0xad, 0xbe, 0xef]),
    );

    // Error responses via sendJsonError (400 bad path, 405 bad method)
    const badPathRes = await fetch(`${proxyBaseUrl}/proxy/invalid-path`);
    assert.equal(badPathRes.status, 400);
    assertSecurityHeaders(badPathRes);

    const badMethodRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/features.geojson`,
      { method: "DELETE" },
    );
    assert.equal(badMethodRes.status, 405);
    assertSecurityHeaders(badMethodRes);
  });

  it("rejects active web document and script MIME types with HTTP 415 without streaming payload", async () => {
    // Unit-level MIME classification checks
    for (const mime of BLOCKED_UPSTREAM_MIME_TYPES) {
      assert.equal(getBlockedUpstreamMimeType(mime), mime);
      assert.equal(
        getBlockedUpstreamMimeType(`  ${mime.toUpperCase()} ; charset=utf-8 `),
        mime,
      );
    }
    assert.equal(
      getBlockedUpstreamMimeType("image/png, text/html; charset=utf-8"),
      "text/html",
    );
    for (const allowedMime of [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/tiff",
      "application/json",
      "application/geo+json",
      "application/vnd.mapbox-vector-tile",
      "application/x-protobuf",
      "application/octet-stream",
      "application/xml",
      "text/xml",
      "text/plain",
      undefined,
    ]) {
      assert.equal(
        getBlockedUpstreamMimeType(allowedMime),
        null,
        `Expected '${allowedMime}' to be permitted`,
      );
    }

    // End-to-end HTTP 415 checks for primary active document/script endpoints
    const blockedEndpoints = [
      {
        path: "/active/page.html",
        expectedMime: "text/html",
        forbiddenSnippet: "pwned=1",
      },
      {
        path: "/active/page.xhtml",
        expectedMime: "application/xhtml+xml",
        forbiddenSnippet: "alert(1)",
      },
      {
        path: "/active/icon.svg",
        expectedMime: "image/svg+xml",
        forbiddenSnippet: "onload=",
      },
      {
        path: "/active/app.js",
        expectedMime: "application/javascript",
        forbiddenSnippet: "__XSS_EXECUTED__",
      },
    ];

    for (const { path, expectedMime, forbiddenSnippet } of blockedEndpoints) {
      const res = await fetch(
        `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}${path}`,
      );
      assert.equal(
        res.status,
        415,
        `Expected ${path} (${expectedMime}) to be rejected with 415`,
      );
      assert.equal(
        res.headers.get("content-type"),
        "application/json; charset=utf-8",
      );
      assert.equal(
        res.headers.get("content-security-policy"),
        "default-src 'none'; sandbox",
      );
      assert.equal(
        res.headers.get("cross-origin-resource-policy"),
        "cross-origin",
      );
      assert.equal(res.headers.get("x-content-type-options"), "nosniff");

      const bodyText = await res.text();
      assert.equal(
        bodyText.includes(forbiddenSnippet),
        false,
        `Expected active payload from ${path} not to be streamed`,
      );
      const parsed = JSON.parse(bodyText);
      assert.ok(parsed.error.includes(expectedMime));
    }

    // Verify remaining blocked script MIME variants over HTTP as well
    for (const extraMime of [
      "text/javascript; charset=utf-8",
      "application/x-javascript",
      "text/ecmascript",
      "application/ecmascript",
      "text/vbscript",
    ]) {
      const res = await fetch(
        `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/active/custom-mime?type=${encodeURIComponent(extraMime)}`,
      );
      assert.equal(res.status, 415);
      const text = await res.text();
      assert.equal(text.includes("ACTIVE_SCRIPT_PAYLOAD_MARKER"), false);
    }

    // HEAD request to active HTML resource is also rejected with 415 and empty body
    const headHtmlRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/active/page.html`,
      { method: "HEAD" },
    );
    assert.equal(headHtmlRes.status, 415);
    assert.equal(
      headHtmlRes.headers.get("content-security-policy"),
      "default-src 'none'; sandbox",
    );
    assert.equal((await headHtmlRes.arrayBuffer()).byteLength, 0);
  });

  it("follows 302 and 307 redirects carrying Content-Type: text/html when final target is geospatial data", async () => {
    const redirGeojsonRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/redirect-302-html-to-geojson`,
    );
    assert.equal(redirGeojsonRes.status, 200);
    assert.equal(
      redirGeojsonRes.headers.get("content-type"),
      "application/geo+json; charset=utf-8",
    );
    assert.equal(
      redirGeojsonRes.headers.get("content-security-policy"),
      "default-src 'none'; sandbox",
    );
    assert.equal(
      redirGeojsonRes.headers.get("cross-origin-resource-policy"),
      "cross-origin",
    );
    assert.deepEqual(await redirGeojsonRes.json(), {
      type: "FeatureCollection",
      features: [],
    });

    const redirCogRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/redirect-307-html-to-cog`,
      { headers: { Range: "bytes=16-47" } },
    );
    assert.equal(redirCogRes.status, 206);
    assert.equal(redirCogRes.headers.get("content-type"), "image/tiff");
    assert.equal(redirCogRes.headers.get("content-range"), "bytes 16-47/1024");
    assert.deepEqual(
      Buffer.from(await redirCogRes.arrayBuffer()),
      sampleBytes.subarray(16, 48),
    );

    // Redirect whose final target is text/html is still rejected with 415
    const redirToHtmlRes = await fetch(
      `${proxyBaseUrl}/proxy/http/127.0.0.1:${upstreamPort}/redirect-302-to-html`,
    );
    assert.equal(redirToHtmlRes.status, 415);
    const errText = await redirToHtmlRes.text();
    assert.equal(errText.includes("pwned=1"), false);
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
