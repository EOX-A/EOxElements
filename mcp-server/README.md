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

### For Developers

If you are working on the EOxElements project itself, you will want to run the server with a local `custom-elements.json` file.

1.  **Installation:**
    From the root of the `EOxElements` project, install all dependencies:

```bash
npm install
```

2.  **Generate the manifest & build the MCP App UI bundle:**
    Make sure `custom-elements.json` and `mcp-server/dist/index.html` are built:

```bash
npm run styles
npm run generate-manifest
npm run build -w @eox/elements-mcp-server
```

3.  **Run the server:**
    Run the server with the `--manifest` flag, pointing to the generated `custom-elements.json` file:

```bash
node mcp-server/index.js --manifest ./custom-elements.json
```

You can also provide a local path to the story snippets file using the `--snippets` flag:

```bash
node mcp-server/index.js --manifest ./custom-elements.json --snippets ./story-snippets.json
```

The server will start on `http://localhost:3000` by default (override via `--port <port>` or the `PORT` environment variable) and can be consumed by pointing a coding agent to it (or `http://localhost:3000/` with a slash at the end if a path is required).

## MCP Apps Resources & Tools

The server exposes two MCP Apps (`text/html;profile=mcp-app`) integrations while preserving standard text responses for all MCP clients:

1. **`render_eox_ui` (`ui://eox-elements/app.html`)**: Bundles `<eox-mcp-app>`, `<eox-map>`, `<eox-layercontrol>`, `<eox-chart>`, `<eox-stacinfo>`, `<eox-drawtools>`, `<eox-map-workspace>`, and `<eox-a2ui-wrapper>` into a self-contained strict-CSP single-file view (`npm run build -w @eox/elements-mcp-server`). Allows MCP Apps hosts (Claude, ChatGPT, VS Code, Goose) to render interactive 2D maps, configurable layer controls, Vega-Lite charts, STAC metadata, and A2UI workspaces inline. Pass additional allowed tile/API origins via `--csp-origins https://stac.example.com,https://titiler.example.com` or `EOX_MCP_CSP_ORIGINS`.
2. **`get_element_stories` (`ui://eox-elements/preview`)**: Renders interactive component story snippet cards for `<tagName>`.

For building custom EOxElements MCP App views, see `@eox/elements-mcp-app`.
