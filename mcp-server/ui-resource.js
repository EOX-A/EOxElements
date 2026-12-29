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

export const EOX_APP_RESOURCE_URI = "ui://eox-elements/app.html";

/**
 * Default CSP `connectDomains` pre-allowlisted by `@eox/elements-mcp-server`
 * in addition to `@eox/elements-mcp-app` basemap origins (e.g. EOPF Explorer GeoZarr `fetch()`).
 */
export const DEFAULT_EOX_MCP_CONNECT_DOMAINS = Object.freeze([
  "https://s3.explorer.eopf.copernicus.eu",
]);

const DEFAULT_DIST_HTML_PATH = fileURLToPath(
  new URL("./dist/index.html", import.meta.url),
);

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
 * Build `_meta.ui.csp` metadata for the EOxElements interactive MCP App view.
 *
 * @param {string | string[]} [extraOrigins]
 */
export function getEoxAppCspMeta(extraOrigins) {
  const envOrigins = parseCspOrigins(process.env.EOX_MCP_CSP_ORIGINS);
  const cliOrigins = parseCspOrigins(extraOrigins);
  const merged = Array.from(new Set([...envOrigins, ...cliOrigins]));
  return buildEoxCspMeta({
    origins: merged,
    connectDomains: [...DEFAULT_EOX_MCP_CONNECT_DOMAINS],
    prefersBorder: true,
  });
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
        "A2UI v0.9 component definitions (MUST include an entry with id='root'). Supported components: EOxMapWorkspace (children: [mapId, leftSidebarId, rightColId]), EOxMap (slot='map', layers, center, zoom, projection), EOxLayercontrol (exact lowercase 'c', slot='sidebar', for='eox-map', tools, toolsAsList, toolsAutoExpand), EOxChart (spec), Column, Row, Card (MUST use 'child' string ID, NOT 'children' array), Text (text, variant: 'h1'|'h2'|'h3'|'h4'|'h5'|'body'|'caption'), Button (child: '<textId>'). Right-hand workspace panel should use id='right_col'. Top-level layers/center/zoom are automatically forwarded to EOxMap if omitted on the component.",
      ),
    stream: z
      .array(z.record(z.string(), z.unknown()))
      .optional()
      .describe(
        "Full A2UI v0.9 message stream (createSurface, updateComponents, updateDataModel).",
      ),
    layers: z
      .array(z.record(z.string(), z.unknown()))
      .optional()
      .describe(
        "Array of EOxMap layer objects ({ type: 'Tile'|'WebGLTile'|'Vector'|'Group'|'STAC'|'MapboxStyle', properties: { id, title, description, layerControlHide, layerControlOptional, layerControlExclusive, layerControlExpand, layerControlToolsExpand, layerLegend: { title, domain, range } }, source: { type: 'XYZ'|'OSM'|'TileWMS'|'WMTSCapabilities'|'GeoZarr'|'GeoTIFF'|'Vector'|'GeoJSON'|'FlatGeoBuf'|'Cluster', url, bands }, style }). Advanced layers/sources (including WebGLTile + GeoZarr/GeoTIFF, STAC, FlatGeoBuf, MapboxStyle, WMTSCapabilities) are pre-bundled. Pre-allowlisted origins include EOxMaps ('https://tiles.maps.eox.at', 'https://s2maps-tiles.eu') and EOPF Explorer GeoZarr ('https://s3.explorer.eopf.copernicus.eu', e.g. { type: 'WebGLTile', properties: { id: 'zarr', title: 'Surface Reflectance' }, source: { type: 'GeoZarr', url: 'https://s3.explorer.eopf.copernicus.eu/.../measurements/reflectance', bands: ['b04', 'b03', 'b02'] }, style: { color: [...] } }). Canonical pre-allowlisted EOxMaps XYZ URLs (note {z}/{y}/{x} order): 'https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/{z}/{y}/{x}.jpg' (terrain-light_3857), 'https://tiles.maps.eox.at/wmts/1.0.0/terrain_3857/default/g/{z}/{y}/{x}.jpg' (terrain_3857), 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg' (s2cloudless-2024_3857), 'https://tiles.maps.eox.at/wmts/1.0.0/osm_3857/default/g/{z}/{y}/{x}.jpg' (osm_3857), 'https://tiles.maps.eox.at/wmts/1.0.0/overlay_base_3857/default/g/{z}/{y}/{x}.png' (overlay_base_3857).",
      ),
    tile_url: z
      .union([
        z.string(),
        z.record(z.string(), z.unknown()),
        z.array(z.union([z.string(), z.record(z.string(), z.unknown())])),
      ])
      .optional()
      .describe(
        "XYZ tile URL template(s) or { id, title, url } layer object(s). Canonical pre-allowlisted EOxMaps templates: 'https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/{z}/{y}/{x}.jpg', 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg', 'https://tiles.maps.eox.at/wmts/1.0.0/osm_3857/default/g/{z}/{y}/{x}.jpg'.",
      ),
    geojson: z
      .union([z.string(), z.record(z.string(), z.unknown())])
      .optional()
      .describe(
        "Inline GeoJSON FeatureCollection/Feature/Geometry or GeoJSON URL.",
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
    const sanitized = trimmed.replace(/\{[^}]+\}/g, "0");
    return new URL(sanitized).origin;
  } catch {
    return null;
  }
}

/**
 * Collect HTTP(S) URLs from a Mapbox Style URL or style JSON object.
 *
 * @param {unknown} mapboxStyle
 * @param {string} fieldPrefix
 * @param {Array<{ field: string; url: string }>} out
 */
function collectMapboxStyleUrls(mapboxStyle, fieldPrefix, out) {
  if (typeof mapboxStyle === "string") {
    out.push({ field: fieldPrefix, url: mapboxStyle });
    return;
  }
  if (!mapboxStyle || typeof mapboxStyle !== "object") return;
  const styleObj = /** @type {Record<string, unknown>} */ (mapboxStyle);
  if (typeof styleObj.sprite === "string") {
    out.push({ field: `${fieldPrefix}.sprite`, url: styleObj.sprite });
  }
  if (typeof styleObj.glyphs === "string") {
    out.push({ field: `${fieldPrefix}.glyphs`, url: styleObj.glyphs });
  }
  if (styleObj.sources && typeof styleObj.sources === "object") {
    for (const [srcKey, rawSrc] of Object.entries(
      /** @type {Record<string, unknown>} */ (styleObj.sources),
    )) {
      if (!rawSrc || typeof rawSrc !== "object") continue;
      const src = /** @type {Record<string, unknown>} */ (rawSrc);
      if (typeof src.url === "string") {
        out.push({
          field: `${fieldPrefix}.sources.${srcKey}.url`,
          url: src.url,
        });
      }
      if (typeof src.data === "string") {
        out.push({
          field: `${fieldPrefix}.sources.${srcKey}.data`,
          url: src.data,
        });
      }
      if (Array.isArray(src.tiles)) {
        src.tiles.forEach((tileUrl, tIdx) => {
          if (typeof tileUrl === "string") {
            out.push({
              field: `${fieldPrefix}.sources.${srcKey}.tiles[${tIdx}]`,
              url: tileUrl,
            });
          }
        });
      }
    }
  }
}

/**
 * Collect HTTP(S) URLs from an EOxMap source definition recursively.
 *
 * @param {unknown} rawSource
 * @param {string} fieldPrefix
 * @param {Array<{ field: string; url: string }>} out
 */
function collectSourceUrls(rawSource, fieldPrefix, out) {
  if (!rawSource || typeof rawSource !== "object") return;
  const source = /** @type {Record<string, unknown>} */ (rawSource);
  if (typeof source.url === "string") {
    out.push({
      field: `${fieldPrefix}.url`,
      url: source.url,
    });
  } else if (Array.isArray(source.url)) {
    source.url.forEach((u, uIdx) => {
      if (typeof u === "string") {
        out.push({
          field: `${fieldPrefix}.url[${uIdx}]`,
          url: u,
        });
      }
    });
  }
  if (Array.isArray(source.urls)) {
    source.urls.forEach((u, uIdx) => {
      if (typeof u === "string") {
        out.push({
          field: `${fieldPrefix}.urls[${uIdx}]`,
          url: u,
        });
      }
    });
  }
  if (Array.isArray(source.sources)) {
    source.sources.forEach((entry, sIdx) => {
      if (!entry || typeof entry !== "object") return;
      const entryObj = /** @type {Record<string, unknown>} */ (entry);
      if (typeof entryObj.url === "string") {
        out.push({
          field: `${fieldPrefix}.sources[${sIdx}].url`,
          url: entryObj.url,
        });
      }
      if (Array.isArray(entryObj.overviews)) {
        entryObj.overviews.forEach((ov, ovIdx) => {
          if (typeof ov === "string") {
            out.push({
              field: `${fieldPrefix}.sources[${sIdx}].overviews[${ovIdx}]`,
              url: ov,
            });
          }
        });
      }
    });
  }
  if (source.source && typeof source.source === "object") {
    collectSourceUrls(source.source, `${fieldPrefix}.source`, out);
  }
}

/**
 * Collect HTTP(S) URLs from an EOxMap layer definition recursively.
 *
 * @param {unknown} layers
 * @param {string} fieldPrefix
 * @param {Array<{ field: string; url: string }>} out
 */
function collectLayerUrls(layers, fieldPrefix, out) {
  if (!Array.isArray(layers)) return;
  layers.forEach((layer, idx) => {
    if (!layer || typeof layer !== "object") return;
    const l = /** @type {Record<string, unknown>} */ (layer);
    if (typeof l.url === "string") {
      out.push({
        field: `${fieldPrefix}[${idx}].url`,
        url: l.url,
      });
    }
    if (l.mapboxStyle !== undefined) {
      collectMapboxStyleUrls(
        l.mapboxStyle,
        `${fieldPrefix}[${idx}].mapboxStyle`,
        out,
      );
    }
    if (l.properties && typeof l.properties === "object") {
      const props = /** @type {Record<string, unknown>} */ (l.properties);
      if (props.mapboxStyle !== undefined) {
        collectMapboxStyleUrls(
          props.mapboxStyle,
          `${fieldPrefix}[${idx}].properties.mapboxStyle`,
          out,
        );
      }
    }
    if (l.source && typeof l.source === "object") {
      collectSourceUrls(l.source, `${fieldPrefix}[${idx}].source`, out);
    }
    if (Array.isArray(l.sources)) {
      l.sources.forEach((s, sIdx) => {
        collectSourceUrls(s, `${fieldPrefix}[${idx}].sources[${sIdx}]`, out);
      });
    }
    if (Array.isArray(l.layers)) {
      collectLayerUrls(l.layers, `${fieldPrefix}[${idx}].layers`, out);
    }
  });
}

/**
 * Collect HTTP(S) URLs from `tile_url` / `tileUrl` inputs.
 *
 * @param {unknown} tileUrlInput
 * @param {string} fieldName
 * @param {Array<{ field: string; url: string }>} out
 */
function collectTileUrlInput(tileUrlInput, fieldName, out) {
  if (!tileUrlInput) return;
  if (typeof tileUrlInput === "string") {
    out.push({ field: fieldName, url: tileUrlInput });
    return;
  }
  if (Array.isArray(tileUrlInput)) {
    tileUrlInput.forEach((item, idx) => {
      if (typeof item === "string") {
        out.push({ field: `${fieldName}[${idx}]`, url: item });
      } else if (
        item &&
        typeof item === "object" &&
        typeof item.url === "string"
      ) {
        out.push({ field: `${fieldName}[${idx}].url`, url: item.url });
      }
    });
    return;
  }
  if (
    typeof tileUrlInput === "object" &&
    typeof tileUrlInput.url === "string"
  ) {
    out.push({ field: `${fieldName}.url`, url: tileUrlInput.url });
  }
}

/**
 * Validate a `render_eox_ui` payload on the server before returning `structuredContent`.
 * Checks mode detection, 2D-only projection, A2UI component graph integrity, and
 * strict-CSP tile/data origin allowlists.
 *
 * @param {unknown} rawInput
 * @param {ReturnType<typeof getEoxAppCspMeta>} cspMeta
 * @returns {{ valid: true; mode: string; payload: Record<string, unknown> } | { valid: false; errors: string[] }}
 */
export function validateRenderEoxUiPayload(rawInput, cspMeta) {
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

  let payload = rawPayload;
  /** @type {Array<{ field: string; url: string }>} */
  const urlsToCheck = [];
  collectLayerUrls(rawPayload.layers, "layers", urlsToCheck);
  if (rawPayload.config && typeof rawPayload.config === "object") {
    collectLayerUrls(
      /** @type {Record<string, unknown>} */ (rawPayload.config).layers,
      "config.layers",
      urlsToCheck,
    );
  }
  if (rawPayload.mapConfig && typeof rawPayload.mapConfig === "object") {
    collectLayerUrls(
      /** @type {Record<string, unknown>} */ (rawPayload.mapConfig).layers,
      "mapConfig.layers",
      urlsToCheck,
    );
  }
  collectTileUrlInput(rawPayload.tile_url, "tile_url", urlsToCheck);
  collectTileUrlInput(rawPayload.tileUrl, "tileUrl", urlsToCheck);
  if (typeof rawPayload.geojson === "string") {
    urlsToCheck.push({ field: "geojson", url: rawPayload.geojson });
  }

  if (mode === MCP_APP_MODES.A2UI) {
    const stream = normalizeA2uiStream(rawPayload);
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
              collectLayerUrls(
                c.layers,
                `components[${c.id}].layers`,
                urlsToCheck,
              );
              if (c.config && typeof c.config === "object") {
                collectLayerUrls(
                  /** @type {Record<string, unknown>} */ (c.config).layers,
                  `components[${c.id}].config.layers`,
                  urlsToCheck,
                );
              }
              collectTileUrlInput(
                c.tile_url,
                `components[${c.id}].tile_url`,
                urlsToCheck,
              );
              collectTileUrlInput(
                c.tileUrl,
                `components[${c.id}].tileUrl`,
                urlsToCheck,
              );
              if (typeof c.geojson === "string") {
                urlsToCheck.push({
                  field: `components[${c.id}].geojson`,
                  url: c.geojson,
                });
              }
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
    payload = { ...rawPayload, stream };
  }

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

  if (!allowedOrigins.has("*")) {
    const allowedList = Array.from(allowedOrigins).join(", ");
    for (const { field, url } of urlsToCheck) {
      const origin = extractHttpOrigin(url);
      if (origin && !allowedOrigins.has(origin)) {
        errors.push(
          `Blocked by strict CSP: origin '${origin}' in '${field}' is not allowlisted (${allowedList}). Use a canonical EOxMaps URL (e.g. 'https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/{z}/{y}/{x}.jpg') or configure --csp-origins ${origin}.`,
        );
      }
    }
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
 * @param {{ cspOrigins?: string | string[]; htmlPath?: string }} [options]
 */
export function registerEoxUiApp(server, options = {}) {
  const cspMeta = getEoxAppCspMeta(options.cspOrigins);
  let cachedHtml = null;

  const getHtml = () => {
    if (cachedHtml === null) {
      cachedHtml = loadEoxAppHtml(options.htmlPath);
    }
    return cachedHtml;
  };

  server.registerResource(
    "EOxElements Interactive App",
    EOX_APP_RESOURCE_URI,
    {
      mimeType: MCP_APP_RESOURCE_MIME_TYPE,
      description:
        "Interactive EOxElements MCP App view supporting 2D maps (<eox-map>), layer controls (<eox-layercontrol>), Vega-Lite charts (<eox-chart>), STAC metadata (<eox-stacinfo>), and A2UI workspaces.",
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
        "Render an interactive EOxElements UI inline in the chat (2D OpenLayers map, configurable <eox-layercontrol> with legends/groups/tools, Vega-Lite chart, STAC record card, or A2UI EOxMapWorkspace layout) instead of writing a standalone HTML artifact.",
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
      const validation = validateRenderEoxUiPayload(args, cspMeta);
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
