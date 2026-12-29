import {
  DEFAULT_EOX_CSP_CONNECT_DOMAINS,
  DEFAULT_EOX_CSP_RESOURCE_DOMAINS,
} from "../enums/index.js";

/**
 * Deduplicate and sanitize a list of CSP origin/source entries.
 *
 * @param {...(string[] | undefined)} lists
 * @returns {string[]}
 */
function mergeUniqueOrigins(...lists) {
  const seen = new Set();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (typeof item !== "string") continue;
      const trimmed = item.trim();
      if (trimmed) {
        seen.add(trimmed);
      }
    }
  }
  return Array.from(seen);
}

/**
 * Build a compliant MCP Apps `_meta.ui.csp` metadata object for EOxElements views.
 *
 * Includes default EOX basemap origins (`https://tiles.maps.eox.at`,
 * `https://s2maps-tiles.eu`) as well as `blob:` and `data:` in `resourceDomains`,
 * merged with any caller-supplied STAC, TiTiler, or custom origins.
 *
 * @param {string | string[] | import("../types.ts").EoxCspMetaOptions} [extraOrigins]
 *   Additional origin URL(s) (added to both `connectDomains` and `resourceDomains`),
 *   or an options object for granular CSP and UI metadata configuration.
 * @returns {import("../types.ts").EoxCspMeta}
 */
export function buildEoxCspMeta(extraOrigins) {
  /** @type {import("../types.ts").EoxCspMetaOptions} */
  let opts;
  if (typeof extraOrigins === "string") {
    opts = { origins: [extraOrigins] };
  } else if (Array.isArray(extraOrigins)) {
    opts = { origins: extraOrigins };
  } else if (extraOrigins && typeof extraOrigins === "object") {
    opts = extraOrigins;
  } else {
    opts = {};
  }

  const includeBasemaps = opts.includeBasemaps !== false;
  const sharedOrigins = Array.isArray(opts.origins) ? opts.origins : [];

  const connectDomains = mergeUniqueOrigins(
    includeBasemaps ? [...DEFAULT_EOX_CSP_CONNECT_DOMAINS] : [],
    sharedOrigins,
    opts.connectDomains,
  );

  const resourceDomains = mergeUniqueOrigins(
    includeBasemaps ? [...DEFAULT_EOX_CSP_RESOURCE_DOMAINS] : [],
    sharedOrigins,
    opts.resourceDomains,
  );

  /** @type {import("../types.ts").EoxCspMeta["ui"]["csp"]} */
  const csp = {
    connectDomains,
    resourceDomains,
  };

  if (Array.isArray(opts.frameDomains) && opts.frameDomains.length > 0) {
    csp.frameDomains = mergeUniqueOrigins(opts.frameDomains);
  }
  if (Array.isArray(opts.baseUriDomains) && opts.baseUriDomains.length > 0) {
    csp.baseUriDomains = mergeUniqueOrigins(opts.baseUriDomains);
  }

  /** @type {import("../types.ts").EoxCspMeta["ui"]} */
  const ui = { csp };

  if (typeof opts.prefersBorder === "boolean") {
    ui.prefersBorder = opts.prefersBorder;
  }
  if (typeof opts.domain === "string" && opts.domain.trim()) {
    ui.domain = opts.domain.trim();
  }

  return { ui };
}

/**
 * Configure EOxElements global font flags for strict-CSP MCP App views before importing EOxElements.
 *
 * **Important:** Every EOxElement calls `addCommonStylesheet()` at module top-level with a
 * first-caller-wins `<style id="eox-elements">` guard. Because ES static `import` statements
 * are hoisted, prefer placing `<meta name="eox-external-fonts" content="false" />` in HTML `<head>`,
 * or invoke this helper in a separate preload module imported *before* any `@eox/*` element.
 *
 * @param {import("../types.ts").EoxCspFontsOptions} [options]
 */
export function configureEoxCspFonts(options = {}) {
  if (typeof globalThis === "undefined") return;
  const g = /** @type {Record<string, unknown>} */ (globalThis);
  const externalFonts =
    typeof options.externalFonts === "boolean" ? options.externalFonts : false;
  const iconFont =
    typeof options.iconFont === "boolean" ? options.iconFont : true;

  g.__EOX_DISABLE_EXTERNAL_FONTS__ = !externalFonts;
  g.__EOX_DISABLE_ICON_FONT__ = !iconFont;
}

const EOX_UI_EXTERNAL_FONT_IMPORT_RE =
  /@import\s*(?:url\()?\s*["']https:\/\/eox\.at\/fonts\/[^"']+["']\s*\)?\s*;/g;

const EOX_UI_EXTERNAL_FONT_FACE_RE =
  /@font-face\s*\{[^}]*(?:material-symbols-[^}]*\?no-inline|cdn\.jsdelivr\.net\/npm\/beercss)[^}]*\}/g;

/**
 * Strip external `https://eox.at/fonts/...` `@import` rules and un-inlined
 * `@eox/ui` Material Symbols `@font-face` CDN fallbacks from a CSS or JS module string.
 *
 * Useful when bundling `@eox/ui/style.css?inline` for strict-CSP MCP App views where
 * `https://eox.at` and `https://cdn.jsdelivr.net` are not allowlisted in `_meta.ui.csp.resourceDomains`
 * and `@eox/elements-utils` already provides the inlined `data:font/woff2` Material Symbols Subset font.
 *
 * @param {string} code
 * @returns {string}
 */
export function stripEoxUiExternalFontImports(code) {
  if (typeof code !== "string") return code;
  let out = code;
  if (out.includes("eox.at/fonts/")) {
    out = out.replace(EOX_UI_EXTERNAL_FONT_IMPORT_RE, "");
  }
  if (
    out.includes("material-symbols-") ||
    out.includes("cdn.jsdelivr.net/npm/beercss")
  ) {
    out = out.replace(EOX_UI_EXTERNAL_FONT_FACE_RE, "");
  }
  return out;
}

/**
 * Vite plugin that strips external `https://eox.at/fonts/...` `@import` declarations
 * and un-inlined `@eox/ui` Material Symbols `@font-face` rules from inlined `@eox/ui`
 * stylesheets so strict-CSP single-file MCP App bundles emit zero font/style violations.
 *
 * @returns {import("../types.ts").EoxMcpAppVitePlugin}
 */
export function eoxMcpAppVitePlugin() {
  return {
    name: "eox-mcp-app-strict-csp-styles",
    enforce: "pre",
    transform(code, id) {
      if (
        !code.includes("eox.at/fonts/") &&
        !code.includes("material-symbols-") &&
        !code.includes("cdn.jsdelivr.net/npm/beercss")
      ) {
        return null;
      }
      if (
        !id.includes("@eox/ui") &&
        !id.includes("style.css") &&
        !id.includes("style.eox")
      ) {
        return null;
      }
      const stripped = stripEoxUiExternalFontImports(code);
      return stripped === code ? null : stripped;
    },
  };
}
