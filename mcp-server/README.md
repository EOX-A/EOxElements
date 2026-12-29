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

- **`render_eox_ui` (`ui://eox-elements/app.html`)**: Bundles `<eox-mcp-app>`, `<eox-map>` (including `@eox/map/src/plugins/advancedLayersAndSources` for `WebGLTile`, `GeoZarr`, `GeoTIFF`, `STAC`, `FlatGeoBuf`, `MapboxStyle`, and `WMTSCapabilities`), `<eox-layercontrol>`, `<eox-chart>`, `<eox-stacinfo>`, `<eox-drawtools>`, `<eox-map-workspace>`, and `<eox-a2ui-wrapper>` into a self-contained strict-CSP single-file view (`mcp-server/dist/index.html`). Allows MCP Apps hosts (Claude, ChatGPT, Gemini Enterprise, VS Code, Goose) to render interactive 2D maps, GeoZarr/COG datacubes, configurable layer controls, Vega-Lite charts, STAC metadata, and A2UI workspaces inline. Payloads are validated server-side (A2UI structure, 2D-only projection, and CSP tile/data origin allowlists) before rendering. EOxMaps (`https://tiles.maps.eox.at`, `https://s2maps-tiles.eu`) and EOPF Explorer GeoZarr (`https://s3.explorer.eopf.copernicus.eu`) are allowlisted by default; pass additional allowed tile/API origins via `--csp-origins https://stac.example.com,https://titiler.example.com` or `EOX_MCP_CSP_ORIGINS`.

For building custom EOxElements MCP App views (including modular subpath imports `@eox/elements-mcp-app/map`, `/chart`, `/stacinfo`, `/a2ui`), see `@eox/elements-mcp-app`.
