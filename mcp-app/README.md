# @eox/elements-mcp-app

MCP Apps (`io.modelcontextprotocol/ui`) adapter and `<eox-mcp-app>` custom element for **EOxElements**.

Allows EOxElements (`<eox-map>`, `<eox-map-compare>`, `<eox-layercontrol>`, `<eox-chart>`, `<eox-stacinfo>`, `<eox-drawtools>`, and A2UI surfaces via `@eox/elements-a2ui`) to run inside any strict-CSP MCP Apps-compatible host (Claude, ChatGPT, VS Code, Goose, etc.) using the official `@modelcontextprotocol/ext-apps` SDK.

## How It Complements `@eox/elements-a2ui`

- **`@eox/elements-a2ui`** handles declarative **UI composition** — rendering A2UI v0.9 JSON streams (`createSurface`, `updateComponents`, `updateDataModel`) into EOxElements via `<eox-a2ui-wrapper>`.
- **`@eox/elements-mcp-app`** handles the **MCP Apps transport & host bridge** — performing the `ui/initialize` handshake over `PostMessageTransport`, forwarding host theme/resize updates, receiving `toolresult` (`structuredContent`) payloads, and sending user interactions (`sendMessage`, `callServerTool`) back to the host.

`<eox-mcp-app>` automatically bridges both worlds:

1. If `structuredContent` contains an A2UI `stream`, `messages`, `components`, or A2UI array, it delegates rendering to `<eox-a2ui-wrapper>`.
2. If `structuredContent` contains direct geospatial, split-screen map comparison, chart, or STAC payloads (`layers`, `compare`, `center`, `zoom`, `tile_url`, `bbox`, `geojson`; `vega_lite_spec` / `spec`; or `stac` / direct STAC JSON records), it configures a slotted or auto-instantiated `<eox-map>` / `<eox-map-compare>` (with optional `<eox-layercontrol>`), `<eox-chart>`, or `<eox-stacinfo>`.

---

## Installation

```bash
npm install @eox/elements-mcp-app @modelcontextprotocol/ext-apps lit
```

Install the EOxElements you intend to render in your view (for example `@eox/map`, `@eox/layercontrol`, `@eox/chart`, `@eox/stacinfo`, or `@eox/elements-a2ui`).

---

## Critical Font & Strict-CSP Setup Rule

Every EOxElement calls `addCommonStylesheet()` from `@eox/elements-utils` at **module top-level** with a **first-caller-wins** `<style id="eox-elements">` guard. Calling `addCommonStylesheet({ externalFonts: false })` _after_ static ES `import` statements of elements is a **no-op** because static imports execute before module body code.

1. **Always place `<meta name="eox-external-fonts" content="false" />` in HTML `<head>`** (or set `globalThis.__EOX_DISABLE_EXTERNAL_FONTS__ = true` in a preload script _before_ importing any `@eox/*` element) so `addCommonStylesheet()` skips `@import url("https://eox.at/fonts/inter/inter.css")` and relies on the MCP host's theme fonts / system fallback.
2. **Material Symbols Subset icon font** is inlined directly as `data:font/woff2;base64,...` in `@eox/elements-utils`, which works out of the box with `data:` in `buildEoxCspMeta()`. For hosts enforcing `font-src 'none'`, also include `<meta name="eox-icon-font" content="false" />` in `<head>` (or set `globalThis.__EOX_DISABLE_ICON_FONT__ = true` before imports).
3. **Bundling `@eox/ui` Shadow DOM styles with Vite:** `@eox/ui/dist/style.css` (inlined into branded element Shadow DOMs) includes top-level `@import` statements for `https://eox.at/fonts/...`. Include `eoxMcpAppVitePlugin()` from `@eox/elements-mcp-app` in your `vite.config.js` to strip those external `@import` lines at bundle time without needing `https://eox.at` in `_meta.ui.csp.resourceDomains`.

---

## Usage

### 1. Declarative `<eox-mcp-app>` Custom Element (Zero-Config Auto-Stage)

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <!-- Must be present in <head> before importing any EOxElement -->
    <meta name="eox-external-fonts" content="false" />
    <style>
      html,
      body {
        margin: 0;
        padding: 0;
        width: 100%;
      }
    </style>
  </head>
  <body>
    <eox-mcp-app forward-drawend show-layercontrol show-stacinfo></eox-mcp-app>

    <script type="module">
      import "@eox/elements-mcp-app";
      import "@eox/map";
      import "@eox/layercontrol";
      import "@eox/chart";
      import "@eox/stacinfo";
      import "@eox/elements-a2ui";
    </script>
  </body>
</html>
```

When the MCP host delivers `ui/notifications/tool-result` with `structuredContent`:

- **Geospatial payload**:
  ```json
  {
    "tile_url": "https://titiler.example.com/cog/tiles/{z}/{x}/{y}.png?url=...",
    "bbox": [15.8, 47.9, 16.6, 48.4],
    "layerControl": true
  }
  ```
- **Split-screen A/B map comparison payload** (renders `<eox-map-compare>` with view-synchronized `<eox-map slot="first">` and `<eox-map slot="second">`, A/B corner pill labels, and dual-section `<eox-layercontrol>`; also accepts `compare: { left, right }` or top-level `leftLayers` / `rightLayers`):
  ```json
  {
    "bbox": [15.8, 47.9, 16.6, 48.4],
    "layerControl": true,
    "compare": {
      "value": 50,
      "enabled": "true",
      "first": {
        "title": "Before Flood (Sentinel-2)",
        "tile_url": "https://titiler.example.com/cog/tiles/{z}/{x}/{y}.png?url=https://.../before.tif"
      },
      "second": {
        "title": "After Flood (Sentinel-2)",
        "tile_url": "https://titiler.example.com/cog/tiles/{z}/{x}/{y}.png?url=https://.../after.tif"
      }
    }
  }
  ```
- **Chart payload** (evaluated via `vega-interpreter` AST mode — no `unsafe-eval`):
  ```json
  {
    "vega_lite_spec": {
      "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
      "mark": "bar",
      "data": { "values": [{ "a": "A", "b": 28 }] },
      "encoding": { "x": { "field": "a" }, "y": { "field": "b" } }
    }
  }
  ```
- **Direct STAC payload** (rendered via `<eox-stacinfo>` `.data` without client-side `fetch()`, `allowHtml: false` by default):
  ```json
  {
    "stac": {
      "stac_version": "1.0.0",
      "type": "Collection",
      "id": "sentinel-2-l2a",
      "title": "Sentinel-2 Level-2A",
      "description": "Global surface reflectance collection."
    }
  }
  ```
- **A2UI payload** (including `EOxMapWorkspace` + `EOxMapCompare`, with automatic `slot="first"` / `slot="second"`, top-level `center` / `zoom` / `projection` forwarding, and Shadow-DOM-safe view `sync`):
  ```json
  {
    "center": [16.37, 48.21],
    "zoom": 10,
    "components": [
      {
        "id": "root",
        "component": "EOxMapWorkspace",
        "children": ["compare", "layers_a"]
      },
      {
        "id": "compare",
        "component": "EOxMapCompare",
        "slot": "map",
        "value": 50,
        "children": ["map_a", "map_b"]
      },
      {
        "id": "map_a",
        "component": "EOxMap",
        "layers": [
          {
            "type": "Tile",
            "properties": { "id": "s2-2024", "title": "Sentinel-2 2024" },
            "source": {
              "type": "XYZ",
              "url": "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg"
            }
          }
        ]
      },
      {
        "id": "map_b",
        "component": "EOxMap",
        "layers": [
          {
            "type": "Tile",
            "properties": { "id": "terrain", "title": "EOX Terrain Light" },
            "source": {
              "type": "XYZ",
              "url": "https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/{z}/{y}/{x}.jpg"
            }
          }
        ]
      },
      {
        "id": "layers_a",
        "component": "EOxLayercontrol",
        "slot": "sidebar",
        "for": "#map_a"
      }
    ]
  }
  ```

### 2. Slotted Composition with Custom Elements

Provide your own slotted `<eox-map>`, `<eox-layercontrol>`, `<eox-chart>`, `<eox-stacinfo>`, or `<eox-a2ui-wrapper>` children and `<eox-mcp-app>` will configure them in place:

```html
<eox-mcp-app forward-drawend draw-tool="search_stac_items">
  <eox-map style="height: 460px; display: block;">
    <eox-drawtools
      slot="top-right"
      type="Polygon"
      format="geojson"
    ></eox-drawtools>
  </eox-map>
  <eox-layercontrol></eox-layercontrol>
  <eox-stacinfo></eox-stacinfo>
</eox-mcp-app>
```

### 3. Interactive Event Forwarding

Child elements (slotted or auto-instantiated) can send interactions back to the MCP host:

- **`a2ui-action`** (from `<eox-a2ui-wrapper>`): forwarded via `callServerTool(...)` when `detail.toolName` / `detail.tool` is present, or `sendMessage(...)` otherwise. Disable with `forward-a2ui-actions="false"`.
- **`eox-mcp-message`**: dispatches `sendMessage(event.detail)` (accepts a string, content array, or `{ role, content }`).
- **`eox-mcp-tool-call`**: dispatches `callServerTool(event.detail.name, event.detail.arguments)` and emits `eox-mcp-tool-result` with the response (and updates the view if `detail.updateView` is true).
- **`drawend` / `drawupdate`** (opt-in via `forward-drawend` attribute): sends the drawn GeoJSON + computed `bbox` back via `callServerTool(drawTool, ...)` if `draw-tool` is set, or `sendMessage(...)` otherwise.

### 4. Functional Bridge API

For imperative apps or custom UIs (inspired by `@developmentseed/mcp-view`):

```javascript
import {
  connectMcpApp,
  onToolResult,
  sendMessage,
  callServerTool,
} from "@eox/elements-mcp-app";

const unsubscribe = onToolResult((structuredContent, rawParams) => {
  if (structuredContent?.layers) {
    document.querySelector("eox-map").layers = structuredContent.layers;
  }
});

await connectMcpApp({
  name: "eo-explorer",
  version: "1.0.0",
  autoResize: true, // ResizeObserver height reporting (default: true)
});

// Later, on user interaction:
await sendMessage("User selected Sentinel-2 scene S2A_MSIL2A...");
const stacResult = await callServerTool("search_stac", {
  bbox: [15.8, 47.9, 16.6, 48.4],
});
```

### 5. Standalone Vite `ui://` Single-File Bundle

Build a self-contained HTML bundle for MCP servers (`mimeType: "text/html;profile=mcp-app"`) using Vite + `vite-plugin-singlefile` + `eoxMcpAppVitePlugin()`:

```javascript
// vite.config.js
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { eoxMcpAppVitePlugin } from "@eox/elements-mcp-app";

export default defineConfig({
  plugins: [eoxMcpAppVitePlugin(), viteSingleFile()],
  build: {
    target: "esnext",
    assetsInlineLimit: 100000000,
  },
});
```

### 6. Server-Side CSP Metadata (`buildEoxCspMeta`)

MCP servers serving `ui://` resources must declare allowed origins in `_meta.ui.csp`. Use `buildEoxCspMeta(extraOrigins?)` on your server:

```javascript
import { McpServer } from "@modelcontextprotocol/server";
import { registerAppResource } from "@modelcontextprotocol/ext-apps/server";
import {
  buildEoxCspMeta,
  MCP_APP_RESOURCE_MIME_TYPE,
} from "@eox/elements-mcp-app";

const server = new McpServer({ name: "eo-server", version: "1.0.0" });

registerAppResource(
  server,
  "EO Map View",
  "ui://eo/map.html",
  { description: "Interactive EOxMap view" },
  async () => ({
    contents: [
      {
        uri: "ui://eo/map.html",
        mimeType: MCP_APP_RESOURCE_MIME_TYPE,
        text: bundledHtml,
        _meta: buildEoxCspMeta([
          "https://earth-search.aws.element84.com",
          "https://titiler.xyz",
        ]),
      },
    ],
  }),
);
```

`buildEoxCspMeta` includes `https://tiles.maps.eox.at`, `https://s2maps-tiles.eu`, `blob:`, and `data:` in `resourceDomains` (and the EOX basemap origins in `connectDomains`), merged with your STAC / TiTiler origins. You can also pass an options object (`{ connectDomains, resourceDomains, frameDomains, baseUriDomains, prefersBorder, domain }`).

---

## Strict-CSP Support Matrix: Supported vs. Limitations / Future Work

MCP Apps hosts render `ui://` HTML inside a sandboxed `<iframe>` with a strict Content Security Policy (no `'unsafe-eval'`, and network/resource access restricted strictly to `_meta.ui.csp`).

### Supported Now in Strict-CSP MCP UI

| Package / Feature                        | Strict-CSP Status | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`@eox/map` (2D OpenLayers + Compare)** | **Supported**     | Built-in `EPSG:3857` and `EPSG:4326`, `<eox-map-compare>` split-screen A/B slider with view `sync`, zero `eval` / `new Function` (`deepClone` + JSON animation state parser). Base `@eox/map` does **not** bundle the 3D globe plugin.                                                                                                                                                                                                             |
| **`@eox/layercontrol`**                  | **Supported**     | Full layer visibility, ordering, opacity, and group controls bound to `<eox-map>`.                                                                                                                                                                                                                                                                                                                                                                 |
| **`@eox/drawtools`**                     | **Supported**     | 2D vector AOI drawing/editing; pairs with `<eox-mcp-app forward-drawend>` to send GeoJSON + `bbox` back to the host.                                                                                                                                                                                                                                                                                                                               |
| **`@eox/chart`**                         | **Supported**     | Uses `vega-embed` with `ast: true` (`vega-interpreter`) by default — evaluates Vega expressions without `new Function()`.                                                                                                                                                                                                                                                                                                                          |
| **`@eox/stacinfo`**                      | **Supported**     | Pass STAC JSON directly via `.data` (object or JSON string) or object `.for` without client-side `fetch()`; `allowHtml` defaults to `false` and escapes `assets` / `links` / `providers` metadata.                                                                                                                                                                                                                                                 |
| **`@eox/elements-a2ui`**                 | **Supported**     | In-memory A2UI v0.9 catalog + `<eox-a2ui-wrapper>` (no external catalog fetch). Note: `@a2ui/web_core`'s nested Zod performs a one-time `try { new Function(""); } catch {}` feature-detection probe and automatically falls back to `jitless` mode. Direct `EOxStacinfo.data` in A2UI streams will be picked up on the next `a2ui` catalog regeneration (use `<eox-mcp-app>` direct `stac` payloads or slotted `<eox-stacinfo>` in the meantime). |
| **`@eox/elements-utils` Fonts & Icons**  | **Supported**     | Material Symbols Subset icon font is inlined as `data:font/woff2;base64,...` (works with `data:` in `resourceDomains`; opt out via `<meta name="eox-icon-font" content="false" />` for `font-src 'none'`). External Inter font (`https://eox.at/fonts/inter/inter.css`) is opted out via `<meta name="eox-external-fonts" content="false" />` in `<head>` + `eoxMcpAppVitePlugin()` for `@eox/ui` Shadow DOM `@import`s.                           |

### Not Yet Supported / Future Work

- **`eox-map` `projection="globe"` (`@eox/map/src/plugins/globe` / `@openglobus/og`)**: Not yet CSP-isolated. Currently relies on hardcoded `cdn.jsdelivr.net` (`resourcesSrc`, `OG_FONTS_SRC`), `eox-a.github.io` star skybox textures, `blob:`/`data:` Web Workers, WebGL context permissions, and GeoTIFF expression checks. If `projection="globe"` is passed without importing the globe plugin, `<eox-map>` safely remains in 2D `EPSG:3857` and logs an error.
- **`@eox/jsonform` & `@eox/storytelling`**: `@eox/jsonform` loads Ace Editor assets from an external CDN, and `@eox/storytelling` loads GLightbox CSS from an external CDN. Self-bundling or CSP opt-outs are tracked as future work.
- **Dynamic unregistered EPSG codes via `registerProjectionFromCode`**: Fetches proj4 definitions from `https://spatialreference.org` at runtime. In strict-CSP MCP Apps, pre-register custom projections at build time using `registerProjection(code, proj4def)` (or explicitly add `"https://spatialreference.org"` to `buildEoxCspMeta` `connectDomains`).
- **Security note on `@eox/stacinfo` links**: `formatHref` escapes HTML special characters (preventing attribute/markup injection), though it does not yet reject non-HTTP URL schemes (such as `javascript:` or `data:`) in untrusted `links` / `assets` / `providers` `href` fields.

---

## Local Development & Inspection

Run the built-in strict-CSP MCP Apps sandbox inspector from the repository root:

```bash
npm run styles
npm run preview -w mcp-app
```

Open `http://localhost:5173` to test:

1. **2D Map + LayerControl + GeoJSON AOI** (`@eox/map` + `@eox/layercontrol`)
2. **Vega-Lite Chart** (`@eox/chart` in `vega-interpreter` AST mode)
3. **Direct STAC Record** (`@eox/stacinfo` with `allowHtml=false` and zero `fetch()`)
4. **A2UI Multi-Element Surface** (`@eox/elements-a2ui` + interactive `a2ui-action` -> `ui/message`)
5. **`@eox/elements-mcp-server` `ui://eox-elements/preview`**

The preview host uses the official `@modelcontextprotocol/ext-apps/app-bridge` `AppBridge` and serves the view iframe with an enforced HTTP `Content-Security-Policy` header derived from `buildEoxCspMeta()` (no `'unsafe-eval'`).
