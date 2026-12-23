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
        "A2UI v0.9 component definitions (must have an entry with id='root'). Supported components: EOxMapWorkspace (children: [mapId, leftSidebarId, rightColId]), EOxMap (slot='map', layers, center, zoom), EOxLayercontrol (note lowercase 'c', slot='sidebar', for='eox-map', tools, toolsAsList, toolsAutoExpand), EOxChart (spec), Column, Row, Card (uses 'child' string, not 'children'), Text (text, variant: h1..h5|body|caption), Button. Note: top-level layers/center/zoom are also automatically forwarded to EOxMap if omitted on the component.",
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
        "Array of EOxMap layer objects (Tile/XYZ/OSM/TileWMS/Vector/Group). Supports properties: id, title, description, layerControlHide, layerControlOptional, layerControlExclusive, layerControlExpand, layerControlToolsExpand, layerLegend: { title, domain, range }.",
      ),
    tile_url: z
      .union([
        z.string(),
        z.record(z.string(), z.unknown()),
        z.array(z.union([z.string(), z.record(z.string(), z.unknown())])),
      ])
      .optional()
      .describe(
        "XYZ tile URL template(s) or { id, title, url } layer object(s).",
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
      _meta: {
        ui: { resourceUri: EOX_APP_RESOURCE_URI },
        "ui/resourceUri": EOX_APP_RESOURCE_URI,
      },
    },
    async (args) => {
      const rawPayload = args && typeof args === "object" ? args : {};
      const mode = detectPayloadMode(rawPayload);
      const payload =
        mode === MCP_APP_MODES.A2UI
          ? {
              ...rawPayload,
              stream: normalizeA2uiStream(rawPayload),
            }
          : rawPayload;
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
