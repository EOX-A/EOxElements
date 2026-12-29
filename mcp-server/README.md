# EOxElements MCP Server

This server provides a set of tools for a coding agent to get information about the EOxElements custom elements. It uses the [@modelcontextprotocol/sdk](https://github.com/modelcontextprotocol/typescript-sdk) to expose the tools.

## Getting Started

### Hosted Endpoint

To use the MCP server without installing anything locally, you can point your coding agent to our hosted endpoint:

`https://elements.mcp.eox.at`

### For Users

Alternatively, you can run the server locally.

Install the package globally from npm:

```bash
npm install -g @eox/elements-mcp-server
```

Then, run the server:

```bash
eox-elements-mcp-server
```

The server will fetch the latest `custom-elements.json` from the EOxElements GitHub repository and start on `http://localhost:3000`.

### For Developers & Sysadmins (Building from Source)

Because `.npmrc` sets `ignore-scripts=true`, `postinstall` / `prepack` scripts are skipped during `npm ci`. Run the following commands from the repository root before starting the server:

```bash
npm ci
npm run styles
npm run build -w @eox/elements-mcp-app
npm run build -w @eox/elements-mcp-server
```

Optionally generate the local `custom-elements.json` manifest if you want to serve local element metadata:

```bash
npm run generate-manifest
```

Then run the server (pointing to the generated `custom-elements.json` and/or `story-snippets.json` if desired):

```bash
node mcp-server/index.js --manifest ./custom-elements.json --snippets ./story-snippets.json
```

The server will start on `http://localhost:3000` by default (override via `--port <port>` or the `PORT` environment variable) and can be consumed by pointing a coding agent to it (or `http://localhost:3000/` with a slash at the end if a path is required).

## MCP Apps Resources & Tools

The server exposes a single MCP Apps (`text/html;profile=mcp-app`) resource (`ui://eox-elements/app.html`) while preserving standard text responses for all MCP tools:

- **`render_eox_ui` (`ui://eox-elements/app.html`)**: Bundles `<eox-mcp-app>`, `<eox-map>` (including `@eox/map/src/plugins/advancedLayersAndSources` for `WebGLTile`, `GeoZarr`, `GeoTIFF`, `STAC`, `FlatGeoBuf`, `MapboxStyle`, and `WMTSCapabilities`), `<eox-map-compare>` (split-screen before/after map comparison via `compare`, `leftLayers`/`rightLayers`, or A2UI `EOxMapCompare`), `<eox-layercontrol>`, `<eox-chart>`, `<eox-stacinfo>`, `<eox-drawtools>`, `<eox-map-workspace>`, and `<eox-a2ui-wrapper>` into a self-contained strict-CSP single-file view (`mcp-server/dist/index.html`). Allows MCP Apps hosts (Claude, ChatGPT, Gemini Enterprise, VS Code, Goose) to render **any** public `https://` GeoZarr, Cloud-Optimized GeoTIFF (COG), STAC, FlatGeoBuf, WMS/WMTS, XYZ, MapboxStyle, or GeoJSON endpoint inline alongside configurable layer controls, Vega-Lite charts, STAC metadata, and A2UI workspaces. Uses a two-tier hybrid architecture:
  1. **Direct zero-hop fetches** for verified CORS-enabled pre-allowlisted origins (`https://tiles.maps.eox.at`, `https://s2maps-tiles.eu`, `https://s3.explorer.eopf.copernicus.eu`, plus any custom `--csp-origins` / `EOX_MCP_CSP_ORIGINS`).
  2. **SSRF-safe, path-preserving read-only `/proxy/https/<host>/<path>` streaming + automatic server & runtime sub-URL rewriting** for all other public `https://` geospatial endpoints (supporting HTTP `Range` / `206 Partial Content` byte reads for GeoTIFF and GeoZarr chunks, `307` bucket redirects, and strict-CSP main-thread GeoTIFF decoding fallback when `worker-src 'none'` is enforced). The server's public origin is derived automatically from incoming HTTP headers (`x-forwarded-proto` + `x-forwarded-host` / `host`, e.g. `https://elements.mcp.eox.at` in production or `http://localhost:3000` locally) or configured explicitly via `--public-url <url>` / `EOX_MCP_PUBLIC_URL` (with optional `EOX_MCP_PROXY_MAX_BYTES` and `EOX_MCP_PROXY_TIMEOUT_MS` limits).

For building custom EOxElements MCP App views (including modular subpath imports `@eox/elements-mcp-app/map`, `/chart`, `/stacinfo`, `/a2ui`), see `@eox/elements-mcp-app`.
