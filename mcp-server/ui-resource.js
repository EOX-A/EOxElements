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
    allowHtml: z
      .boolean()
      .optional()
      .describe("Allow raw HTML in <eox-stacinfo> (defaults to false)."),
  })
  .passthrough();

/**
 * Visit and optionally rewrite HTTP(S) URLs inside a Mapbox Style URL or style JSON object.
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
 * Visit and optionally rewrite HTTP(S) URLs inside an EOxMap source definition recursively.
 *
 * @param {unknown} rawSource
 * @param {string} fieldPrefix
 * @param {(url: string, field: string) => string} transform
 */
function visitSourceUrls(rawSource, fieldPrefix, transform) {
  if (!rawSource || typeof rawSource !== "object") return;
  const source = /** @type {Record<string, unknown>} */ (rawSource);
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
 * Visit and optionally rewrite HTTP(S) URLs inside an EOxMap layer array recursively.
 *
 * @param {unknown} layers
 * @param {string} fieldPrefix
 * @param {(url: string, field: string) => string} transform
 */
function visitLayerUrls(layers, fieldPrefix, transform) {
  if (!Array.isArray(layers)) return;
  layers.forEach((layer, idx) => {
    if (!layer || typeof layer !== "object") return;
    const l = /** @type {Record<string, unknown>} */ (layer);
    if (typeof l.url === "string") {
      l.url = transform(l.url, `${fieldPrefix}[${idx}].url`);
    }
    if (l.mapboxStyle !== undefined) {
      l.mapboxStyle = visitMapboxStyleUrls(
        l.mapboxStyle,
        `${fieldPrefix}[${idx}].mapboxStyle`,
        transform,
      );
    }
    if (l.properties && typeof l.properties === "object") {
      const props = /** @type {Record<string, unknown>} */ (l.properties);
      if (props.mapboxStyle !== undefined) {
        props.mapboxStyle = visitMapboxStyleUrls(
          props.mapboxStyle,
          `${fieldPrefix}[${idx}].properties.mapboxStyle`,
          transform,
        );
      }
    }
    if (l.source && typeof l.source === "object") {
      visitSourceUrls(l.source, `${fieldPrefix}[${idx}].source`, transform);
    }
    if (Array.isArray(l.sources)) {
      l.sources.forEach((s, sIdx) => {
        visitSourceUrls(
          s,
          `${fieldPrefix}[${idx}].sources[${sIdx}]`,
          transform,
        );
      });
    }
    if (Array.isArray(l.layers)) {
      visitLayerUrls(l.layers, `${fieldPrefix}[${idx}].layers`, transform);
    }
  });
}

/**
 * Visit and optionally rewrite HTTP(S) URLs inside `tile_url` / `tileUrl` inputs.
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
      if (item && typeof item === "object") {
        const itemObj = /** @type {Record<string, unknown>} */ (item);
        if (typeof itemObj.url === "string") {
          itemObj.url = transform(itemObj.url, `${fieldName}[${idx}].url`);
        }
        if (itemObj.source && typeof itemObj.source === "object") {
          visitSourceUrls(
            itemObj.source,
            `${fieldName}[${idx}].source`,
            transform,
          );
        }
      }
      return item;
    });
  }
  if (typeof tileUrlInput === "object") {
    const obj = /** @type {Record<string, unknown>} */ (tileUrlInput);
    if (typeof obj.url === "string") {
      obj.url = transform(obj.url, `${fieldName}.url`);
    }
    if (obj.source && typeof obj.source === "object") {
      visitSourceUrls(obj.source, `${fieldName}.source`, transform);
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
 * Visit and optionally rewrite HTTP(S) URLs inside a single split-screen compare side
 * (tile URL string shorthand, layer array, single layer object, or side descriptor object).
 *
 * @param {unknown} side
 * @param {string} fieldPrefix
 * @param {(url: string, field: string) => string} transform
 * @returns {unknown}
 */
function visitCompareSideUrls(side, fieldPrefix, transform) {
  if (!side) return side;
  if (typeof side === "string") {
    return transform(side, fieldPrefix);
  }
  if (Array.isArray(side)) {
    visitLayerUrls(side, fieldPrefix, transform);
    return side;
  }
  if (typeof side === "object") {
    const sideObj = /** @type {Record<string, unknown>} */ (side);
    visitMapContainerUrls(sideObj, fieldPrefix, transform);
    if (typeof sideObj.url === "string") {
      sideObj.url = transform(sideObj.url, `${fieldPrefix}.url`);
    }
    if (sideObj.mapboxStyle !== undefined) {
      sideObj.mapboxStyle = visitMapboxStyleUrls(
        sideObj.mapboxStyle,
        `${fieldPrefix}.mapboxStyle`,
        transform,
      );
    }
    if (sideObj.properties && typeof sideObj.properties === "object") {
      const props = /** @type {Record<string, unknown>} */ (sideObj.properties);
      if (props.mapboxStyle !== undefined) {
        props.mapboxStyle = visitMapboxStyleUrls(
          props.mapboxStyle,
          `${fieldPrefix}.properties.mapboxStyle`,
          transform,
        );
      }
    }
    if (sideObj.source && typeof sideObj.source === "object") {
      visitSourceUrls(sideObj.source, `${fieldPrefix}.source`, transform);
    }
    if (Array.isArray(sideObj.sources)) {
      sideObj.sources.forEach((s, sIdx) => {
        visitSourceUrls(s, `${fieldPrefix}.sources[${sIdx}]`, transform);
      });
    }
  }
  return side;
}

/**
 * Visit and optionally rewrite HTTP(S) URLs inside `compare` or `compareLayers`
 * (object with `first`/`second`/`left`/`right`/`before`/`after` or 2-element array).
 *
 * @param {unknown} compareInput
 * @param {string} fieldPrefix
 * @param {(url: string, field: string) => string} transform
 * @returns {unknown}
 */
function visitCompareInputUrls(compareInput, fieldPrefix, transform) {
  if (!compareInput || typeof compareInput !== "object") {
    return compareInput;
  }
  if (Array.isArray(compareInput)) {
    return compareInput.map((side, idx) =>
      visitCompareSideUrls(side, `${fieldPrefix}[${idx}]`, transform),
    );
  }
  const compareObj = /** @type {Record<string, unknown>} */ (compareInput);
  for (const sideKey of COMPARE_SIDE_KEYS) {
    if (compareObj[sideKey] !== undefined) {
      compareObj[sideKey] = visitCompareSideUrls(
        compareObj[sideKey],
        `${fieldPrefix}.${sideKey}`,
        transform,
      );
    }
  }
  return compareObj;
}

/**
 * Visit and optionally rewrite all geospatial URL fields on a map container object
 * (top-level payload, `mapConfig`, or an A2UI `EOxMap` component).
 *
 * @param {Record<string, unknown>} container
 * @param {string} prefix
 * @param {(url: string, field: string) => string} transform
 */
function visitMapContainerUrls(container, prefix, transform) {
  const qualify = (/** @type {string} */ field) =>
    prefix ? `${prefix}.${field}` : field;

  visitLayerUrls(container.layers, qualify("layers"), transform);
  if (container.config && typeof container.config === "object") {
    visitLayerUrls(
      /** @type {Record<string, unknown>} */ (container.config).layers,
      qualify("config.layers"),
      transform,
    );
  }
  if (container.mapConfig && typeof container.mapConfig === "object") {
    visitMapContainerUrls(
      /** @type {Record<string, unknown>} */ (container.mapConfig),
      qualify("mapConfig"),
      transform,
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
      transform,
    );
  }
  if (container.compareLayers !== undefined) {
    container.compareLayers = visitCompareInputUrls(
      container.compareLayers,
      qualify("compareLayers"),
      transform,
    );
  }
  for (const sideKey of TOP_LEVEL_COMPARE_SIDE_KEYS) {
    if (container[sideKey] !== undefined) {
      container[sideKey] = visitCompareSideUrls(
        container[sideKey],
        qualify(sideKey),
        transform,
      );
    }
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
  visitMapContainerUrls(payload, "", validateOrRewriteUrl);

  if (Array.isArray(payload.components)) {
    payload.components.forEach((comp, idx) => {
      if (!comp || typeof comp !== "object") return;
      const c = /** @type {Record<string, unknown>} */ (comp);
      if (c.component === "EOxMap" || c.type === "EOxMap") {
        const compLabel = typeof c.id === "string" && c.id ? c.id : String(idx);
        visitMapContainerUrls(
          c,
          `components[${compLabel}]`,
          validateOrRewriteUrl,
        );
      }
    });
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
            if (c.component === "EOxMap") {
              if (c.projection === "globe") {
                errors.push(
                  `A2UI EOxMap '${c.id}' uses 'globe' projection which is not supported in strict CSP; use 'EPSG:3857' or 'EPSG:4326'.`,
                );
              }
              visitMapContainerUrls(
                /** @type {Record<string, unknown>} */ (c),
                `components[${c.id}]`,
                validateOrRewriteUrl,
              );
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
