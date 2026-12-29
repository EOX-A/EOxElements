export const EOX_MCP_PROXY_BASE_META = "eox-mcp-proxy-base";
export const EOX_MCP_DIRECT_ORIGINS_META = "eox-mcp-direct-origins";

/** @type {WeakSet<object>} */
const installedTargets = new WeakSet();

/**
 * Read runtime proxy configuration injected into HTML `<head>` `<meta>` tags.
 *
 * @param {Document | undefined} [doc]
 * @returns {{ proxyBaseUrl: string; proxyOrigin: string; directOrigins: Set<string> } | null}
 */
export function readRuntimeProxyConfig(doc = globalThis.document) {
  if (!doc || typeof doc.querySelector !== "function") return null;
  const proxyMeta = doc.querySelector(
    `meta[name="${EOX_MCP_PROXY_BASE_META}"]`,
  );
  const rawBase = proxyMeta?.getAttribute("content")?.trim() || "";
  if (!rawBase) return null;

  /** @type {URL} */
  let parsedBase;
  try {
    parsedBase = new URL(rawBase);
  } catch {
    return null;
  }
  if (parsedBase.protocol !== "https:" && parsedBase.protocol !== "http:") {
    return null;
  }

  const cleanPath =
    parsedBase.pathname && parsedBase.pathname !== "/"
      ? parsedBase.pathname.replace(/\/+$/, "")
      : "";
  const proxyBaseUrl = `${parsedBase.origin}${cleanPath}`;
  const proxyOrigin = parsedBase.origin;

  /** @type {Set<string>} */
  const directOrigins = new Set();
  const directMeta = doc.querySelector(
    `meta[name="${EOX_MCP_DIRECT_ORIGINS_META}"]`,
  );
  const rawDirect = directMeta?.getAttribute("content") || "";
  for (const token of rawDirect.split(",")) {
    const trimmed = token.trim();
    if (!trimmed) continue;
    try {
      directOrigins.add(new URL(trimmed).origin);
    } catch {
      // Ignore malformed origin token
    }
  }

  return { proxyBaseUrl, proxyOrigin, directOrigins };
}

/**
 * Rewrite an outgoing `https://` URL to `${proxyBaseUrl}/proxy/https/<host>/<path>?<query>`
 * when its origin is not in `directOrigins` and not already targeting `proxyBaseUrl`.
 *
 * @param {string} rawUrl
 * @param {{ proxyBaseUrl: string; proxyOrigin: string; directOrigins: Set<string> } | null} config
 * @returns {string}
 */
export function rewriteRuntimeUrl(rawUrl, config) {
  if (!config || typeof rawUrl !== "string") return rawUrl;
  const trimmed = rawUrl.trim();
  if (!/^https:\/\//i.test(trimmed)) return rawUrl;
  if (trimmed.startsWith(`${config.proxyBaseUrl}/proxy/`)) return rawUrl;

  const match = /^https:\/\/([^/?#]+)(\/[^?#]*)?(\?[^#]*)?(#.*)?$/i.exec(
    trimmed,
  );
  if (!match) return rawUrl;

  const authority = match[1];
  if (authority.includes("@")) return rawUrl;

  try {
    const sanitized = trimmed.replace(/\{[^{}]+\}/g, "a");
    const parsed = new URL(sanitized);
    if (
      parsed.origin === config.proxyOrigin ||
      config.directOrigins.has(parsed.origin)
    ) {
      return rawUrl;
    }
  } catch {
    return rawUrl;
  }

  const rawPath = match[2] || "/";
  const rawQuery = match[3] || "";
  const rawHash = match[4] || "";
  return `${config.proxyBaseUrl}/proxy/https/${authority}${rawPath}${rawQuery}${rawHash}`;
}

/**
 * Install lightweight `fetch`, `XMLHttpRequest.prototype.open`, and `HTMLImageElement.prototype.src`
 * interceptors so runtime sub-URLs (e.g. STAC Item -> COG/Zarr asset on another domain,
 * WMTS GetCapabilities -> ResourceURL tiles, MapboxStyle JSON -> tiles/sprites/glyphs)
 * automatically route through `/proxy/https/...` when not directly allowlisted.
 *
 * @param {typeof globalThis} [targetGlobal]
 */
export function installRuntimeProxyInterceptor(targetGlobal = globalThis) {
  if (!targetGlobal || typeof targetGlobal !== "object") return;
  if (installedTargets.has(targetGlobal)) return;
  installedTargets.add(targetGlobal);

  const getConfig = () => readRuntimeProxyConfig(targetGlobal.document);

  if (typeof targetGlobal.fetch === "function") {
    const originalFetch = targetGlobal.fetch;
    targetGlobal.fetch = function proxiedFetch(input, init) {
      const cfg = getConfig();
      if (!cfg) {
        return originalFetch.call(targetGlobal, input, init);
      }

      if (typeof input === "string") {
        const nextUrl = rewriteRuntimeUrl(input, cfg);
        return originalFetch.call(targetGlobal, nextUrl, init);
      }

      if (typeof URL === "function" && input instanceof URL) {
        const nextHref = rewriteRuntimeUrl(input.href, cfg);
        return originalFetch.call(
          targetGlobal,
          nextHref === input.href ? input : new URL(nextHref),
          init,
        );
      }

      if (
        typeof targetGlobal.Request === "function" &&
        input instanceof targetGlobal.Request
      ) {
        const nextUrl = rewriteRuntimeUrl(input.url, cfg);
        if (nextUrl !== input.url) {
          return originalFetch.call(
            targetGlobal,
            new targetGlobal.Request(nextUrl, input),
            init,
          );
        }
      }

      return originalFetch.call(targetGlobal, input, init);
    };
  }

  const XhrCtor = targetGlobal.XMLHttpRequest;
  if (typeof XhrCtor === "function" && XhrCtor.prototype?.open) {
    const originalOpen = /** @type {(...args: any[]) => any} */ (
      XhrCtor.prototype.open
    );
    /**
     * @param {string} method
     * @param {string | URL} url
     * @param {...any} rest
     */
    XhrCtor.prototype.open = function proxiedXhrOpen(method, url, ...rest) {
      const cfg = getConfig();
      if (cfg && url != null) {
        const urlStr =
          typeof url === "string"
            ? url
            : typeof URL === "function" && url instanceof URL
              ? url.href
              : String(url);
        const rewritten = rewriteRuntimeUrl(urlStr, cfg);
        return originalOpen.apply(this, [method, rewritten, ...rest]);
      }
      return originalOpen.apply(this, [method, url, ...rest]);
    };
  }

  const ImgCtor = targetGlobal.HTMLImageElement;
  if (typeof ImgCtor === "function" && ImgCtor.prototype) {
    const srcDesc = Object.getOwnPropertyDescriptor(ImgCtor.prototype, "src");
    const origSet = srcDesc?.set;
    const origGet = srcDesc?.get;
    if (origSet && origGet) {
      Object.defineProperty(ImgCtor.prototype, "src", {
        configurable: true,
        enumerable: srcDesc.enumerable,
        get: origGet,
        set(val) {
          const cfg = getConfig();
          if (cfg && typeof val === "string") {
            const rewritten = rewriteRuntimeUrl(val, cfg);
            if (rewritten !== val && !this.crossOrigin) {
              this.crossOrigin = "anonymous";
            }
            origSet.call(this, rewritten);
            return;
          }
          origSet.call(this, val);
        },
      });
    }

    if (typeof ImgCtor.prototype.setAttribute === "function") {
      const originalSetAttribute = ImgCtor.prototype.setAttribute;
      /**
       * @param {string} name
       * @param {string} value
       */
      ImgCtor.prototype.setAttribute = function proxiedImgSetAttribute(
        name,
        value,
      ) {
        if (
          typeof name === "string" &&
          name.toLowerCase() === "src" &&
          typeof value === "string"
        ) {
          const cfg = getConfig();
          if (cfg) {
            const rewritten = rewriteRuntimeUrl(value, cfg);
            if (rewritten !== value && !this.crossOrigin) {
              this.crossOrigin = "anonymous";
            }
            return originalSetAttribute.call(this, name, rewritten);
          }
        }
        return originalSetAttribute.call(this, name, value);
      };
    }
  }
}

installRuntimeProxyInterceptor(globalThis);
