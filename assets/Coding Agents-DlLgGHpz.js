import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-DJ2I3_zh.js";import{i as n,r}from"./mdx-react-DfsoBKbx.js";function i(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(t.h1,{id:`coding-agents`,children:`Coding Agents`}),`
`,(0,o.jsx)(t.p,{children:`EOxElements provides several resources to help AI coding agents understand and work with the library.`}),`
`,(0,o.jsx)(t.h2,{id:`llmstxt`,children:`LLMs.txt`}),`
`,(0,o.jsx)(t.p,{children:`We provide structured documentation files specifically designed for Large Language Models (LLMs). These files contain comprehensive information about the library, making it easy for AI tools to understand and assist with EOxElements development.`}),`
`,(0,o.jsx)(t.p,{children:`Available routes:`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.a,{href:`./llms.txt`,children:(0,o.jsx)(t.code,{children:`/llms.txt`})}),` - Contains a structured overview of all documentation pages and their links.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.a,{href:`./llms-full.txt`,children:(0,o.jsx)(t.code,{children:`/llms-full.txt`})}),` - Provides comprehensive documentation including getting started guides, API references, and usage examples (snippets).`]}),`
`]}),`
`,(0,o.jsx)(t.h2,{id:`mcp-server`,children:`MCP Server`}),`
`,(0,o.jsxs)(t.p,{children:[`The EOxElements MCP Server provides a set of tools for a coding agent to get information about the EOxElements custom elements. It uses the `,(0,o.jsx)(t.a,{href:`https://github.com/modelcontextprotocol/typescript-sdk`,rel:`nofollow`,children:`@modelcontextprotocol/sdk`}),` to expose the tools.`]}),`
`,(0,o.jsx)(t.h3,{id:`hosted`,children:`Hosted`}),`
`,(0,o.jsx)(t.p,{children:`To use the MCP server without installing anything locally, you can point your coding agent to our hosted endpoint:`}),`
`,(0,o.jsx)(t.p,{children:(0,o.jsx)(t.code,{children:`https://elements.mcp.eox.at`})}),`
`,(0,o.jsx)(t.h3,{id:`install`,children:`Install`}),`
`,(0,o.jsx)(t.h4,{id:`npx`,children:`NPX`}),`
`,(0,o.jsx)(t.p,{children:`You can use npx to run the mcp-server:`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-bash`,children:`npx @eox/elements-mcp-server
`})}),`
`,(0,o.jsx)(t.h4,{id:`global-install`,children:`Global Install`}),`
`,(0,o.jsx)(t.p,{children:`Install the package globally from npm:`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-bash`,children:`npm install -g @eox/elements-mcp-server
`})}),`
`,(0,o.jsx)(t.p,{children:`Then, run the server:`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-bash`,children:`eox-elements-mcp-server
`})}),`
`,(0,o.jsx)(t.h3,{id:`getting-started`,children:`Getting Started`}),`
`,(0,o.jsxs)(t.p,{children:[`Every agentic AI software is different, but usually some config file needs to be set up to define the available MCP servers.
The `,(0,o.jsx)(t.code,{children:`@eox/elements-mcp-server`}),` will start on `,(0,o.jsx)(t.code,{children:`http://localhost:3000`}),` (hosted: `,(0,o.jsx)(t.code,{children:`https://elements.mcp.eox.at`}),`) and a compatible coding agent will be able to discover and use the tools from that endpoint.`]}),`
`,(0,o.jsx)(t.h3,{id:`available-tools`,children:`Available Tools`}),`
`,(0,o.jsx)(t.p,{children:`The following tools are available:`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`list_elements`}),`: List all available EOxElements custom elements.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`get_element_details`}),`: Get the full details for a specific EOxElements custom element.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`get_element_stories`}),`: Get the stories (examples/snippets) for a specific EOxElements custom element (includes `,(0,o.jsx)(t.code,{children:`_meta.ui.resourceUri`}),` pointing to `,(0,o.jsx)(t.code,{children:`ui://eox-elements/preview`}),` for MCP Apps hosts).`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`get_element_attributes`}),`: Get the attributes for a specific EOxElements custom element.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`get_element_properties`}),`: Get the properties for a specific EOxElements custom element.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`get_element_events`}),`: Get the events for a specific EOxElements custom element.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`get_element_methods`}),`: Get the methods for a specific EOxElements custom element.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`get_element_slots`}),`: Get the slots for a specific EOxElements custom element.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`get_element_css_properties`}),`: Get the CSS custom properties for a specific EOxElements custom element.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`get_element_css_parts`}),`: Get the CSS shadow parts for a specific EOxElements custom element.`]}),`
`]}),`
`,(0,o.jsx)(t.h2,{id:`a2ui-integration`,children:`A2UI Integration`}),`
`,(0,o.jsxs)(t.p,{children:[`EOxElements is compatible with `,(0,o.jsxs)(t.a,{href:`https://a2ui.org/`,rel:`nofollow`,children:[(0,o.jsx)(t.strong,{children:`A2UI`}),` (Agent-to-User Interface)`]}),` via our `,(0,o.jsx)(t.code,{children:`@eox/elements-a2ui`}),` package. This allows AI coding agents and backend streams to dynamically generate and control complex layouts of maps, charts, forms, and tools using standard JSON streams.`]}),`
`,(0,o.jsx)(t.h3,{id:`custom-catalog`,children:`Custom Catalog`}),`
`,(0,o.jsx)(t.p,{children:`We publish two auto-generated catalogs containing Zod schemas for all EOxElements:`}),`
`,(0,o.jsxs)(t.ol,{children:[`
`,(0,o.jsxs)(t.li,{children:[`
`,(0,o.jsxs)(t.p,{children:[(0,o.jsx)(t.strong,{children:`EOxElements Custom Catalog`}),`
This is our custom catalog containing strictly EOxElements components.`]}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.strong,{children:`Catalog ID/URL`}),`: `,(0,o.jsx)(t.code,{children:`https://eox-a.github.io/EOxElements/a2ui/0_9/eox_catalog.json`})]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(t.li,{children:[`
`,(0,o.jsxs)(t.p,{children:[(0,o.jsx)(t.strong,{children:`Combined Catalog`}),` (Additional Helper)
This is an additional helper catalog that combines standard `,(0,o.jsx)(t.code,{children:`@a2ui/lit`}),`'s `,(0,o.jsx)(t.code,{children:`basicCatalog`}),` with our custom EOxElements catalog. It is useful for applications that need both in one place.`]}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.strong,{children:`Catalog ID/URL`}),`: `,(0,o.jsx)(t.code,{children:`https://eox-a.github.io/EOxElements/a2ui/0_9/combined_catalog.json`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(t.h3,{id:`mounting-with-eox-a2ui-wrapper`,children:[`Mounting with `,(0,o.jsx)(t.code,{children:`<eox-a2ui-wrapper>`})]}),`
`,(0,o.jsx)(t.p,{children:`You can render this entire interactive workspace directly inside your webpage by using our wrapper element:`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-html`,children:`<!-- Load elements and wrappers -->
<script type="module">
  import "@eox/elements-a2ui";
  import "@eox/elements/map";
  import "@eox/elements/drawtools";
  import "@eox/elements/layercontrol";
<\/script>

<!-- Render the stream -->
<eox-a2ui-wrapper id="workspace-renderer"></eox-a2ui-wrapper>

<script>
  const renderer = document.getElementById('workspace-renderer');
  renderer.stream = /* the JSON specification stream above */;
<\/script>
`})}),`
`,(0,o.jsx)(t.h3,{id:`live-rendered-showcase`,children:`Live Rendered Showcase`}),`
`,(0,o.jsxs)(t.p,{children:[`You can view this interactive showcase as a full-screen, standalone demo in the `,(0,o.jsx)(t.strong,{children:`Demo`}),` category `,(0,o.jsx)(t.strong,{children:(0,o.jsx)(t.a,{href:`./?path=/story/demo--a-2-ui-showcase`,children:`here`})}),`.`]}),`
`,(0,o.jsx)(t.h2,{id:`mcp-apps-integration`,children:`MCP Apps Integration`}),`
`,(0,o.jsxs)(t.p,{children:[`In addition to host-rendered A2UI, EOxElements supports the `,(0,o.jsxs)(t.a,{href:`https://github.com/modelcontextprotocol/ext-apps`,rel:`nofollow`,children:[(0,o.jsx)(t.strong,{children:`MCP Apps`}),` (`,(0,o.jsx)(t.code,{children:`io.modelcontextprotocol/ui`}),`)`]}),` standard via `,(0,o.jsx)(t.code,{children:`@eox/elements-mcp-app`}),`. This allows MCP servers to bundle `,(0,o.jsx)(t.code,{children:`<eox-map>`}),`, `,(0,o.jsx)(t.code,{children:`<eox-chart>`}),`, `,(0,o.jsx)(t.code,{children:`<eox-layercontrol>`}),`, `,(0,o.jsx)(t.code,{children:`<eox-stacinfo>`}),`, or `,(0,o.jsx)(t.code,{children:`<eox-a2ui-wrapper>`}),` inside strict-CSP sandboxed `,(0,o.jsx)(t.code,{children:`ui://`}),` iframe views that render across compatible AI hosts (Claude, ChatGPT, VS Code, Goose, etc.).`]}),`
`,(0,o.jsxs)(t.h3,{id:`using-eox-mcp-app-in-a-strict-csp-ui-view-bundle`,children:[`Using `,(0,o.jsx)(t.code,{children:`<eox-mcp-app>`}),` in a Strict-CSP `,(0,o.jsx)(t.code,{children:`ui://`}),` View Bundle`]}),`
`,(0,o.jsxs)(t.blockquote,{children:[`
`,(0,o.jsxs)(t.p,{children:[(0,o.jsx)(t.strong,{children:`Critical Font Opt-Out Rule:`}),` Every EOxElement calls `,(0,o.jsx)(t.code,{children:`addCommonStylesheet()`}),` at module top-level with a first-caller-wins `,(0,o.jsx)(t.code,{children:`<style id="eox-elements">`}),` guard. Always place `,(0,o.jsx)(t.code,{children:`<meta name="eox-external-fonts" content="false" />`}),` in `,(0,o.jsx)(t.code,{children:`<head>`}),` (or set `,(0,o.jsx)(t.code,{children:`globalThis.__EOX_DISABLE_EXTERNAL_FONTS__ = true`}),` `,(0,o.jsx)(t.em,{children:`before`}),` importing any EOxElement), and use `,(0,o.jsx)(t.code,{children:`eoxMcpAppVitePlugin()`}),` when bundling with Vite so external `,(0,o.jsx)(t.code,{children:`https://eox.at/fonts/...`}),` `,(0,o.jsx)(t.code,{children:`@import`}),` rules are omitted under strict CSP. Material Symbols Subset icons are inlined as `,(0,o.jsx)(t.code,{children:`data:font/woff2;base64,...`}),` (opt out via `,(0,o.jsx)(t.code,{children:`<meta name="eox-icon-font" content="false" />`}),` only in `,(0,o.jsx)(t.code,{children:`font-src 'none'`}),` environments).`]}),`
`]}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-html`,children:`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="eox-external-fonts" content="false" />
  </head>
  <body>
    <eox-mcp-app
      show-layercontrol
      show-stacinfo
      forward-a2ui-actions
    ></eox-mcp-app>

    <script type="module">
      import "@eox/elements-mcp-app";
      import "@eox/map";
      import "@eox/layercontrol";
      import "@eox/chart";
      import "@eox/stacinfo";
      import "@eox/elements-a2ui";
    <\/script>
  </body>
</html>
`})}),`
`,(0,o.jsxs)(t.p,{children:[(0,o.jsx)(t.code,{children:`<eox-mcp-app>`}),` connects over the `,(0,o.jsx)(t.code,{children:`@modelcontextprotocol/ext-apps`}),` `,(0,o.jsx)(t.code,{children:`postMessage`}),` bridge, listens for `,(0,o.jsx)(t.code,{children:`ui/notifications/tool-result`}),` (`,(0,o.jsx)(t.code,{children:`structuredContent`}),`), reports container height via `,(0,o.jsx)(t.code,{children:`ui/notifications/size-changed`}),`, and automatically renders:`]}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.strong,{children:`A2UI payloads`}),` (`,(0,o.jsx)(t.code,{children:`stream`}),`, `,(0,o.jsx)(t.code,{children:`messages`}),`, `,(0,o.jsx)(t.code,{children:`components`}),`, or A2UI arrays) via `,(0,o.jsx)(t.code,{children:`<eox-a2ui-wrapper>`}),`.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.strong,{children:`Direct geospatial / chart / STAC payloads`}),` (`,(0,o.jsx)(t.code,{children:`layers`}),`, `,(0,o.jsx)(t.code,{children:`center`}),`, `,(0,o.jsx)(t.code,{children:`zoom`}),`, `,(0,o.jsx)(t.code,{children:`tile_url`}),`, `,(0,o.jsx)(t.code,{children:`bbox`}),`, `,(0,o.jsx)(t.code,{children:`geojson`}),` via `,(0,o.jsx)(t.code,{children:`<eox-map>`}),` + `,(0,o.jsx)(t.code,{children:`<eox-layercontrol>`}),`; `,(0,o.jsx)(t.code,{children:`vega_lite_spec`}),` / `,(0,o.jsx)(t.code,{children:`spec`}),` via `,(0,o.jsx)(t.code,{children:`<eox-chart>`}),`; or `,(0,o.jsx)(t.code,{children:`stac`}),` / direct STAC JSON records via `,(0,o.jsx)(t.code,{children:`<eox-stacinfo>`}),` without client-side `,(0,o.jsx)(t.code,{children:`fetch()`}),`).`]}),`
`]}),`
`,(0,o.jsx)(t.h3,{id:`functional-bridge-vite-plugin--csp-helper`,children:`Functional Bridge, Vite Plugin & CSP Helper`}),`
`,(0,o.jsxs)(t.p,{children:[`For custom view layouts, Vite single-file builds, or server-side `,(0,o.jsx)(t.code,{children:`_meta.ui.csp`}),` configuration:`]}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-js`,children:`import {
  connectMcpApp,
  onToolResult,
  sendMessage,
  callServerTool,
  buildEoxCspMeta,
  eoxMcpAppVitePlugin,
} from "@eox/elements-mcp-app";

onToolResult((structuredContent) => {
  // Bind structuredContent to your custom EOxElements layout
});

// Server-side _meta.ui.csp helper (includes EOX basemaps, blob:, data:, plus your STAC/TiTiler origins)
const meta = buildEoxCspMeta(["https://api.explorer.eopf.copernicus.eu"]);
`})}),`
`,(0,o.jsx)(t.h3,{id:`strict-csp-component-support-summary`,children:`Strict-CSP Component Support Summary`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.strong,{children:`Supported now in strict-CSP MCP UI:`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`@eox/map`}),` (2D OpenLayers, built-in `,(0,o.jsx)(t.code,{children:`EPSG:3857`}),` / `,(0,o.jsx)(t.code,{children:`EPSG:4326`}),`, zero `,(0,o.jsx)(t.code,{children:`eval`}),` / `,(0,o.jsx)(t.code,{children:`new Function`}),`; base bundle excludes the 3D globe plugin), `,(0,o.jsx)(t.code,{children:`@eox/layercontrol`}),`, and `,(0,o.jsx)(t.code,{children:`@eox/drawtools`}),`.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`@eox/chart`}),` (`,(0,o.jsx)(t.code,{children:`vega-embed`}),` `,(0,o.jsx)(t.code,{children:`ast: true`}),` mode using `,(0,o.jsx)(t.code,{children:`vega-interpreter`}),`).`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`@eox/stacinfo`}),` (direct `,(0,o.jsx)(t.code,{children:`data`}),` object / JSON string or object `,(0,o.jsx)(t.code,{children:`for`}),` without `,(0,o.jsx)(t.code,{children:`fetch()`}),`, `,(0,o.jsx)(t.code,{children:`allowHtml=false`}),` default, escaped `,(0,o.jsx)(t.code,{children:`assets`}),` / `,(0,o.jsx)(t.code,{children:`links`}),` / `,(0,o.jsx)(t.code,{children:`providers`}),` metadata).`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`@eox/elements-a2ui`}),` (in-memory A2UI v0.9 catalog + `,(0,o.jsx)(t.code,{children:`<eox-a2ui-wrapper>`}),`).`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`@eox/elements-utils`}),` inlined `,(0,o.jsx)(t.code,{children:`data:`}),` Material Symbols Subset icon font and `,(0,o.jsx)(t.code,{children:`eox-external-fonts`}),` opt-out.`]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.strong,{children:`Current limitations / future work:`}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`eox-map`}),` `,(0,o.jsx)(t.code,{children:`projection="globe"`}),` (`,(0,o.jsx)(t.code,{children:`@eox/map/src/plugins/globe`}),` / `,(0,o.jsx)(t.code,{children:`@openglobus/og`}),`) relies on `,(0,o.jsx)(t.code,{children:`cdn.jsdelivr.net`}),`, `,(0,o.jsx)(t.code,{children:`eox-a.github.io`}),` star textures, `,(0,o.jsx)(t.code,{children:`blob:`}),`/`,(0,o.jsx)(t.code,{children:`data:`}),` workers, and WebGL; without the globe plugin loaded, `,(0,o.jsx)(t.code,{children:`eox-map`}),` safely stays in 2D `,(0,o.jsx)(t.code,{children:`EPSG:3857`}),` and logs an error.`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`@eox/jsonform`}),` (Ace Editor CDN) and `,(0,o.jsx)(t.code,{children:`@eox/storytelling`}),` (GLightbox CSS CDN).`]}),`
`,(0,o.jsxs)(t.li,{children:[`Dynamic unregistered EPSG projections via `,(0,o.jsx)(t.code,{children:`registerProjectionFromCode`}),` (fetches `,(0,o.jsx)(t.code,{children:`spatialreference.org`}),` unless pre-registered via `,(0,o.jsx)(t.code,{children:`registerProjection`}),`).`]}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:`@eox/stacinfo`}),` `,(0,o.jsx)(t.code,{children:`formatHref`}),` escapes HTML characters but does not yet reject `,(0,o.jsx)(t.code,{children:`javascript:`}),` / `,(0,o.jsx)(t.code,{children:`data:`}),` URL schemes in untrusted link metadata.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(t.p,{children:[`See `,(0,o.jsx)(t.a,{href:`https://github.com/EOX-A/EOxElements/blob/main/mcp-app/README.md`,rel:`nofollow`,children:(0,o.jsx)(t.code,{children:`mcp-app/README.md`})}),` for the full support matrix and local sandbox inspection guide. The `,(0,o.jsx)(t.code,{children:`@eox/elements-mcp-server`}),` package also exposes a `,(0,o.jsx)(t.code,{children:`ui://eox-elements/preview`}),` MCP App resource for interactive component story previews.`]})]})}function a(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(i,{...e})}):i(e)}var o;function s(){return(s=e((()=>{o=t(),r()})))()}s();export{a as default};