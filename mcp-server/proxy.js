import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import net from "node:net";

export const DEFAULT_EOX_MCP_PUBLIC_URL = "https://elements.mcp.eox.at";
export const DEFAULT_PROXY_TIMEOUT_MS = 30_000;
export const DEFAULT_PROXY_MAX_BYTES = 128 * 1024 * 1024;
export const DEFAULT_PROXY_MAX_REDIRECTS = 5;

export const PROXY_CORS_HEADERS = Object.freeze({
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers":
    "Range, If-Range, If-None-Match, If-Modified-Since, Accept, Content-Type",
  "Access-Control-Expose-Headers":
    "Content-Range, Content-Length, Accept-Ranges, ETag, Last-Modified, Content-Type, Content-Encoding",
});

const REDIRECT_STATUS_CODES = new Set([301, 302, 303, 307, 308]);

const FORWARDED_RESPONSE_HEADERS = [
  "content-type",
  "content-length",
  "content-range",
  "accept-ranges",
  "content-encoding",
  "cache-control",
  "etag",
  "last-modified",
  "expires",
];

// eslint-disable-next-line no-control-regex
const CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/;
const SAFE_HOST_HEADER_RE =
  /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*|\[[0-9a-fA-F:]+\])(?::\d{1,5})?$/;

class ProxyHttpError extends Error {
  /**
   * @param {number} statusCode
   * @param {string} message
   */
  constructor(statusCode, message) {
    super(message);
    this.name = "ProxyHttpError";
    this.statusCode = statusCode;
  }
}

/**
 * Strip surrounding `[` and `]` from an IPv6 literal hostname.
 *
 * @param {string} host
 * @returns {string}
 */
function stripIpv6Brackets(host) {
  if (host.startsWith("[") && host.endsWith("]")) {
    return host.slice(1, -1);
  }
  return host;
}

/**
 * Parse a dotted-quad IPv4 string into 4 byte octets, or `null` if invalid.
 *
 * @param {string} ipv4
 * @returns {[number, number, number, number] | null}
 */
function parseIpv4Octets(ipv4) {
  const parts = ipv4.split(".");
  if (parts.length !== 4) return null;
  /** @type {number[]} */
  const octets = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    if (part.length > 1 && part.startsWith("0")) return null;
    const n = Number(part);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    octets.push(n);
  }
  return /** @type {[number, number, number, number]} */ (octets);
}

/**
 * Check whether 4 IPv4 octets fall in any non-public / private / special-use range.
 *
 * Blocked IPv4 ranges:
 * - `0.0.0.0/8` ("this" network)
 * - `10.0.0.0/8` (RFC1918 private)
 * - `100.64.0.0/10` (RFC6598 CGNAT shared space)
 * - `127.0.0.0/8` (loopback)
 * - `169.254.0.0/16` (link-local & cloud instance metadata `169.254.169.254`)
 * - `172.16.0.0/12` (RFC1918 private)
 * - `192.0.0.0/24` (IETF protocol assignments)
 * - `192.168.0.0/16` (RFC1918 private)
 * - `198.18.0.0/15` (benchmarking)
 * - `224.0.0.0/4` (multicast)
 * - `240.0.0.0/4` (reserved & limited broadcast)
 *
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @param {number} _d
 * @returns {boolean}
 */
function isBlockedIpv4Octets(a, b, c, _d) {
  if (a === 0) return true;
  if (a === 10) return true;
  if (a === 100 && (b & 0xc0) === 64) return true;
  if (a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && (b & 0xf0) === 16) return true;
  if (a === 192 && b === 0 && c === 0) return true;
  if (a === 192 && b === 168) return true;
  if (a === 198 && (b & 0xfe) === 18) return true;
  if ((a & 0xf0) === 224) return true;
  if ((a & 0xf0) === 240) return true;
  return false;
}

/**
 * Expand a valid IPv6 string (including `::` compression and IPv4-embedded tails)
 * into 8 16-bit unsigned words, or `null` if invalid.
 *
 * @param {string} rawIpv6
 * @returns {number[] | null}
 */
function expandIpv6ToWords(rawIpv6) {
  let addr = rawIpv6.trim().toLowerCase();
  const zoneIdx = addr.indexOf("%");
  if (zoneIdx !== -1) {
    addr = addr.slice(0, zoneIdx);
  }

  const ipv4TailMatch = /:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/.exec(addr);
  if (ipv4TailMatch) {
    const octets = parseIpv4Octets(ipv4TailMatch[1]);
    if (!octets) return null;
    const hi = ((octets[0] << 8) | octets[1]).toString(16);
    const lo = ((octets[2] << 8) | octets[3]).toString(16);
    addr = `${addr.slice(0, ipv4TailMatch.index)}:${hi}:${lo}`;
  }

  const doubleColonParts = addr.split("::");
  if (doubleColonParts.length > 2) return null;

  const parseGroups = (/** @type {string} */ segment) => {
    if (!segment) return [];
    const tokens = segment.split(":");
    /** @type {number[]} */
    const words = [];
    for (const tok of tokens) {
      if (!/^[0-9a-f]{1,4}$/.test(tok)) return null;
      words.push(parseInt(tok, 16));
    }
    return words;
  };

  if (doubleColonParts.length === 1) {
    const words = parseGroups(doubleColonParts[0]);
    return words && words.length === 8 ? words : null;
  }

  const left = parseGroups(doubleColonParts[0]);
  const right = parseGroups(doubleColonParts[1]);
  if (!left || !right) return null;
  const missing = 8 - (left.length + right.length);
  if (missing < 1) return null;
  return [...left, ...new Array(missing).fill(0), ...right];
}

/**
 * Check whether an IPv4 or IPv6 literal belongs to a non-public / private / special-use range.
 *
 * @param {string} rawIp
 * @returns {boolean}
 */
export function isBlockedIpAddress(rawIp) {
  if (typeof rawIp !== "string" || !rawIp.trim()) return true;
  const trimmed = stripIpv6Brackets(rawIp.trim());

  // Any IPv6 address carrying a link-local zone identifier (`%eth0`) is non-global
  if (trimmed.includes("%")) return true;

  const ipVersion = net.isIP(trimmed);
  if (ipVersion === 4) {
    const octets = parseIpv4Octets(trimmed);
    if (!octets) return true;
    return isBlockedIpv4Octets(octets[0], octets[1], octets[2], octets[3]);
  }

  if (ipVersion === 6) {
    const words = expandIpv6ToWords(trimmed);
    if (!words || words.length !== 8) return true;
    const [w0, w1, w2, w3, w4, w5, w6, w7] = words;

    // Unspecified `::` or loopback `::1` or IPv4-compatible `::a.b.c.d`
    if (w0 === 0 && w1 === 0 && w2 === 0 && w3 === 0 && w4 === 0 && w5 === 0) {
      if (w6 === 0 && (w7 === 0 || w7 === 1)) return true;
      return isBlockedIpv4Octets(w6 >> 8, w6 & 0xff, w7 >> 8, w7 & 0xff);
    }

    // IPv4-mapped `::ffff:0:0/96`
    if (
      w0 === 0 &&
      w1 === 0 &&
      w2 === 0 &&
      w3 === 0 &&
      w4 === 0 &&
      w5 === 0xffff
    ) {
      return isBlockedIpv4Octets(w6 >> 8, w6 & 0xff, w7 >> 8, w7 & 0xff);
    }

    // Well-known NAT64 `64:ff9b::/96` and `64:ff9b:1::/48`
    if (w0 === 0x0064 && w1 === 0xff9b) {
      return isBlockedIpv4Octets(w6 >> 8, w6 & 0xff, w7 >> 8, w7 & 0xff);
    }

    // 6to4 `2002::/16` (embeds IPv4 in w1..w2)
    if (w0 === 0x2002) {
      return isBlockedIpv4Octets(w1 >> 8, w1 & 0xff, w2 >> 8, w2 & 0xff);
    }

    // Unique local `fc00::/7`
    if ((w0 & 0xfe00) === 0xfc00) return true;
    // Link-local `fe80::/10`
    if ((w0 & 0xffc0) === 0xfe80) return true;
    // Multicast `ff00::/8`
    if ((w0 & 0xff00) === 0xff00) return true;

    return false;
  }

  return true;
}

/**
 * Check whether a hostname is a disallowed local/internal name or blocked IP literal.
 *
 * @param {string} rawHostname
 * @param {{ allowPrivateNetworks?: boolean }} [options]
 * @returns {boolean}
 */
export function isBlockedHostname(rawHostname, options = {}) {
  if (typeof rawHostname !== "string" || !rawHostname.trim()) return true;
  if (CONTROL_CHAR_RE.test(rawHostname)) return true;

  const bare = stripIpv6Brackets(rawHostname.trim().toLowerCase()).replace(
    /\.+$/,
    "",
  );
  if (!bare) return true;

  if (options.allowPrivateNetworks === true) {
    return false;
  }

  if (
    bare === "localhost" ||
    bare.endsWith(".localhost") ||
    bare.endsWith(".local") ||
    bare.endsWith(".internal")
  ) {
    return true;
  }

  const ipVersion = net.isIP(bare);
  if (ipVersion !== 0) {
    return isBlockedIpAddress(bare);
  }

  // Bracketed or colon-containing non-IP host is invalid
  if (bare.includes(":")) return true;

  // Reject single-label unqualified internal hostnames (e.g. `http://internal/`, `https://metadata/`)
  if (!bare.includes(".")) return true;

  return false;
}

/**
 * Validate an upstream HTTP(S) target URL (or `{z}/{x}/{y}` template URL when `allowTemplates` is true)
 * against scheme, credential, port, and SSRF hostname/IP rules.
 *
 * @param {string} urlStr
 * @param {{ allowHttp?: boolean; allowPrivateNetworks?: boolean; allowTemplates?: boolean }} [options]
 * @returns {{
 *   valid: true;
 *   scheme: "https" | "http";
 *   authority: string;
 *   hostname: string;
 *   port: string;
 *   path: string;
 *   query: string;
 *   hash: string;
 *   parsedUrl: URL;
 * } | {
 *   valid: false;
 *   reason: string;
 *   statusCode: number;
 * }}
 */
export function validateProxyTargetUrl(urlStr, options = {}) {
  if (typeof urlStr !== "string" || !urlStr.trim()) {
    return {
      valid: false,
      reason: "Target URL must be a non-empty string.",
      statusCode: 400,
    };
  }
  const trimmed = urlStr.trim();
  if (CONTROL_CHAR_RE.test(trimmed)) {
    return {
      valid: false,
      reason: "Target URL contains invalid control characters.",
      statusCode: 400,
    };
  }

  const rawMatch = /^(https?):\/\/([^/?#]+)(\/[^?#]*)?(\?[^#]*)?(#.*)?$/i.exec(
    trimmed,
  );
  if (!rawMatch) {
    return {
      valid: false,
      reason: "Target URL must be a valid absolute http(s):// URL.",
      statusCode: 400,
    };
  }

  const scheme = /** @type {"https" | "http"} */ (rawMatch[1].toLowerCase());
  const authority = rawMatch[2];
  const rawPath = rawMatch[3] || "/";
  const rawQuery = rawMatch[4] || "";
  const rawHash = rawMatch[5] || "";

  if (scheme === "http" && options.allowHttp !== true) {
    return {
      valid: false,
      reason: "Insecure 'http://' upstream URLs are disabled; use 'https://'.",
      statusCode: 403,
    };
  }

  if (authority.includes("@")) {
    return {
      valid: false,
      reason: "Credentials in upstream URLs are not allowed.",
      statusCode: 400,
    };
  }

  const parseCandidate = options.allowTemplates
    ? trimmed.replace(/\{[^{}]+\}/g, "a")
    : trimmed;

  /** @type {URL} */
  let parsedUrl;
  try {
    parsedUrl = new URL(parseCandidate);
  } catch {
    return {
      valid: false,
      reason: "Malformed upstream URL.",
      statusCode: 400,
    };
  }

  if (parsedUrl.username || parsedUrl.password) {
    return {
      valid: false,
      reason: "Credentials in upstream URLs are not allowed.",
      statusCode: 400,
    };
  }

  if (parsedUrl.port) {
    const portNum = Number(parsedUrl.port);
    if (!Number.isInteger(portNum) || portNum < 1 || portNum > 65535) {
      return {
        valid: false,
        reason: "Invalid upstream TCP port.",
        statusCode: 400,
      };
    }
  }

  if (
    isBlockedHostname(parsedUrl.hostname, {
      allowPrivateNetworks: options.allowPrivateNetworks,
    })
  ) {
    return {
      valid: false,
      reason: `Upstream host '${parsedUrl.hostname}' is blocked by SSRF policy.`,
      statusCode: 403,
    };
  }

  return {
    valid: true,
    scheme,
    authority,
    hostname: stripIpv6Brackets(parsedUrl.hostname),
    port: parsedUrl.port,
    path: rawPath,
    query: rawQuery,
    hash: rawHash,
    parsedUrl,
  };
}

/**
 * Normalize a configured public server base URL (e.g. `https://elements.mcp.eox.at` or `http://localhost:3000`).
 *
 * @param {string | undefined | null} rawUrl
 * @returns {string | null}
 */
export function normalizePublicBaseUrl(rawUrl) {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) return null;
  const trimmed = rawUrl.trim();
  if (CONTROL_CHAR_RE.test(trimmed)) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    if (parsed.username || parsed.password) return null;
    const cleanPath =
      parsed.pathname && parsed.pathname !== "/"
        ? parsed.pathname.replace(/\/+$/, "")
        : "";
    return `${parsed.origin}${cleanPath}`;
  } catch {
    return null;
  }
}

/**
 * Extract the first comma-separated value from an incoming HTTP header.
 *
 * @param {Record<string, string | string[] | undefined>} headers
 * @param {string} name
 * @returns {string}
 */
function getHeaderFirstValue(headers, name) {
  const raw = headers[name];
  const val = Array.isArray(raw) ? raw[0] : raw;
  return typeof val === "string" ? val.split(",")[0].trim() : "";
}

/**
 * Check whether a `Host` / `X-Forwarded-Host` value refers to a loopback address
 * (`localhost`, `127.0.0.1` / `127.0.0.0/8`, `[::1]`, or `::1`, with optional `:port`).
 *
 * @param {string} rawHost
 * @returns {boolean}
 */
function isLoopbackHost(rawHost) {
  if (typeof rawHost !== "string") return false;
  const trimmed = rawHost.trim().toLowerCase();
  if (!trimmed) return false;

  /** @type {string} */
  let hostname;
  if (trimmed.startsWith("[")) {
    const bracketMatch = /^\[([^\]]+)\](?::\d{1,5})?$/.exec(trimmed);
    if (!bracketMatch) return false;
    hostname = bracketMatch[1];
  } else if (net.isIP(trimmed) === 6) {
    hostname = trimmed;
  } else {
    hostname = trimmed.replace(/:\d{1,5}$/, "").replace(/\.+$/, "");
  }

  if (hostname === "localhost" || hostname.endsWith(".localhost")) {
    return true;
  }

  const ipVersion = net.isIP(hostname);
  if (ipVersion === 4) {
    const octets = parseIpv4Octets(hostname);
    return octets !== null && octets[0] === 127;
  }
  if (ipVersion === 6) {
    const words = expandIpv6ToWords(hostname);
    if (!words) return false;
    if (
      words[0] === 0 &&
      words[1] === 0 &&
      words[2] === 0 &&
      words[3] === 0 &&
      words[4] === 0 &&
      words[5] === 0 &&
      words[6] === 0 &&
      words[7] === 1
    ) {
      return true;
    }
    if (
      words[0] === 0 &&
      words[1] === 0 &&
      words[2] === 0 &&
      words[3] === 0 &&
      words[4] === 0 &&
      words[5] === 0xffff &&
      words[6] >> 8 === 127
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Resolve the MCP server's public base URL for `/proxy/...` URLs and CSP metadata from
 * explicit `--public-url` / `EOX_MCP_PUBLIC_URL` configuration or incoming HTTP headers.
 *
 * @param {{ headers?: Record<string, string | string[] | undefined>; protocol?: string } | undefined} req
 * @param {string} [configuredPublicUrl]
 * @returns {string}
 */
export function resolveRequestPublicBaseUrl(req, configuredPublicUrl) {
  const explicit =
    normalizePublicBaseUrl(configuredPublicUrl) ||
    normalizePublicBaseUrl(process.env.EOX_MCP_PUBLIC_URL);
  if (explicit) return explicit;

  const headers = req?.headers;
  if (headers && typeof headers === "object") {
    const forwardedHost = getHeaderFirstValue(headers, "x-forwarded-host");
    const host = getHeaderFirstValue(headers, "host");
    const forwardedProto = getHeaderFirstValue(
      headers,
      "x-forwarded-proto",
    ).toLowerCase();
    const forwardedFor = getHeaderFirstValue(headers, "x-forwarded-for");
    const forwarded = getHeaderFirstValue(headers, "forwarded");

    const hasForwardingHeaders = Boolean(
      forwardedProto || forwardedFor || forwarded,
    );

    if (forwardedHost) {
      if (
        isLoopbackHost(forwardedHost) &&
        (forwardedProto === "https" ||
          Boolean(forwardedFor) ||
          Boolean(forwarded))
      ) {
        return DEFAULT_EOX_MCP_PUBLIC_URL;
      }
    } else if (host && isLoopbackHost(host) && hasForwardingHeaders) {
      return DEFAULT_EOX_MCP_PUBLIC_URL;
    }

    const hostCandidate = forwardedHost || host;

    if (hostCandidate && SAFE_HOST_HEADER_RE.test(hostCandidate)) {
      const protoCandidate =
        forwardedProto ||
        String(req?.protocol || "")
          .trim()
          .toLowerCase();

      const hostOnly = hostCandidate.replace(/:\d+$/, "").toLowerCase();
      const proto =
        protoCandidate === "https" || protoCandidate === "http"
          ? protoCandidate
          : hostOnly === "elements.mcp.eox.at"
            ? "https"
            : "http";

      const derived = normalizePublicBaseUrl(`${proto}://${hostCandidate}`);
      if (derived) return derived;
    }
  }

  return DEFAULT_EOX_MCP_PUBLIC_URL;
}

/**
 * Extract the embedded upstream URL if `urlStr` already points to `${proxyBaseUrl}/proxy/<scheme>/<host>/...`.
 *
 * @param {string} urlStr
 * @param {string} proxyBaseUrl
 * @returns {string | null}
 */
export function extractEmbeddedProxyTarget(urlStr, proxyBaseUrl) {
  const cleanBase = normalizePublicBaseUrl(proxyBaseUrl);
  if (!cleanBase || typeof urlStr !== "string") return null;
  const trimmed = urlStr.trim();
  const prefix = `${cleanBase}/proxy/`;
  if (!trimmed.startsWith(prefix)) return null;
  const rest = trimmed.slice(prefix.length);
  const match = /^(https?)\/([^/?#]+)(\/[^?#]*)?(\?[^#]*)?(#.*)?$/i.exec(rest);
  if (!match) return "";
  return `${match[1].toLowerCase()}://${match[2]}${match[3] || "/"}${match[4] || ""}${match[5] || ""}`;
}

/**
 * Validate and rewrite an external geospatial URL or tile template into a path-preserving
 * `${proxyBaseUrl}/proxy/<scheme>/<host>/<path>?<query>` URL, preserving `{z}/{x}/{y}` and `.zarr` subpaths.
 *
 * @param {string} targetUrl
 * @param {string} proxyBaseUrl
 * @param {{ allowHttp?: boolean; allowPrivateNetworks?: boolean; allowTemplates?: boolean }} [options]
 * @returns {{ valid: true; url: string } | { valid: false; reason: string }}
 */
export function buildProxiedUrl(targetUrl, proxyBaseUrl, options = {}) {
  const cleanBase = normalizePublicBaseUrl(proxyBaseUrl);
  if (!cleanBase) {
    return { valid: false, reason: "Invalid proxyBaseUrl configuration." };
  }

  const embedded = extractEmbeddedProxyTarget(targetUrl, cleanBase);
  if (embedded !== null) {
    if (!embedded) {
      return { valid: false, reason: "Malformed /proxy/ URL path." };
    }
    const innerCheck = validateProxyTargetUrl(embedded, options);
    if (!innerCheck.valid) {
      return { valid: false, reason: innerCheck.reason };
    }
    return { valid: true, url: targetUrl.trim() };
  }

  const check = validateProxyTargetUrl(targetUrl, options);
  if (!check.valid) {
    return { valid: false, reason: check.reason };
  }

  const rewritten = `${cleanBase}/proxy/${check.scheme}/${check.authority}${check.path}${check.query}${check.hash}`;
  return { valid: true, url: rewritten };
}

/**
 * Apply CORS headers required by sandboxed MCP App iframes (including HTTP `Range` response headers).
 *
 * @param {import("node:http").ServerResponse} res
 */
function applyProxyCorsHeaders(res) {
  for (const [key, value] of Object.entries(PROXY_CORS_HEADERS)) {
    res.setHeader(key, value);
  }
}

/**
 * Resolve DNS records for `hostname` and verify every returned IPv4/IPv6 address against SSRF rules.
 *
 * @param {string} hostname
 * @param {{
 *   allowPrivateNetworks?: boolean;
 *   lookup?: (hostname: string, options: { all: true; verbatim?: boolean }) => Promise<Array<{ address: string; family: number }>>;
 * }} options
 * @returns {Promise<{ address: string; family: number }>}
 */
async function resolveAndValidateHost(hostname, options) {
  const bareHost = stripIpv6Brackets(hostname);
  const literalFamily = net.isIP(bareHost);
  if (literalFamily !== 0) {
    if (!options.allowPrivateNetworks && isBlockedIpAddress(bareHost)) {
      throw new ProxyHttpError(
        403,
        `Upstream IP '${bareHost}' is blocked by SSRF policy.`,
      );
    }
    return { address: bareHost, family: literalFamily };
  }

  const lookupFn = options.lookup || dns.promises.lookup;
  /** @type {Array<{ address: string; family: number }>} */
  let records;
  try {
    const rawRecords = await lookupFn(bareHost, { all: true, verbatim: true });
    records = Array.isArray(rawRecords) ? rawRecords : [rawRecords];
  } catch {
    throw new ProxyHttpError(
      502,
      `Failed to resolve upstream host '${bareHost}'.`,
    );
  }

  if (!Array.isArray(records) || records.length === 0) {
    throw new ProxyHttpError(
      502,
      `No DNS records returned for upstream host '${bareHost}'.`,
    );
  }

  if (!options.allowPrivateNetworks) {
    for (const record of records) {
      if (!record?.address || isBlockedIpAddress(record.address)) {
        throw new ProxyHttpError(
          403,
          `Resolved address for '${bareHost}' is blocked by SSRF policy.`,
        );
      }
    }
  }

  return {
    address: records[0].address,
    family: records[0].family || net.isIP(records[0].address) || 4,
  };
}

/**
 * Build safe read-only headers to forward to the upstream geospatial origin.
 *
 * @param {import("node:http").IncomingHttpHeaders} incomingHeaders
 * @returns {Record<string, string>}
 */
function buildUpstreamRequestHeaders(incomingHeaders) {
  /** @type {Record<string, string>} */
  const headers = {
    "user-agent": "EOxElements-MCP-Proxy/1.0",
  };

  for (const name of [
    "range",
    "if-range",
    "if-none-match",
    "if-modified-since",
    "accept",
  ]) {
    const val = incomingHeaders[name];
    if (typeof val === "string" && !CONTROL_CHAR_RE.test(val)) {
      headers[name] = val;
    }
  }

  if (headers.range) {
    // Prevent dynamic upstream content-encoding transforms from altering byte-range offsets
    headers["accept-encoding"] = "identity";
  } else if (
    typeof incomingHeaders["accept-encoding"] === "string" &&
    !CONTROL_CHAR_RE.test(incomingHeaders["accept-encoding"])
  ) {
    headers["accept-encoding"] = incomingHeaders["accept-encoding"];
  }

  return headers;
}

/**
 * Create the SSRF-safe, path-preserving read-only `/proxy` Express middleware.
 *
 * Route pattern (when mounted at `app.use("/proxy", createDataProxyMiddleware())`):
 *   `/proxy/https/<host>/<path>?<query>`
 *   `/proxy/http/<host>/<path>?<query>` (only when `allowHttp === true`)
 *
 * @param {{
 *   allowHttp?: boolean;
 *   allowPrivateNetworks?: boolean;
 *   timeoutMs?: number;
 *   maxBytes?: number;
 *   maxRedirects?: number;
 *   lookup?: (hostname: string, options: { all: true; verbatim?: boolean }) => Promise<Array<{ address: string; family: number }>>;
 * }} [options]
 * @returns {(req: import("node:http").IncomingMessage & { baseUrl?: string; originalUrl?: string }, res: import("node:http").ServerResponse) => Promise<void>}
 */
export function createDataProxyMiddleware(options = {}) {
  const allowHttp = options.allowHttp === true;
  const allowPrivateNetworks = options.allowPrivateNetworks === true;
  const timeoutMs =
    typeof options.timeoutMs === "number" && options.timeoutMs > 0
      ? options.timeoutMs
      : Number(process.env.EOX_MCP_PROXY_TIMEOUT_MS) > 0
        ? Number(process.env.EOX_MCP_PROXY_TIMEOUT_MS)
        : DEFAULT_PROXY_TIMEOUT_MS;
  const maxBytes =
    typeof options.maxBytes === "number" && options.maxBytes > 0
      ? options.maxBytes
      : Number(process.env.EOX_MCP_PROXY_MAX_BYTES) > 0
        ? Number(process.env.EOX_MCP_PROXY_MAX_BYTES)
        : DEFAULT_PROXY_MAX_BYTES;
  const maxRedirects =
    typeof options.maxRedirects === "number" && options.maxRedirects >= 0
      ? options.maxRedirects
      : DEFAULT_PROXY_MAX_REDIRECTS;

  /**
   * @param {import("node:http").ServerResponse} res
   * @param {number} statusCode
   * @param {string} message
   * @param {string} method
   */
  const sendJsonError = (res, statusCode, message, method) => {
    if (res.headersSent) {
      res.destroy();
      return;
    }
    applyProxyCorsHeaders(res);
    res.statusCode = statusCode;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    if (method === "HEAD") {
      res.end();
      return;
    }
    res.end(JSON.stringify({ error: message }));
  };

  return async (req, res) => {
    applyProxyCorsHeaders(res);

    const method = (req.method || "GET").toUpperCase();
    if (method === "OPTIONS") {
      res.statusCode = 204;
      res.setHeader("Access-Control-Max-Age", "86400");
      res.end();
      return;
    }

    if (method !== "GET" && method !== "HEAD") {
      res.setHeader("Allow", "GET, HEAD, OPTIONS");
      sendJsonError(
        res,
        405,
        `Method '${method}' is not allowed on /proxy; only GET, HEAD, and OPTIONS are supported.`,
        method,
      );
      return;
    }

    const baseUrl = req.baseUrl || "";
    const rawSubpath =
      typeof req.originalUrl === "string" && req.originalUrl.startsWith(baseUrl)
        ? req.originalUrl.slice(baseUrl.length)
        : req.url || "";

    const routeMatch = /^\/(https?)\/([^/?#]+)(\/[^?#]*)?(\?[^#]*)?$/i.exec(
      rawSubpath,
    );
    if (!routeMatch) {
      sendJsonError(
        res,
        400,
        "Invalid proxy path. Expected /proxy/https/<host>/<path>.",
        method,
      );
      return;
    }

    const initialScheme = routeMatch[1].toLowerCase();
    const initialAuthority = routeMatch[2];
    const initialPath = routeMatch[3] || "/";
    const initialQuery = routeMatch[4] || "";
    const initialTargetUrl = `${initialScheme}://${initialAuthority}${initialPath}${initialQuery}`;

    const selfHost = String(
      req.headers["x-forwarded-host"] || req.headers.host || "",
    )
      .split(",")[0]
      .trim()
      .toLowerCase();

    /** @type {import("node:http").ClientRequest | null} */
    let activeUpstreamReq = null;
    let settled = false;

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      if (activeUpstreamReq) {
        activeUpstreamReq.destroy(new Error("Upstream proxy timeout"));
      }
      sendJsonError(res, 504, "Upstream request timed out.", method);
    }, timeoutMs);

    const cleanup = () => {
      clearTimeout(timer);
    };

    res.on("close", () => {
      cleanup();
      if (!res.writableEnded && activeUpstreamReq) {
        activeUpstreamReq.destroy();
      }
    });

    try {
      let currentUrl = initialTargetUrl;
      const upstreamHeaders = buildUpstreamRequestHeaders(req.headers);

      for (let hop = 0; hop <= maxRedirects; hop++) {
        const validation = validateProxyTargetUrl(currentUrl, {
          allowHttp,
          allowPrivateNetworks,
        });
        if (!validation.valid) {
          throw new ProxyHttpError(validation.statusCode, validation.reason);
        }

        if (
          selfHost &&
          validation.authority.toLowerCase() === selfHost &&
          (validation.path === "/proxy" ||
            validation.path.startsWith("/proxy/"))
        ) {
          throw new ProxyHttpError(
            508,
            "Proxy loop detected: upstream target points back to /proxy.",
          );
        }

        const pinned = await resolveAndValidateHost(validation.hostname, {
          allowPrivateNetworks,
          lookup: options.lookup,
        });

        if (settled) return;

        const isHttps = validation.scheme === "https";
        const port = validation.port
          ? Number(validation.port)
          : isHttps
            ? 443
            : 80;
        const isLiteralIp = net.isIP(validation.hostname) !== 0;

        /** @type {import("node:http").IncomingMessage} */
        const upstreamRes = await new Promise((resolve, reject) => {
          /** @type {import("node:https").RequestOptions} */
          const reqOptions = {
            protocol: `${validation.scheme}:`,
            hostname: validation.hostname,
            port,
            method,
            path: `${validation.path}${validation.query}`,
            headers: {
              ...upstreamHeaders,
              host: validation.authority,
            },
            ...(isHttps && !isLiteralIp
              ? { servername: validation.hostname }
              : {}),
            lookup: (_host, lookupOpts, cb) => {
              if (typeof lookupOpts === "function") {
                /** @type {any} */ (lookupOpts)(
                  null,
                  pinned.address,
                  pinned.family,
                );
                return;
              }
              if (lookupOpts && lookupOpts.all) {
                cb(null, [{ address: pinned.address, family: pinned.family }]);
                return;
              }
              cb(null, pinned.address, pinned.family);
            },
          };
          const upstreamReq = isHttps
            ? https.request(reqOptions, (response) => resolve(response))
            : http.request(reqOptions, (response) => resolve(response));

          activeUpstreamReq = upstreamReq;
          upstreamReq.on("error", reject);
          upstreamReq.end();
        });

        const statusCode = upstreamRes.statusCode || 502;
        const locationHeader = upstreamRes.headers.location;

        if (
          REDIRECT_STATUS_CODES.has(statusCode) &&
          typeof locationHeader === "string" &&
          locationHeader.trim()
        ) {
          upstreamRes.resume();
          if (hop === maxRedirects) {
            throw new ProxyHttpError(
              502,
              `Upstream exceeded maximum redirect limit (${maxRedirects}).`,
            );
          }
          try {
            currentUrl = new URL(
              locationHeader.trim(),
              validation.parsedUrl,
            ).toString();
          } catch {
            throw new ProxyHttpError(
              502,
              "Upstream returned an invalid redirect Location header.",
            );
          }
          continue;
        }

        const declaredLength = upstreamRes.headers["content-length"];
        if (declaredLength !== undefined) {
          const contentLengthNum = Number(declaredLength);
          if (
            Number.isFinite(contentLengthNum) &&
            contentLengthNum > maxBytes
          ) {
            upstreamRes.destroy();
            throw new ProxyHttpError(
              413,
              `Upstream response (${contentLengthNum} bytes) exceeds proxy limit (${maxBytes} bytes).`,
            );
          }
        }

        if (settled) {
          upstreamRes.destroy();
          return;
        }

        res.statusCode = statusCode;
        res.setHeader("X-Content-Type-Options", "nosniff");

        for (const headerName of FORWARDED_RESPONSE_HEADERS) {
          const headerVal = upstreamRes.headers[headerName];
          if (headerVal !== undefined) {
            res.setHeader(headerName, headerVal);
          }
        }
        if (
          !res.getHeader("content-type") &&
          (statusCode === 200 || statusCode === 206)
        ) {
          res.setHeader("Content-Type", "application/octet-stream");
        }

        if (method === "HEAD") {
          settled = true;
          cleanup();
          upstreamRes.resume();
          res.end();
          return;
        }

        let bytesStreamed = 0;
        await new Promise((resolve, reject) => {
          upstreamRes.on("data", (/** @type {Buffer} */ chunk) => {
            bytesStreamed += chunk.length;
            if (bytesStreamed > maxBytes) {
              const err = new ProxyHttpError(
                413,
                `Upstream stream exceeded proxy limit (${maxBytes} bytes).`,
              );
              upstreamRes.destroy(err);
              reject(err);
              return;
            }
            if (!res.write(chunk)) {
              upstreamRes.pause();
              res.once("drain", () => {
                upstreamRes.resume();
              });
            }
          });
          upstreamRes.on("end", () => {
            settled = true;
            cleanup();
            res.end();
            resolve(undefined);
          });
          upstreamRes.on("error", (err) => {
            reject(err);
          });
        });
        return;
      }
    } catch (err) {
      cleanup();
      if (settled) return;
      settled = true;
      if (err instanceof ProxyHttpError) {
        sendJsonError(res, err.statusCode, err.message, method);
        return;
      }
      sendJsonError(
        res,
        502,
        `Upstream proxy request failed: ${err instanceof Error ? err.message : String(err)}`,
        method,
      );
    }
  };
}
