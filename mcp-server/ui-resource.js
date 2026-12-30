import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import {
  buildEoxCspMeta,
  detectPayloadMode,
  MCP_APP_MODES,
  MCP_APP_RESOURCE_MIME_TYPE,
  normalizeA2uiStream,
} from "@eox/elements-mcp-app";
import {
  buildProxiedUrl,
  DEFAULT_EOX_MCP_PUBLIC_URL,
  extractEmbeddedProxyTarget,
  normalizePublicBaseUrl,
} from "./proxy.js";

export const EOX_APP_RESOURCE_URI = "ui://eox-elements/app.html";

/**
 * Default CSP `connectDomains` pre-allowlisted for direct zero-hop `fetch()` by
 * `@eox/elements-mcp-server` in addition to `@eox/elements-mcp-app` basemap origins.
 */
export const DEFAULT_EOX_MCP_CONNECT_DOMAINS = Object.freeze([
  "https://s3.explorer.eopf.copernicus.eu",
]);

const DEFAULT_DIST_HTML_PATH = fileURLToPath(
  new URL("./dist/index.html", import.meta.url),
);

/**
 * Deep-clone plain JSON-like payload values without mutating caller inputs.
 *
 * @template T
 * @param {T} value
 * @returns {T}
 */
function clonePayloadValue(value) {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return /** @type {T} */ (value.map((item) => clonePayloadValue(item)));
  }
  /** @type {Record<string, unknown>} */
  const out = {};
  for (const [k, v] of Object.entries(
    /** @type {Record<string, unknown>} */ (value),
  )) {
    out[k] = clonePayloadValue(v);
  }
  return /** @type {T} */ (out);
}

/**
 * Escape a string for safe inclusion inside an HTML double-quoted attribute.
 *
 * @param {string} str
 * @returns {string}
 */
function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Escape HTML metacharacters so untrusted strings render as inert text inside
 * `unsafeHTML()` or `innerHTML` sinks.
 *
 * @param {string} str
 * @returns {string}
 */
function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * HTML-escape string or string-array `attributions` values for OpenLayers sources.
 *
 * @param {unknown} attributions
 * @returns {unknown}
 */
function sanitizeAttributionValue(attributions) {
  if (typeof attributions === "string") {
    return escapeHtmlText(attributions);
  }
  if (Array.isArray(attributions)) {
    return attributions.map((entry) =>
      typeof entry === "string" ? escapeHtmlText(entry) : entry,
    );
  }
  return attributions;
}

/**
 * Normalize CSS text by stripping comments, escaped line continuations, and
 * CSS hex/character backslash escapes so obfuscated tokens can be inspected.
 *
 * @param {string} rawCss
 * @returns {string}
 */
function decodeCssForInspection(rawCss) {
  const withoutComments = rawCss.replace(/\/\*[\s\S]*?(?:\*\/|$)/g, "");
  const withoutLineContinuations = withoutComments.replace(
    /\\(?:\r\n|[\r\n\f])/g,
    "",
  );
  return withoutLineContinuations.replace(
    /\\([0-9a-fA-F]{1,6})(?:\r\n|[ \t\r\n\f])?|\\(.)/g,
    (_, hex, ch) => {
      if (hex !== undefined) {
        const cp = parseInt(hex, 16);
        if (cp === 0 || cp > 0x10ffff || (cp >= 0xd800 && cp <= 0xdfff)) {
          return "\ufffd";
        }
        return String.fromCodePoint(cp);
      }
      return ch;
    },
  );
}

/**
 * Validate a CSS override or inline style string against `<style>` breakout and
 * external/scripted CSS primitives (`url(`, `image-set(`, `@import`, `expression(`).
 *
 * @param {unknown} rawCss
 * @param {string} field
 * @param {string[]} errors
 */
function validateCssOverride(rawCss, field, errors) {
  if (typeof rawCss !== "string" || !rawCss) return;
  const decoded = decodeCssForInspection(rawCss);
  if (/<\s*\/\s*style/i.test(rawCss) || /<\s*\/\s*style/i.test(decoded)) {
    errors.push(
      `Unsafe CSS in '${field}': '</style' tag breakout sequences are not allowed.`,
    );
  }
  if (
    /(?:^|[^a-zA-Z0-9_-])url\s*\(/i.test(rawCss) ||
    /(?:^|[^a-zA-Z0-9_-])url\s*\(/i.test(decoded) ||
    /(?:^|[^a-zA-Z0-9_])(?:-\w+-)?image-set\s*\(/i.test(rawCss) ||
    /(?:^|[^a-zA-Z0-9_])(?:-\w+-)?image-set\s*\(/i.test(decoded)
  ) {
    errors.push(
      `Unsafe CSS in '${field}': external resource functions ('url(...)', 'image-set(...)') are not allowed.`,
    );
  }
  if (/@\s*import/i.test(rawCss) || /@\s*import/i.test(decoded)) {
    errors.push(`Unsafe CSS in '${field}': '@import' rules are not allowed.`);
  }
  if (
    /(?:^|[^a-zA-Z0-9_-])expression\s*\(/i.test(rawCss) ||
    /(?:^|[^a-zA-Z0-9_-])expression\s*\(/i.test(decoded)
  ) {
    errors.push(`Unsafe CSS in '${field}': 'expression(...)' is not allowed.`);
  }
}

const CONTACT_STAC_LINK_RELS = new Set([
  "contact",
  "email",
  "author",
  "support",
  "help",
]);

// eslint-disable-next-line no-control-regex
const CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/;
// eslint-disable-next-line no-control-regex
const UNSAFE_ICON_URL_CHAR_RE = /[<>"'`\u0000-\u0020\u007f]/;

/**
 * Validate a URL/href inside a STAC record or `<eox-stacinfo>` property against
 * unsafe schemes (`javascript:`, `vbscript:`, `data:`, `http:` when `!allowHttp`, etc.).
 *
 * @param {unknown} rawUrl
 * @param {string} field
 * @param {{ allowHttp?: boolean }} options
 * @param {string[]} errors
 * @param {{ allowMailto?: boolean; requireHttpScheme?: boolean }} [rules]
 */
function validateStacUrlScheme(rawUrl, field, options, errors, rules = {}) {
  if (typeof rawUrl !== "string") return;
  if (CONTROL_CHAR_RE.test(rawUrl)) {
    errors.push(`Unsafe control characters in STAC URL '${field}'.`);
    return;
  }
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    if (rules.requireHttpScheme) {
      errors.push(
        `Invalid empty STAC URL in '${field}'. Provide a public 'https://' STAC URL.`,
      );
    }
    return;
  }
  const schemeMatch = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(trimmed);
  if (!schemeMatch) {
    if (rules.requireHttpScheme) {
      errors.push(
        `Unsupported relative or schemeless STAC URL in '${field}' ('${rawUrl}'). Only public 'https://' STAC URLs are supported.`,
      );
    }
    return;
  }
  const scheme = schemeMatch[1].toLowerCase();
  if (scheme === "https" && /^https:\/\//i.test(trimmed)) {
    return;
  }
  if (
    scheme === "http" &&
    options.allowHttp === true &&
    /^http:\/\//i.test(trimmed)
  ) {
    return;
  }
  if (
    scheme === "mailto" &&
    rules.allowMailto === true &&
    !rules.requireHttpScheme
  ) {
    return;
  }
  errors.push(
    `Unsafe URL scheme '${scheme}:' in '${field}' ('${rawUrl}'). Only 'https://' STAC URLs are allowed.`,
  );
}

/**
 * Extract custom property keys referenced via `{ key }` filter objects in
 * `<eox-stacinfo>` section arrays (`header`, `tags`, `body`, `featured`, `footer`).
 *
 * @param {Record<string, unknown>} container
 * @returns {string[]}
 */
function extractStacSectionFilterKeys(container) {
  /** @type {Set<string>} */
  const keys = new Set();
  for (const section of ["header", "tags", "body", "featured", "footer"]) {
    const list = container[section];
    if (!Array.isArray(list)) continue;
    for (const entry of list) {
      if (
        entry &&
        typeof entry === "object" &&
        typeof (/** @type {Record<string, unknown>} */ (entry).key) === "string"
      ) {
        keys.add(
          /** @type {string} */ (
            /** @type {Record<string, unknown>} */ (entry).key
          ),
        );
      }
    }
  }
  return Array.from(keys);
}

/**
 * Validate `href`/`url` entries inside a STAC links, assets, providers, or contacts collection.
 *
 * @param {unknown} collection
 * @param {string} fieldPrefix
 * @param {{ allowHttp?: boolean }} options
 * @param {string[]} errors
 * @param {{ allowMailto?: boolean; checkRelForMailto?: boolean }} [rules]
 */
function validateStacLinkCollection(
  collection,
  fieldPrefix,
  options,
  errors,
  rules = {},
) {
  if (!collection || typeof collection !== "object") return;
  /**
   * @param {unknown} entry
   * @param {string} entryPath
   */
  const inspectEntry = (entry, entryPath) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return;
    const item = /** @type {Record<string, unknown>} */ (entry);
    const relAllowMailto =
      rules.checkRelForMailto === true &&
      typeof item.rel === "string" &&
      CONTACT_STAC_LINK_RELS.has(item.rel.trim().toLowerCase());
    const allowMailto = rules.allowMailto === true || relAllowMailto;

    if (typeof item.href === "string") {
      validateStacUrlScheme(item.href, `${entryPath}.href`, options, errors, {
        allowMailto,
      });
    }
    if (typeof item.url === "string") {
      validateStacUrlScheme(item.url, `${entryPath}.url`, options, errors, {
        allowMailto,
      });
    }
    if (item.alternate && typeof item.alternate === "object") {
      validateStacLinkCollection(
        item.alternate,
        `${entryPath}.alternate`,
        options,
        errors,
        { allowMailto },
      );
    }
    if (item.links && typeof item.links === "object") {
      validateStacLinkCollection(
        item.links,
        `${entryPath}.links`,
        options,
        errors,
        { allowMailto, checkRelForMailto: true },
      );
    }
  };

  if (Array.isArray(collection)) {
    collection.forEach((entry, idx) =>
      inspectEntry(entry, `${fieldPrefix}[${idx}]`),
    );
  } else {
    for (const [key, entry] of Object.entries(
      /** @type {Record<string, unknown>} */ (collection),
    )) {
      inspectEntry(entry, `${fieldPrefix}.${key}`);
    }
  }
}

const BUILTIN_STAC_LINK_COLLECTIONS = new Set([
  "links",
  "assets",
  "item_assets",
  "providers",
  "contacts",
]);

/**
 * Recursively inspect inline STAC records (or stringified STAC JSON) for unsafe
 * URL schemes in `links[].href`, `assets[*].href`, `providers[].url`, and contacts.
 *
 * @param {unknown} stacInput
 * @param {string} fieldPrefix
 * @param {{ allowHttp?: boolean }} options
 * @param {string[]} errors
 * @param {string[]} [extraSectionKeys]
 */
function validateInlineStacRecord(
  stacInput,
  fieldPrefix,
  options,
  errors,
  extraSectionKeys = [],
) {
  if (typeof stacInput === "string") {
    const trimmed = stacInput.trim();
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        validateInlineStacRecord(
          parsed,
          fieldPrefix,
          options,
          errors,
          extraSectionKeys,
        );
        return;
      } catch {
        // Fall through to URL scheme check if not valid JSON
      }
    }
    validateStacUrlScheme(stacInput, fieldPrefix || "stac", options, errors);
    return;
  }

  if (!stacInput || typeof stacInput !== "object") return;
  if (Array.isArray(stacInput)) {
    stacInput.forEach((item, idx) =>
      validateInlineStacRecord(
        item,
        `${fieldPrefix}[${idx}]`,
        options,
        errors,
        extraSectionKeys,
      ),
    );
    return;
  }

  const record = /** @type {Record<string, unknown>} */ (stacInput);
  const qualify = (/** @type {string} */ field) =>
    fieldPrefix ? `${fieldPrefix}.${field}` : field;

  if (record.links !== undefined) {
    validateStacLinkCollection(
      record.links,
      qualify("links"),
      options,
      errors,
      { checkRelForMailto: true },
    );
  }
  if (record.assets !== undefined) {
    validateStacLinkCollection(
      record.assets,
      qualify("assets"),
      options,
      errors,
    );
  }
  if (record.item_assets !== undefined) {
    validateStacLinkCollection(
      record.item_assets,
      qualify("item_assets"),
      options,
      errors,
    );
  }
  if (record.providers !== undefined) {
    validateStacLinkCollection(
      record.providers,
      qualify("providers"),
      options,
      errors,
      { allowMailto: true },
    );
  }
  if (record.contacts !== undefined) {
    validateStacLinkCollection(
      record.contacts,
      qualify("contacts"),
      options,
      errors,
      { allowMailto: true, checkRelForMailto: true },
    );
  }

  for (const customKey of extraSectionKeys) {
    if (
      !BUILTIN_STAC_LINK_COLLECTIONS.has(customKey) &&
      record[customKey] &&
      typeof record[customKey] === "object"
    ) {
      validateStacLinkCollection(
        record[customKey],
        qualify(customKey),
        options,
        errors,
      );
    }
  }

  if (
    record.properties &&
    typeof record.properties === "object" &&
    !Array.isArray(record.properties)
  ) {
    validateInlineStacRecord(
      record.properties,
      qualify("properties"),
      options,
      errors,
      extraSectionKeys,
    );
  }
  if (Array.isArray(record.features)) {
    validateInlineStacRecord(
      record.features,
      qualify("features"),
      options,
      errors,
      extraSectionKeys,
    );
  }
  if (Array.isArray(record.collections)) {
    validateInlineStacRecord(
      record.collections,
      qualify("collections"),
      options,
      errors,
      extraSectionKeys,
    );
  }
  if (
    record.summaries &&
    typeof record.summaries === "object" &&
    !Array.isArray(record.summaries)
  ) {
    validateInlineStacRecord(
      record.summaries,
      qualify("summaries"),
      options,
      errors,
      extraSectionKeys,
    );
  }
}

/**
 * Parse comma-separated CSP origins from CLI or environment configuration.
 *
 * @param {string | string[] | undefined} input
 * @returns {string[]}
 */
export function parseCspOrigins(input) {
  if (Array.isArray(input)) {
    return input.map((s) => String(s).trim()).filter(Boolean);
  }
  if (typeof input === "string") {
    return input
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

/**
 * Extract the origin from an HTTP(S) URL or tile template string.
 *
 * @param {string} urlStr
 * @returns {string | null}
 */
function extractHttpOrigin(urlStr) {
  if (typeof urlStr !== "string") return null;
  const trimmed = urlStr.trim();
  if (!/^https?:\/\//i.test(trimmed)) return null;
  try {
    const sanitized = trimmed.replace(/\{[^{}]+\}/g, "a");
    return new URL(sanitized).origin;
  } catch {
    return null;
  }
}

/**
 * Resolve the effective `proxyBaseUrl` from options or environment, or `null` when disabled.
 *
 * @param {{ proxyBaseUrl?: string | null; proxyEnabled?: boolean }} [options]
 * @returns {string | null}
 */
export function resolveEffectiveProxyBaseUrl(options = {}) {
  if (
    options.proxyEnabled === false ||
    options.proxyBaseUrl === null ||
    options.proxyBaseUrl === ""
  ) {
    return null;
  }
  if (typeof options.proxyBaseUrl === "string") {
    return normalizePublicBaseUrl(options.proxyBaseUrl);
  }
  return (
    normalizePublicBaseUrl(process.env.EOX_MCP_PUBLIC_URL) ||
    DEFAULT_EOX_MCP_PUBLIC_URL
  );
}

/**
 * Build `_meta.ui.csp` metadata for the EOxElements interactive MCP App view.
 * Includes direct allowlisted origins plus the MCP server's own `proxyBaseUrl` origin
 * (in both `connectDomains` and `resourceDomains`) when proxying is enabled.
 *
 * @param {string | string[]} [extraOrigins]
 * @param {{ proxyBaseUrl?: string | null; proxyEnabled?: boolean }} [options]
 */
export function getEoxAppCspMeta(extraOrigins, options = {}) {
  const envOrigins = parseCspOrigins(process.env.EOX_MCP_CSP_ORIGINS);
  const cliOrigins = parseCspOrigins(extraOrigins);
  const proxyBaseUrl = resolveEffectiveProxyBaseUrl(options);
  const proxyOrigin = proxyBaseUrl ? extractHttpOrigin(proxyBaseUrl) : null;
  const merged = Array.from(
    new Set([
      ...envOrigins,
      ...cliOrigins,
      ...(proxyOrigin ? [proxyOrigin] : []),
    ]),
  );
  return buildEoxCspMeta({
    origins: merged,
    connectDomains: [...DEFAULT_EOX_MCP_CONNECT_DOMAINS],
    prefersBorder: true,
  });
}

/**
 * Extract the list of direct zero-hop allowlisted HTTP(S) origins from `cspMeta`,
 * excluding the MCP server's own proxy origin.
 *
 * @param {ReturnType<typeof getEoxAppCspMeta>} cspMeta
 * @param {string | null} [proxyBaseUrl]
 * @returns {string[]}
 */
export function getDirectAllowlistedOrigins(cspMeta, proxyBaseUrl = null) {
  const proxyOrigin = proxyBaseUrl ? extractHttpOrigin(proxyBaseUrl) : null;
  /** @type {Set<string>} */
  const direct = new Set();
  for (const list of [
    cspMeta?.ui?.csp?.connectDomains,
    cspMeta?.ui?.csp?.resourceDomains,
  ]) {
    if (!Array.isArray(list)) continue;
    for (const entry of list) {
      if (typeof entry !== "string" || !/^https?:\/\//i.test(entry)) continue;
      const origin = extractHttpOrigin(entry);
      if (origin && origin !== proxyOrigin) {
        direct.add(origin);
      }
    }
  }
  return Array.from(direct);
}

/**
 * Inject `<meta name="eox-mcp-proxy-base">` and `<meta name="eox-mcp-direct-origins">`
 * into the served `ui://eox-elements/app.html` bundle so runtime sub-URL fetches
 * (e.g. STAC assets, WMTS ResourceURLs, remote MapboxStyle tiles/sprites/glyphs)
 * automatically use `/proxy/https/...` when not directly allowlisted.
 *
 * @param {string} html
 * @param {{ proxyBaseUrl?: string | null; directOrigins?: string[] }} [options]
 * @returns {string}
 */
export function injectEoxProxyMetaTags(html, options = {}) {
  if (typeof html !== "string" || !options.proxyBaseUrl) {
    return html;
  }
  const directCsv = Array.isArray(options.directOrigins)
    ? options.directOrigins.join(",")
    : "";
  const metaTags = [
    `<meta name="eox-mcp-proxy-base" content="${escapeHtmlAttr(options.proxyBaseUrl)}" />`,
    `<meta name="eox-mcp-direct-origins" content="${escapeHtmlAttr(directCsv)}" />`,
  ].join("\n    ");

  const anchor = '<meta name="eox-external-fonts" content="false" />';
  if (html.includes(anchor)) {
    return html.replace(anchor, `${anchor}\n    ${metaTags}`);
  }
  if (html.includes("</head>")) {
    return html.replace("</head>", `  ${metaTags}\n  </head>`);
  }
  return `${metaTags}\n${html}`;
}

/**
 * Load the compiled single-file HTML bundle (`dist/index.html`).
 *
 * @param {string} [htmlPath]
 * @returns {string}
 */
export function loadEoxAppHtml(htmlPath = DEFAULT_DIST_HTML_PATH) {
  if (!fs.existsSync(htmlPath)) {
    throw new Error(
      `Missing compiled MCP App bundle at ${htmlPath}. Run "npm run build -w @eox/elements-mcp-server" first.`,
    );
  }
  return fs.readFileSync(htmlPath, "utf8");
}

const layerControlOptionsSchema = z.union([
  z.boolean(),
  z
    .object({
      tools: z
        .array(z.string())
        .optional()
        .describe(
          "Layer tools to enable in <eox-layercontrol> (recommended: 'info', 'opacity', 'datetime', 'config', 'legend', 'sort', 'remove').",
        ),
      toolsAsList: z
        .boolean()
        .optional()
        .describe("Render tools as a vertical list instead of tabs."),
      toolsAutoExpand: z
        .boolean()
        .optional()
        .describe("Auto-expand tools when a layer is toggled visible."),
      showLayerZoomState: z
        .boolean()
        .optional()
        .describe("Indicate minZoom/maxZoom visibility state."),
      addExternalLayers: z
        .boolean()
        .optional()
        .describe("Show button to add external WMS/XYZ/GeoJSON layers."),
      globallyExclusiveLayers: z.boolean().optional(),
      styleOverride: z
        .string()
        .optional()
        .describe(
          "CSS overrides inside <eox-layercontrol>, e.g. ':host { --layer-input-visibility: none; --layer-tools-button-visibility: none; } .action.visibility { display: none !important; }' for legend-only mode.",
        ),
      unstyled: z.boolean().optional(),
    })
    .passthrough(),
]);

const compareSideSchema = z.union([
  z.string(),
  z.array(z.record(z.string(), z.unknown())),
  z
    .object({
      layers: z.array(z.record(z.string(), z.unknown())).optional(),
      tile_url: z
        .union([
          z.string(),
          z.record(z.string(), z.unknown()),
          z.array(z.union([z.string(), z.record(z.string(), z.unknown())])),
        ])
        .optional(),
      tileUrl: z
        .union([
          z.string(),
          z.record(z.string(), z.unknown()),
          z.array(z.union([z.string(), z.record(z.string(), z.unknown())])),
        ])
        .optional(),
      geojson: z
        .union([z.string(), z.record(z.string(), z.unknown())])
        .optional(),
      geojsonTitle: z.string().optional(),
      title: z.string().optional(),
      label: z.string().optional(),
      basemap: z.boolean().optional(),
    })
    .passthrough(),
]);

const compareEnabledSchema = z.union([
  z.enum(["true", "first", "second", "left", "right", "before", "after"]),
  z.boolean(),
]);

const compareObjectSchema = z
  .object({
    first: compareSideSchema
      .optional()
      .describe(
        "Left/first map side: layer array, { layers, tile_url, geojson, title, basemap } object, or tile URL string.",
      ),
    second: compareSideSchema
      .optional()
      .describe(
        "Right/second map side: layer array, { layers, tile_url, geojson, title, basemap } object, or tile URL string.",
      ),
    left: compareSideSchema.optional().describe("Alias for 'first'."),
    right: compareSideSchema.optional().describe("Alias for 'second'."),
    before: compareSideSchema.optional().describe("Alias for 'first'."),
    after: compareSideSchema.optional().describe("Alias for 'second'."),
    value: z
      .number()
      .min(0)
      .max(100)
      .optional()
      .describe("Initial split slider position from 0 to 100 (default: 50)."),
    enabled: compareEnabledSchema
      .optional()
      .describe(
        "Comparison mode: 'true' (split-screen swipe, default), 'first' (first map only), or 'second' (second map only).",
      ),
    firstLabel: z.string().optional(),
    secondLabel: z.string().optional(),
    leftLabel: z.string().optional(),
    rightLabel: z.string().optional(),
    firstTitle: z.string().optional(),
    secondTitle: z.string().optional(),
    leftTitle: z.string().optional(),
    rightTitle: z.string().optional(),
  })
  .passthrough();

export const RENDER_EOX_UI_INPUT_SCHEMA = z
  .object({
    title: z
      .string()
      .optional()
      .describe("Optional short title or label for the rendered view."),
    theme: z
      .enum(["light", "dark"])
      .optional()
      .describe(
        "UI theme override ('light' or 'dark'). ALWAYS pass theme: 'dark' when dark mode is requested so EOxMapWorkspace, EOxLayercontrol, and cards render dark surfaces; when theme is 'light' or omitted on a light host, use dark/default Vega-Lite axis colors so chart labels stay legible.",
      ),
    components: z
      .array(z.record(z.string(), z.unknown()))
      .optional()
      .describe(
        "A2UI v0.9 component definitions (MUST include an entry with id='root'). Supported components: EOxMapWorkspace (children: [mapId, leftSidebarId, rightColId]), EOxMapCompare (slot='map' inside EOxMapWorkspace, value: 0-100, enabled: 'true'|'first'|'second', children: [mapAId, mapBId] where child maps use slot='first' and slot='second'), EOxMap (slot='map'|'first'|'second', layers, center, zoom, projection), EOxLayercontrol (exact lowercase 'c', slot='sidebar', for='eox-map', tools, toolsAsList, toolsAutoExpand), EOxChart (spec), Column, Row, Card (MUST use 'child' string ID, NOT 'children' array), Text (text, variant: 'h1'|'h2'|'h3'|'h4'|'h5'|'body'|'caption'), Button (child: '<textId>'). Right-hand workspace panel should use id='right_col'. Top-level layers/center/zoom are automatically forwarded to EOxMap if omitted on the component.",
      ),
    stream: z
      .array(z.record(z.string(), z.unknown()))
      .optional()
      .describe(
        "Full A2UI v0.9 message stream (createSurface, updateComponents, updateDataModel).",
      ),
    compare: z
      .union([compareObjectSchema, z.array(compareSideSchema)])
      .optional()
      .describe(
        "Split-screen <eox-map-compare> configuration: { first, second, value, enabled } (also accepts left/right, before/after, or a 2-element [first, second] array). Each side accepts { layers, tile_url, geojson, title, basemap }, a layers array, or a tile URL string.",
      ),
    compareLayers: z
      .union([compareObjectSchema, z.array(compareSideSchema)])
      .optional()
      .describe("Alias for 'compare'."),
    leftLayers: compareSideSchema
      .optional()
      .describe(
        "Left/first side layers or descriptor for split-screen map comparison.",
      ),
    rightLayers: compareSideSchema
      .optional()
      .describe(
        "Right/second side layers or descriptor for split-screen map comparison.",
      ),
    firstLayers: compareSideSchema.optional(),
    secondLayers: compareSideSchema.optional(),
    beforeLayers: compareSideSchema.optional(),
    afterLayers: compareSideSchema.optional(),
    leftLabel: z.string().optional(),
    rightLabel: z.string().optional(),
    firstLabel: z.string().optional(),
    secondLabel: z.string().optional(),
    beforeLabel: z.string().optional(),
    afterLabel: z.string().optional(),
    leftTitle: z.string().optional(),
    rightTitle: z.string().optional(),
    firstTitle: z.string().optional(),
    secondTitle: z.string().optional(),
    compareValue: z
      .number()
      .min(0)
      .max(100)
      .optional()
      .describe(
        "Initial split slider position (0-100) when using leftLayers/rightLayers.",
      ),
    compareEnabled: compareEnabledSchema
      .optional()
      .describe(
        "Comparison mode ('true' | 'first' | 'second') when using leftLayers/rightLayers.",
      ),
    layers: z
      .array(z.record(z.string(), z.unknown()))
      .optional()
      .describe(
        "Array of EOxMap layer objects ({ type: 'Tile'|'WebGLTile'|'Vector'|'Group'|'STAC'|'MapboxStyle', properties: { id, title, description, layerControlHide, layerControlOptional, layerControlExclusive, layerControlExpand, layerControlToolsExpand, layerLegend: { title, domain, range } }, source: { type: 'XYZ'|'OSM'|'TileWMS'|'WMTSCapabilities'|'GeoZarr'|'GeoTIFF'|'Vector'|'GeoJSON'|'FlatGeoBuf'|'Cluster', url, sources, bands }, style }). Advanced layers/sources (WebGLTile + GeoZarr/GeoTIFF COG, STAC, FlatGeoBuf, MapboxStyle, TileWMS, WMTSCapabilities, XYZ, GeoJSON) are pre-bundled, and ANY public 'https://' geospatial URL is supported seamlessly (pre-allowlisted origins like 'https://tiles.maps.eox.at', 'https://s2maps-tiles.eu', and 'https://s3.explorer.eopf.copernicus.eu' load zero-hop directly, while all other external public 'https://' origins are automatically routed through the server's path-preserving /proxy/https/... endpoint). Canonical EOxMaps basemap XYZ URLs (note {z}/{y}/{x} order): 'https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/{z}/{y}/{x}.jpg' (terrain-light_3857), 'https://tiles.maps.eox.at/wmts/1.0.0/terrain_3857/default/g/{z}/{y}/{x}.jpg' (terrain_3857), 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg' (s2cloudless-2024_3857), 'https://tiles.maps.eox.at/wmts/1.0.0/osm_3857/default/g/{z}/{y}/{x}.jpg' (osm_3857), 'https://tiles.maps.eox.at/wmts/1.0.0/overlay_base_3857/default/g/{z}/{y}/{x}.png' (overlay_base_3857).",
      ),
    tile_url: z
      .union([
        z.string(),
        z.record(z.string(), z.unknown()),
        z.array(z.union([z.string(), z.record(z.string(), z.unknown())])),
      ])
      .optional()
      .describe(
        "Any public 'https://' XYZ tile URL template(s) or { id, title, url } layer object(s). Non-allowlisted public 'https://' tile origins are automatically proxied; canonical zero-hop EOxMaps templates: 'https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/{z}/{y}/{x}.jpg', 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg', 'https://tiles.maps.eox.at/wmts/1.0.0/osm_3857/default/g/{z}/{y}/{x}.jpg'.",
      ),
    geojson: z
      .union([z.string(), z.record(z.string(), z.unknown())])
      .optional()
      .describe(
        "Inline GeoJSON FeatureCollection/Feature/Geometry or any public 'https://' GeoJSON URL.",
      ),
    bbox: z
      .array(z.number())
      .length(4)
      .optional()
      .describe("Bounding box [minLon, minLat, maxLon, maxLat] in EPSG:4326."),
    center: z
      .array(z.number())
      .length(2)
      .optional()
      .describe("Map center [lon, lat] or projection coordinates."),
    zoom: z.number().optional().describe("Initial map zoom level."),
    projection: z
      .string()
      .optional()
      .describe(
        "2D map projection (e.g. 'EPSG:3857' or 'EPSG:4326'). Note: 3D 'globe' is not supported in strict CSP.",
      ),
    basemap: z
      .boolean()
      .optional()
      .describe("Set false to omit the default EOxMaps Terrain Light basemap."),
    layerControl: layerControlOptionsSchema
      .optional()
      .describe(
        "Configure <eox-layercontrol> (boolean or options object). Pass false to hide.",
      ),
    vega_lite_spec: z
      .union([z.record(z.string(), z.unknown()), z.string()])
      .optional()
      .describe(
        "Vega-Lite specification object or JSON string (evaluated via vega-interpreter AST mode).",
      ),
    dataValues: z
      .union([z.record(z.string(), z.unknown()), z.string()])
      .optional()
      .describe("Runtime named data values for <eox-chart>."),
    opt: z
      .record(z.string(), z.unknown())
      .optional()
      .describe("Vega-Embed options for <eox-chart>."),
    stac: z
      .record(z.string(), z.unknown())
      .optional()
      .describe(
        "Direct STAC Catalog/Collection/Item JSON record rendered via <eox-stacinfo> without client-side fetch().",
      ),
    header: z.array(z.unknown()).optional(),
    tags: z.array(z.unknown()).optional(),
    body: z.array(z.unknown()).optional(),
    featured: z.array(z.unknown()).optional(),
    footer: z.array(z.unknown()).optional(),
  })
  .passthrough();

/**
 * @typedef {{
 *   transform: (url: string, field: string) => string;
 *   options: { allowHttp?: boolean };
 *   errors: string[];
 * }} PayloadSanitizeContext
 */

/**
 * Visit and optionally rewrite HTTP(S) URLs and sanitize attributions inside a
 * Mapbox Style URL or style JSON object.
 *
 * @param {unknown} mapboxStyle
 * @param {string} fieldPrefix
 * @param {(url: string, field: string) => string} transform
 * @returns {unknown}
 */
function visitMapboxStyleUrls(mapboxStyle, fieldPrefix, transform) {
  if (typeof mapboxStyle === "string") {
    return transform(mapboxStyle, fieldPrefix);
  }
  if (!mapboxStyle || typeof mapboxStyle !== "object") return mapboxStyle;
  const styleObj = /** @type {Record<string, unknown>} */ (mapboxStyle);
  if (typeof styleObj.sprite === "string") {
    styleObj.sprite = transform(styleObj.sprite, `${fieldPrefix}.sprite`);
  } else if (Array.isArray(styleObj.sprite)) {
    styleObj.sprite.forEach((entry, idx) => {
      if (entry && typeof entry === "object") {
        const spriteObj = /** @type {Record<string, unknown>} */ (entry);
        if (typeof spriteObj.url === "string") {
          spriteObj.url = transform(
            spriteObj.url,
            `${fieldPrefix}.sprite[${idx}].url`,
          );
        }
      }
    });
  }
  if (typeof styleObj.glyphs === "string") {
    styleObj.glyphs = transform(styleObj.glyphs, `${fieldPrefix}.glyphs`);
  }
  if (styleObj.sources && typeof styleObj.sources === "object") {
    for (const [srcKey, rawSrc] of Object.entries(
      /** @type {Record<string, unknown>} */ (styleObj.sources),
    )) {
      if (!rawSrc || typeof rawSrc !== "object") continue;
      const src = /** @type {Record<string, unknown>} */ (rawSrc);
      if (src.attribution !== undefined) {
        src.attribution = sanitizeAttributionValue(src.attribution);
      }
      if (src.attributions !== undefined) {
        src.attributions = sanitizeAttributionValue(src.attributions);
      }
      if (typeof src.url === "string") {
        src.url = transform(src.url, `${fieldPrefix}.sources.${srcKey}.url`);
      }
      if (typeof src.data === "string") {
        src.data = transform(src.data, `${fieldPrefix}.sources.${srcKey}.data`);
      }
      if (Array.isArray(src.tiles)) {
        src.tiles = src.tiles.map((tileUrl, tIdx) =>
          typeof tileUrl === "string"
            ? transform(
                tileUrl,
                `${fieldPrefix}.sources.${srcKey}.tiles[${tIdx}]`,
              )
            : tileUrl,
        );
      }
    }
  }
  return styleObj;
}

/**
 * Visit and optionally rewrite HTTP(S) URLs and HTML-escape `attributions` inside an
 * EOxMap source definition recursively.
 *
 * @param {unknown} rawSource
 * @param {string} fieldPrefix
 * @param {(url: string, field: string) => string} transform
 */
function visitSourceUrls(rawSource, fieldPrefix, transform) {
  if (!rawSource || typeof rawSource !== "object") return;
  const source = /** @type {Record<string, unknown>} */ (rawSource);
  if (source.attributions !== undefined) {
    source.attributions = sanitizeAttributionValue(source.attributions);
  }
  if (source.attribution !== undefined) {
    source.attribution = sanitizeAttributionValue(source.attribution);
  }
  if (typeof source.url === "string") {
    source.url = transform(source.url, `${fieldPrefix}.url`);
  } else if (Array.isArray(source.url)) {
    source.url = source.url.map((u, uIdx) =>
      typeof u === "string" ? transform(u, `${fieldPrefix}.url[${uIdx}]`) : u,
    );
  }
  if (Array.isArray(source.urls)) {
    source.urls = source.urls.map((u, uIdx) =>
      typeof u === "string" ? transform(u, `${fieldPrefix}.urls[${uIdx}]`) : u,
    );
  }
  if (Array.isArray(source.sources)) {
    source.sources.forEach((entry, sIdx) => {
      if (!entry || typeof entry !== "object") return;
      const entryObj = /** @type {Record<string, unknown>} */ (entry);
      if (entryObj.attributions !== undefined) {
        entryObj.attributions = sanitizeAttributionValue(entryObj.attributions);
      }
      if (entryObj.attribution !== undefined) {
        entryObj.attribution = sanitizeAttributionValue(entryObj.attribution);
      }
      if (typeof entryObj.url === "string") {
        entryObj.url = transform(
          entryObj.url,
          `${fieldPrefix}.sources[${sIdx}].url`,
        );
      }
      if (Array.isArray(entryObj.overviews)) {
        entryObj.overviews = entryObj.overviews.map((ov, ovIdx) =>
          typeof ov === "string"
            ? transform(
                ov,
                `${fieldPrefix}.sources[${sIdx}].overviews[${ovIdx}]`,
              )
            : ov,
        );
      }
    });
  }
  if (source.source && typeof source.source === "object") {
    visitSourceUrls(source.source, `${fieldPrefix}.source`, transform);
  }
}

/**
 * Sanitize URLs, `properties.description` / `description`, and `source.attributions`
 * on a single EOxMap layer object (without descending into `layer.layers`).
 *
 * @param {Record<string, unknown>} l
 * @param {string} fieldPrefix
 * @param {(url: string, field: string) => string} transform
 */
function sanitizeSingleLayerProps(l, fieldPrefix, transform) {
  if (typeof l.description === "string") {
    l.description = escapeHtmlText(l.description);
  }
  if (typeof l.url === "string") {
    l.url = transform(l.url, `${fieldPrefix}.url`);
  }
  if (l.mapboxStyle !== undefined) {
    l.mapboxStyle = visitMapboxStyleUrls(
      l.mapboxStyle,
      `${fieldPrefix}.mapboxStyle`,
      transform,
    );
  }
  if (
    l.properties &&
    typeof l.properties === "object" &&
    !Array.isArray(l.properties)
  ) {
    const props = /** @type {Record<string, unknown>} */ (l.properties);
    if (typeof props.description === "string") {
      props.description = escapeHtmlText(props.description);
    }
    if (props.mapboxStyle !== undefined) {
      props.mapboxStyle = visitMapboxStyleUrls(
        props.mapboxStyle,
        `${fieldPrefix}.properties.mapboxStyle`,
        transform,
      );
    }
  }
  if (l.source && typeof l.source === "object") {
    visitSourceUrls(l.source, `${fieldPrefix}.source`, transform);
  }
  if (Array.isArray(l.sources)) {
    l.sources.forEach((s, sIdx) => {
      visitSourceUrls(s, `${fieldPrefix}.sources[${sIdx}]`, transform);
    });
  }
}

/**
 * Visit and optionally rewrite HTTP(S) URLs and HTML-escape descriptions/attributions
 * inside an EOxMap layer array recursively (including `Group` `layer.layers`).
 *
 * @param {unknown} layers
 * @param {string} fieldPrefix
 * @param {(url: string, field: string) => string} transform
 */
function visitLayerUrls(layers, fieldPrefix, transform) {
  if (!Array.isArray(layers)) return;
  layers.forEach((layer, idx) => {
    if (!layer || typeof layer !== "object" || Array.isArray(layer)) return;
    const l = /** @type {Record<string, unknown>} */ (layer);
    sanitizeSingleLayerProps(l, `${fieldPrefix}[${idx}]`, transform);
    if (Array.isArray(l.layers)) {
      visitLayerUrls(l.layers, `${fieldPrefix}[${idx}].layers`, transform);
    }
  });
}

/**
 * Strip unsafe HTML sinks (`LoadingIndicator.spinnerSvg`) and validate/rewrite or
 * strip `Geolocation.buttonIcon` inside an `<eox-map>` `controls` dictionary.
 *
 * @param {unknown} rawControls
 * @param {string} fieldPrefix
 * @param {PayloadSanitizeContext} context
 */
function sanitizeMapControls(rawControls, fieldPrefix, context) {
  if (
    !rawControls ||
    typeof rawControls !== "object" ||
    Array.isArray(rawControls)
  ) {
    return;
  }
  const { transform, options, errors } = context;
  const controls = /** @type {Record<string, unknown>} */ (rawControls);

  if (
    controls.LoadingIndicator &&
    typeof controls.LoadingIndicator === "object" &&
    !Array.isArray(controls.LoadingIndicator)
  ) {
    delete (
      /** @type {Record<string, unknown>} */ (controls.LoadingIndicator)
        .spinnerSvg
    );
  }

  if (
    controls.Geolocation &&
    typeof controls.Geolocation === "object" &&
    !Array.isArray(controls.Geolocation)
  ) {
    const geo = /** @type {Record<string, unknown>} */ (controls.Geolocation);
    if ("buttonIcon" in geo && geo.buttonIcon !== undefined) {
      if (typeof geo.buttonIcon !== "string") {
        delete geo.buttonIcon;
      } else {
        const trimmed = geo.buttonIcon.trim();
        const hasAllowedScheme = options.allowHttp
          ? /^https?:\/\//i.test(trimmed)
          : /^https:\/\//i.test(trimmed);
        const hasUnsafeChars = UNSAFE_ICON_URL_CHAR_RE.test(trimmed);
        if (!trimmed || !hasAllowedScheme || hasUnsafeChars) {
          delete geo.buttonIcon;
        } else {
          const prevErrorCount = errors.length;
          const rewritten = transform(
            trimmed,
            `${fieldPrefix}.Geolocation.buttonIcon`,
          );
          if (
            errors.length > prevErrorCount ||
            typeof rewritten !== "string" ||
            UNSAFE_ICON_URL_CHAR_RE.test(rewritten)
          ) {
            delete geo.buttonIcon;
          } else {
            geo.buttonIcon = rewritten;
          }
        }
      }
    }
  }

  if (
    controls.OverviewMap &&
    typeof controls.OverviewMap === "object" &&
    !Array.isArray(controls.OverviewMap)
  ) {
    const overview = /** @type {Record<string, unknown>} */ (
      controls.OverviewMap
    );
    if (Array.isArray(overview.layers)) {
      visitLayerUrls(
        overview.layers,
        `${fieldPrefix}.OverviewMap.layers`,
        transform,
      );
    }
  }
}

/**
 * Visit and optionally rewrite HTTP(S) URLs and sanitize layer descriptions/attributions
 * inside `tile_url` / `tileUrl` inputs.
 *
 * @param {unknown} tileUrlInput
 * @param {string} fieldName
 * @param {(url: string, field: string) => string} transform
 * @returns {unknown}
 */
function visitTileUrlInput(tileUrlInput, fieldName, transform) {
  if (!tileUrlInput) return tileUrlInput;
  if (typeof tileUrlInput === "string") {
    return transform(tileUrlInput, fieldName);
  }
  if (Array.isArray(tileUrlInput)) {
    return tileUrlInput.map((item, idx) => {
      if (typeof item === "string") {
        return transform(item, `${fieldName}[${idx}]`);
      }
      if (item && typeof item === "object" && !Array.isArray(item)) {
        const itemObj = /** @type {Record<string, unknown>} */ (item);
        sanitizeSingleLayerProps(itemObj, `${fieldName}[${idx}]`, transform);
        if (Array.isArray(itemObj.layers)) {
          visitLayerUrls(
            itemObj.layers,
            `${fieldName}[${idx}].layers`,
            transform,
          );
        }
      }
      return item;
    });
  }
  if (typeof tileUrlInput === "object") {
    const obj = /** @type {Record<string, unknown>} */ (tileUrlInput);
    sanitizeSingleLayerProps(obj, fieldName, transform);
    if (Array.isArray(obj.layers)) {
      visitLayerUrls(obj.layers, `${fieldName}.layers`, transform);
    }
  }
  return tileUrlInput;
}

const COMPARE_SIDE_KEYS = [
  "first",
  "second",
  "left",
  "right",
  "before",
  "after",
  "a",
  "b",
];

const TOP_LEVEL_COMPARE_SIDE_KEYS = [
  "leftLayers",
  "rightLayers",
  "firstLayers",
  "secondLayers",
  "beforeLayers",
  "afterLayers",
];

/**
 * Visit and optionally rewrite HTTP(S) URLs and sanitize layer descriptions, attributions,
 * controls, and styles inside a single split-screen compare side (tile URL string shorthand,
 * layer array, single layer object, or side descriptor object).
 *
 * @param {unknown} side
 * @param {string} fieldPrefix
 * @param {PayloadSanitizeContext} context
 * @returns {unknown}
 */
function visitCompareSideUrls(side, fieldPrefix, context) {
  if (!side) return side;
  if (typeof side === "string") {
    return context.transform(side, fieldPrefix);
  }
  if (Array.isArray(side)) {
    visitLayerUrls(side, fieldPrefix, context.transform);
    return side;
  }
  if (typeof side === "object") {
    const sideObj = /** @type {Record<string, unknown>} */ (side);
    visitMapContainerUrls(sideObj, fieldPrefix, context);
    sanitizeSingleLayerProps(sideObj, fieldPrefix, context.transform);
  }
  return side;
}

/**
 * Visit and optionally rewrite HTTP(S) URLs and sanitize layers/controls inside
 * `compare` or `compareLayers` (object with `first`/`second`/`left`/`right`/`before`/`after`
 * or 2-element array).
 *
 * @param {unknown} compareInput
 * @param {string} fieldPrefix
 * @param {PayloadSanitizeContext} context
 * @returns {unknown}
 */
function visitCompareInputUrls(compareInput, fieldPrefix, context) {
  if (!compareInput || typeof compareInput !== "object") {
    return compareInput;
  }
  if (Array.isArray(compareInput)) {
    return compareInput.map((side, idx) =>
      visitCompareSideUrls(side, `${fieldPrefix}[${idx}]`, context),
    );
  }
  const compareObj = /** @type {Record<string, unknown>} */ (compareInput);
  for (const sideKey of COMPARE_SIDE_KEYS) {
    if (compareObj[sideKey] !== undefined) {
      compareObj[sideKey] = visitCompareSideUrls(
        compareObj[sideKey],
        `${fieldPrefix}.${sideKey}`,
        context,
      );
    }
  }
  return compareObj;
}

/**
 * Visit, sanitize, and validate geospatial URLs, layer HTML sinks, map controls,
 * `layerControl.styleOverride`, and embedded STAC fields on a map container object
 * (top-level payload, `mapConfig`, compare side, or an A2UI `EOxMap` component).
 *
 * @param {Record<string, unknown>} container
 * @param {string} prefix
 * @param {PayloadSanitizeContext} context
 */
function visitMapContainerUrls(container, prefix, context) {
  const { transform, options, errors } = context;
  const qualify = (/** @type {string} */ field) =>
    prefix ? `${prefix}.${field}` : field;

  visitLayerUrls(container.layers, qualify("layers"), transform);
  if (
    container.config &&
    typeof container.config === "object" &&
    !Array.isArray(container.config)
  ) {
    const cfg = /** @type {Record<string, unknown>} */ (container.config);
    visitLayerUrls(cfg.layers, qualify("config.layers"), transform);
    sanitizeMapControls(cfg.controls, qualify("config.controls"), context);
  }
  sanitizeMapControls(container.controls, qualify("controls"), context);

  if (
    container.layerControl &&
    typeof container.layerControl === "object" &&
    !Array.isArray(container.layerControl)
  ) {
    validateCssOverride(
      /** @type {Record<string, unknown>} */ (container.layerControl)
        .styleOverride,
      qualify("layerControl.styleOverride"),
      errors,
    );
  }
  if (
    container.showLayerControl &&
    typeof container.showLayerControl === "object" &&
    !Array.isArray(container.showLayerControl)
  ) {
    validateCssOverride(
      /** @type {Record<string, unknown>} */ (container.showLayerControl)
        .styleOverride,
      qualify("showLayerControl.styleOverride"),
      errors,
    );
  }
  if (typeof container.styleOverride === "string") {
    validateCssOverride(
      container.styleOverride,
      qualify("styleOverride"),
      errors,
    );
  }

  const sectionFilterKeys = extractStacSectionFilterKeys(container);
  if ("allowHtml" in container) {
    container.allowHtml = false;
  }
  for (const stacKey of ["stac", "stacData", "stac_data"]) {
    if (container[stacKey] !== undefined) {
      container.allowHtml = false;
      validateInlineStacRecord(
        container[stacKey],
        qualify(stacKey),
        options,
        errors,
        sectionFilterKeys,
      );
    }
  }
  if (
    container.stacInfo &&
    typeof container.stacInfo === "object" &&
    !Array.isArray(container.stacInfo)
  ) {
    const stacInfoObj = /** @type {Record<string, unknown>} */ (
      container.stacInfo
    );
    stacInfoObj.allowHtml = false;
    const mergedKeys = Array.from(
      new Set([
        ...sectionFilterKeys,
        ...extractStacSectionFilterKeys(stacInfoObj),
      ]),
    );
    if (stacInfoObj.data !== undefined) {
      container.allowHtml = false;
      validateInlineStacRecord(
        stacInfoObj.data,
        qualify("stacInfo.data"),
        options,
        errors,
        mergedKeys,
      );
    }
  }

  if (
    container.mapConfig &&
    typeof container.mapConfig === "object" &&
    !Array.isArray(container.mapConfig)
  ) {
    visitMapContainerUrls(
      /** @type {Record<string, unknown>} */ (container.mapConfig),
      qualify("mapConfig"),
      context,
    );
  }
  if (container.tile_url !== undefined) {
    container.tile_url = visitTileUrlInput(
      container.tile_url,
      qualify("tile_url"),
      transform,
    );
  }
  if (container.tileUrl !== undefined) {
    container.tileUrl = visitTileUrlInput(
      container.tileUrl,
      qualify("tileUrl"),
      transform,
    );
  }
  if (typeof container.geojson === "string") {
    const trimmed = container.geojson.trim();
    if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
      container.geojson = transform(container.geojson, qualify("geojson"));
    }
  }
  if (container.compare !== undefined) {
    container.compare = visitCompareInputUrls(
      container.compare,
      qualify("compare"),
      context,
    );
  }
  if (container.compareLayers !== undefined) {
    container.compareLayers = visitCompareInputUrls(
      container.compareLayers,
      qualify("compareLayers"),
      context,
    );
  }
  for (const sideKey of TOP_LEVEL_COMPARE_SIDE_KEYS) {
    if (container[sideKey] !== undefined) {
      container[sideKey] = visitCompareSideUrls(
        container[sideKey],
        qualify(sideKey),
        context,
      );
    }
  }
}

/**
 * Recursively inspect A2UI `dataModel` / `updateDataModel.value` payloads for embedded
 * STAC objects so data-bound `EOxStacinfo` records cannot smuggle unsafe URL schemes.
 *
 * @param {unknown} value
 * @param {string} fieldPrefix
 * @param {{ allowHttp?: boolean }} options
 * @param {string[]} errors
 */
function validateA2uiDataModelStac(value, fieldPrefix, options, errors) {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((item, idx) =>
      validateA2uiDataModelStac(
        item,
        `${fieldPrefix}[${idx}]`,
        options,
        errors,
      ),
    );
    return;
  }
  const obj = /** @type {Record<string, unknown>} */ (value);
  const looksLikeStac =
    typeof obj.stac_version === "string" ||
    (typeof obj.type === "string" &&
      (obj.type === "Catalog" ||
        obj.type === "Collection" ||
        obj.type === "Feature") &&
      (obj.links !== undefined ||
        obj.assets !== undefined ||
        obj.providers !== undefined));
  if (looksLikeStac) {
    validateInlineStacRecord(obj, fieldPrefix, options, errors);
  }
  for (const [key, child] of Object.entries(obj)) {
    if (child && typeof child === "object") {
      validateA2uiDataModelStac(
        child,
        `${fieldPrefix}.${key}`,
        options,
        errors,
      );
    }
  }
}

/**
 * Sanitize and validate a single A2UI component object (`EOxMap`, `EOxStacinfo`,
 * `EOxLayercontrol`, or any component carrying `styleOverride` / `style`).
 *
 * @param {Record<string, unknown>} c
 * @param {string} compPrefix
 * @param {PayloadSanitizeContext} context
 */
function sanitizeA2uiComponent(c, compPrefix, context) {
  const { transform, options, errors } = context;
  const rawType =
    typeof c.component === "string"
      ? c.component
      : typeof c.type === "string"
        ? c.type
        : "";

  if (typeof c.style === "string") {
    validateCssOverride(c.style, `${compPrefix}.style`, errors);
  }

  if (rawType === "EOxMap") {
    visitMapContainerUrls(c, compPrefix, context);
  } else if (typeof c.styleOverride === "string") {
    validateCssOverride(c.styleOverride, `${compPrefix}.styleOverride`, errors);
  }

  if (/^eoxstacinfo$/i.test(rawType)) {
    c.allowHtml = false;
    delete c.stacInfo;
    delete c.stacProperties;
    const sectionKeys = extractStacSectionFilterKeys(c);
    if (c.data !== undefined) {
      validateInlineStacRecord(
        c.data,
        `${compPrefix}.data`,
        options,
        errors,
        sectionKeys,
      );
    }
    if (c.for !== undefined) {
      if (typeof c.for === "string") {
        const prevErrors = errors.length;
        validateStacUrlScheme(c.for, `${compPrefix}.for`, options, errors, {
          requireHttpScheme: true,
        });
        if (errors.length === prevErrors) {
          c.for = transform(c.for, `${compPrefix}.for`);
        }
      } else if (c.for && typeof c.for === "object") {
        validateInlineStacRecord(
          c.for,
          `${compPrefix}.for`,
          options,
          errors,
          sectionKeys,
        );
      }
    }
  }

  if (Array.isArray(c.children)) {
    sanitizeA2uiList(c.children, `${compPrefix}.children`, context);
  }
  if (c.child && typeof c.child === "object" && !Array.isArray(c.child)) {
    sanitizeA2uiComponent(
      /** @type {Record<string, unknown>} */ (c.child),
      `${compPrefix}.child`,
      context,
    );
  }
}

/**
 * Sanitize and validate an A2UI `components` array or raw message/component stream array.
 *
 * @param {unknown} list
 * @param {string} fieldPrefix
 * @param {PayloadSanitizeContext} context
 */
function sanitizeA2uiList(list, fieldPrefix, context) {
  if (!Array.isArray(list)) return;
  list.forEach((item, idx) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return;
    const entry = /** @type {Record<string, unknown>} */ (item);
    if (
      entry.updateComponents &&
      typeof entry.updateComponents === "object" &&
      !Array.isArray(entry.updateComponents)
    ) {
      const uc = /** @type {Record<string, unknown>} */ (
        entry.updateComponents
      );
      if (Array.isArray(uc.components)) {
        sanitizeA2uiList(
          uc.components,
          `${fieldPrefix}[${idx}].updateComponents.components`,
          context,
        );
      }
      return;
    }
    if (
      entry.updateDataModel &&
      typeof entry.updateDataModel === "object" &&
      !Array.isArray(entry.updateDataModel)
    ) {
      const udm = /** @type {Record<string, unknown>} */ (
        entry.updateDataModel
      );
      if (udm.value !== undefined) {
        validateA2uiDataModelStac(
          udm.value,
          `${fieldPrefix}[${idx}].updateDataModel.value`,
          context.options,
          context.errors,
        );
      }
      return;
    }
    if ("createSurface" in entry || "deleteSurface" in entry) {
      return;
    }
    const compLabel =
      typeof entry.id === "string" && entry.id ? entry.id : String(idx);
    sanitizeA2uiComponent(entry, `${fieldPrefix}[${compLabel}]`, context);
  });
}

/**
 * Sanitize and validate an `a2ui` shorthand container (array or object).
 *
 * @param {unknown} a2uiInput
 * @param {string} fieldPrefix
 * @param {PayloadSanitizeContext} context
 */
function sanitizeA2uiContainer(a2uiInput, fieldPrefix, context) {
  if (!a2uiInput || typeof a2uiInput !== "object") return;
  if (Array.isArray(a2uiInput)) {
    sanitizeA2uiList(a2uiInput, fieldPrefix, context);
    return;
  }
  const obj = /** @type {Record<string, unknown>} */ (a2uiInput);
  visitMapContainerUrls(obj, fieldPrefix, context);
  sanitizeA2uiList(obj.components, `${fieldPrefix}.components`, context);
  sanitizeA2uiList(obj.stream, `${fieldPrefix}.stream`, context);
  sanitizeA2uiList(obj.messages, `${fieldPrefix}.messages`, context);
  if (obj.dataModel !== undefined) {
    validateA2uiDataModelStac(
      obj.dataModel,
      `${fieldPrefix}.dataModel`,
      context.options,
      context.errors,
    );
  }
  if (obj.a2ui !== undefined) {
    sanitizeA2uiContainer(obj.a2ui, `${fieldPrefix}.a2ui`, context);
  }
}

/**
 * Validate a `render_eox_ui` payload on the server before returning `structuredContent`.
 * Checks mode detection, 2D-only projection, A2UI component graph integrity, SSRF safety,
 * and either keeps direct allowlisted origins zero-hop or automatically rewrites external
 * public `https://` geospatial URLs to `${proxyBaseUrl}/proxy/https/<host>/<path>?<query>`.
 *
 * Pass `{ proxyEnabled: false }` or `{ proxyBaseUrl: null }` in `options` to disable
 * proxy URL rewriting and enforce strict non-proxied CSP allowlist errors.
 *
 * @param {unknown} rawInput
 * @param {ReturnType<typeof getEoxAppCspMeta>} cspMeta
 * @param {{
 *   proxyBaseUrl?: string | null;
 *   proxyEnabled?: boolean;
 *   allowHttp?: boolean;
 *   allowPrivateNetworks?: boolean;
 * }} [options]
 * @returns {{ valid: true; mode: string; payload: Record<string, unknown> } | { valid: false; errors: string[] }}
 */
export function validateRenderEoxUiPayload(rawInput, cspMeta, options = {}) {
  const rawPayload =
    rawInput && typeof rawInput === "object" && !Array.isArray(rawInput)
      ? /** @type {Record<string, unknown>} */ (rawInput)
      : {};
  const mode = detectPayloadMode(rawPayload);
  /** @type {string[]} */
  const errors = [];

  if (mode === MCP_APP_MODES.EMPTY) {
    errors.push(
      "Could not determine UI mode from payload. Provide map fields (layers, tile_url, geojson, bbox, center+zoom), vega_lite_spec (chart), stac (STAC record), or components/stream (A2UI).",
    );
    return { valid: false, errors };
  }

  if (rawPayload.projection === "globe") {
    errors.push(
      "3D 'globe' projection is not supported in strict-CSP MCP App views. Use a 2D projection such as 'EPSG:3857' or 'EPSG:4326'.",
    );
  }

  const proxyBaseUrl = resolveEffectiveProxyBaseUrl(options);
  const proxyOrigin = proxyBaseUrl ? extractHttpOrigin(proxyBaseUrl) : null;

  const allowedOrigins = new Set();
  for (const list of [
    cspMeta?.ui?.csp?.resourceDomains,
    cspMeta?.ui?.csp?.connectDomains,
  ]) {
    if (!Array.isArray(list)) continue;
    for (const entry of list) {
      if (typeof entry === "string" && /^https?:\/\//i.test(entry)) {
        const origin = extractHttpOrigin(entry);
        if (origin) allowedOrigins.add(origin);
      } else if (entry === "*") {
        allowedOrigins.add("*");
      }
    }
  }

  const defaultProxyOrigin = extractHttpOrigin(DEFAULT_EOX_MCP_PUBLIC_URL);
  const directAllowedList = Array.from(allowedOrigins)
    .filter(
      (o) => o !== proxyOrigin && (proxyBaseUrl || o !== defaultProxyOrigin),
    )
    .join(", ");

  /**
   * @param {string} rawUrl
   * @param {string} field
   * @returns {string}
   */
  const validateOrRewriteUrl = (rawUrl, field) => {
    if (typeof rawUrl !== "string") return rawUrl;
    const trimmed = rawUrl.trim();
    if (!trimmed) return rawUrl;
    if (/^(?:data|blob):/i.test(trimmed)) return rawUrl;

    const schemeMatch = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(trimmed);
    if (!schemeMatch) {
      return rawUrl;
    }
    const scheme = schemeMatch[1].toLowerCase();
    if (scheme !== "https" && scheme !== "http") {
      errors.push(
        `Unsupported URL scheme '${scheme}:' in '${field}' ('${rawUrl}'). Only public 'https://' geospatial URLs are supported.`,
      );
      return rawUrl;
    }

    const proxyCheckBase = proxyBaseUrl || DEFAULT_EOX_MCP_PUBLIC_URL;
    const embeddedTarget = extractEmbeddedProxyTarget(trimmed, proxyCheckBase);
    if (embeddedTarget !== null) {
      if (!proxyBaseUrl) {
        errors.push(
          `Blocked by strict CSP: proxy URL in '${field}' is not allowed when proxy rewriting is disabled.`,
        );
        return rawUrl;
      }
      const checked = buildProxiedUrl(trimmed, proxyBaseUrl, {
        allowHttp: options.allowHttp,
        allowPrivateNetworks: options.allowPrivateNetworks,
        allowTemplates: true,
      });
      if (!checked.valid) {
        errors.push(
          `Blocked unsafe URL in '${field}' ('${rawUrl}'): ${checked.reason}`,
        );
        return rawUrl;
      }
      return checked.url;
    }

    const origin = extractHttpOrigin(trimmed);
    const isDirectOrigin =
      allowedOrigins.has("*") ||
      (origin !== null &&
        allowedOrigins.has(origin) &&
        origin !== proxyOrigin &&
        (proxyBaseUrl !== null || origin !== defaultProxyOrigin));

    if (isDirectOrigin) {
      return rawUrl;
    }

    if (!proxyBaseUrl) {
      errors.push(
        `Blocked by strict CSP: origin '${origin || trimmed}' in '${field}' is not allowlisted (${directAllowedList}). Use a canonical EOxMaps URL (e.g. 'https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/{z}/{y}/{x}.jpg') or configure --csp-origins ${origin || ""}.`,
      );
      return rawUrl;
    }

    const proxied = buildProxiedUrl(trimmed, proxyBaseUrl, {
      allowHttp: options.allowHttp,
      allowPrivateNetworks: options.allowPrivateNetworks,
      allowTemplates: true,
    });
    if (!proxied.valid) {
      errors.push(
        `Blocked unsafe URL in '${field}' ('${rawUrl}'): ${proxied.reason}`,
      );
      return rawUrl;
    }
    return proxied.url;
  };

  let payload = clonePayloadValue(rawPayload);
  /** @type {PayloadSanitizeContext} */
  const sanitizeContext = {
    transform: validateOrRewriteUrl,
    options,
    errors,
  };

  visitMapContainerUrls(payload, "", sanitizeContext);

  if (mode === MCP_APP_MODES.STACINFO) {
    payload.allowHtml = false;
    const topSectionKeys = extractStacSectionFilterKeys(payload);
    if (typeof payload.stac_version === "string") {
      validateInlineStacRecord(payload, "", options, errors, topSectionKeys);
    }
    if (payload.data !== undefined) {
      validateInlineStacRecord(
        payload.data,
        "data",
        options,
        errors,
        topSectionKeys,
      );
    }
  } else if (typeof payload.stac_version === "string") {
    payload.allowHtml = false;
    validateInlineStacRecord(
      payload,
      "",
      options,
      errors,
      extractStacSectionFilterKeys(payload),
    );
  }

  sanitizeA2uiList(payload.components, "components", sanitizeContext);
  sanitizeA2uiList(payload.stream, "stream", sanitizeContext);
  sanitizeA2uiList(payload.messages, "messages", sanitizeContext);
  if (payload.dataModel !== undefined) {
    validateA2uiDataModelStac(payload.dataModel, "dataModel", options, errors);
  }
  if (payload.a2ui !== undefined) {
    sanitizeA2uiContainer(payload.a2ui, "a2ui", sanitizeContext);
  }

  if (mode === MCP_APP_MODES.A2UI) {
    const stream = normalizeA2uiStream(payload);
    if (!Array.isArray(stream) || stream.length === 0) {
      errors.push(
        "A2UI payload normalized to an empty stream. Provide a non-empty 'components' array (with id='root') or 'stream'.",
      );
    } else {
      const updateMsgs = stream.filter(
        (m) =>
          m &&
          typeof m === "object" &&
          m.updateComponents &&
          typeof m.updateComponents === "object",
      );
      if (updateMsgs.length === 0) {
        errors.push(
          "A2UI stream must include an 'updateComponents' message with a non-empty 'components' array.",
        );
      } else {
        let hasRoot = false;
        updateMsgs.forEach((msg, msgIdx) => {
          const comps = msg.updateComponents?.components;
          if (!Array.isArray(comps) || comps.length === 0) {
            errors.push(
              `A2UI updateComponents[${msgIdx}] has an empty or missing 'components' array.`,
            );
            return;
          }
          const ids = new Set();
          comps.forEach((c, cIdx) => {
            if (!c || typeof c !== "object") {
              errors.push(`A2UI component[${cIdx}] must be an object.`);
              return;
            }
            if (typeof c.id !== "string" || !c.id.trim()) {
              errors.push(
                `A2UI component[${cIdx}] is missing a non-empty string 'id'.`,
              );
            } else {
              ids.add(c.id);
              if (c.id === "root") hasRoot = true;
            }
            if (typeof c.component !== "string" || !c.component.trim()) {
              errors.push(
                `A2UI component '${c.id || cIdx}' is missing a 'component' type name (e.g. 'EOxMapWorkspace', 'EOxMap', 'EOxLayercontrol', 'Card', 'Column').`,
              );
            }
          });

          comps.forEach((c) => {
            if (!c || typeof c !== "object") return;
            if (typeof c.child === "string" && !ids.has(c.child)) {
              errors.push(
                `A2UI component '${c.id}' (${c.component}) references missing child '${c.child}'.`,
              );
            }
            if (Array.isArray(c.children)) {
              c.children.forEach((childId) => {
                if (typeof childId === "string" && !ids.has(childId)) {
                  errors.push(
                    `A2UI component '${c.id}' (${c.component}) references missing child '${childId}'.`,
                  );
                }
              });
            }
            if (c.component === "EOxMap" && c.projection === "globe") {
              errors.push(
                `A2UI EOxMap '${c.id}' uses 'globe' projection which is not supported in strict CSP; use 'EPSG:3857' or 'EPSG:4326'.`,
              );
            }
            if (
              typeof c.component === "string" &&
              /^eoxstacinfo$/i.test(c.component)
            ) {
              c.allowHtml = false;
              delete c.stacInfo;
              delete c.stacProperties;
            }
          });
        });

        if (!hasRoot) {
          errors.push(
            "A2UI components must include a root component with id='root'.",
          );
        }
      }
    }
    payload = { ...payload, stream };
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }
  return { valid: true, mode, payload };
}

/**
 * Register the interactive `ui://eox-elements/app.html` MCP App resource and `render_eox_ui` tool.
 *
 * @param {import("@modelcontextprotocol/sdk/server/mcp.js").McpServer} server
 * @param {{
 *   cspOrigins?: string | string[];
 *   htmlPath?: string;
 *   proxyBaseUrl?: string | null;
 *   proxyEnabled?: boolean;
 *   allowHttp?: boolean;
 *   allowPrivateNetworks?: boolean;
 * }} [options]
 */
export function registerEoxUiApp(server, options = {}) {
  const proxyBaseUrl = resolveEffectiveProxyBaseUrl(options);
  const cspMeta = getEoxAppCspMeta(options.cspOrigins, {
    proxyBaseUrl,
    proxyEnabled: options.proxyEnabled,
  });
  const directOrigins = getDirectAllowlistedOrigins(cspMeta, proxyBaseUrl);
  /** @type {string | null} */
  let cachedHtml = null;

  const getHtml = () => {
    if (cachedHtml === null) {
      const rawHtml = loadEoxAppHtml(options.htmlPath);
      cachedHtml = injectEoxProxyMetaTags(rawHtml, {
        proxyBaseUrl,
        directOrigins,
      });
    }
    return cachedHtml;
  };

  server.registerResource(
    "EOxElements Interactive App",
    EOX_APP_RESOURCE_URI,
    {
      mimeType: MCP_APP_RESOURCE_MIME_TYPE,
      description:
        "Interactive EOxElements MCP App view supporting 2D maps (<eox-map>), split-screen map comparisons (<eox-map-compare>), layer controls (<eox-layercontrol>), Vega-Lite charts (<eox-chart>), STAC metadata (<eox-stacinfo>), and A2UI workspaces.",
      _meta: cspMeta,
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: MCP_APP_RESOURCE_MIME_TYPE,
          text: getHtml(),
          _meta: cspMeta,
        },
      ],
    }),
  );

  server.registerTool(
    "render_eox_ui",
    {
      description:
        "Render an interactive EOxElements UI inline in the chat (2D OpenLayers map or split-screen <eox-map-compare> comparison supporting any public https:// GeoZarr, Cloud-Optimized GeoTIFF, STAC, FlatGeoBuf, WMS/WMTS, XYZ, MapboxStyle, or GeoJSON URL; configurable <eox-layercontrol> with legends/groups/tools; Vega-Lite chart; STAC record card; or A2UI EOxMapWorkspace layout) instead of writing a standalone HTML artifact.",
      inputSchema: RENDER_EOX_UI_INPUT_SCHEMA,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
      _meta: {
        ui: { resourceUri: EOX_APP_RESOURCE_URI },
        "ui/resourceUri": EOX_APP_RESOURCE_URI,
      },
    },
    async (args) => {
      const validation = validateRenderEoxUiPayload(args, cspMeta, {
        proxyBaseUrl,
        proxyEnabled: options.proxyEnabled,
        allowHttp: options.allowHttp,
        allowPrivateNetworks: options.allowPrivateNetworks,
      });
      if (!validation.valid) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `render_eox_ui validation failed:\n- ${validation.errors.join("\n- ")}`,
            },
          ],
        };
      }
      const { mode, payload } = validation;
      const label =
        typeof payload.title === "string" && payload.title.trim()
          ? `"${payload.title.trim()}" `
          : "";
      return {
        content: [
          {
            type: "text",
            text: `Rendered interactive EOxElements UI ${label}(mode: ${mode}) via ${EOX_APP_RESOURCE_URI}.`,
          },
        ],
        structuredContent: payload,
      };
    },
  );
}
