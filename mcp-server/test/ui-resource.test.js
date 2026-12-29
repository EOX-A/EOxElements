import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { MCP_APP_RESOURCE_MIME_TYPE } from "@eox/elements-mcp-app";
import {
  EOX_APP_RESOURCE_URI,
  getEoxAppCspMeta,
  registerEoxUiApp,
} from "../ui-resource.js";

const distHtmlPath = fileURLToPath(
  new URL("../dist/index.html", import.meta.url),
);

describe("mcp-server interactive EOxElements MCP App (render_eox_ui)", () => {
  it("registers ui://eox-elements/app.html and render_eox_ui with strict-CSP metadata", async () => {
    const server = new McpServer(
      { name: "eox-elements-test", version: "1.0.0" },
      { capabilities: { tools: { call: {} }, resources: {} } },
    );
    registerEoxUiApp(server, {
      cspOrigins: ["https://earth-search.aws.element84.com"],
    });

    const client = new Client({ name: "test-client", version: "1.0.0" });
    const [clientTransport, serverTransport] =
      InMemoryTransport.createLinkedPair();

    await Promise.all([
      server.connect(serverTransport),
      client.connect(clientTransport),
    ]);

    const { resources } = await client.listResources();
    const uiRes = resources.find((r) => r.uri === EOX_APP_RESOURCE_URI);
    assert.ok(uiRes);
    assert.equal(uiRes.mimeType, MCP_APP_RESOURCE_MIME_TYPE);

    const { tools } = await client.listTools();
    const renderTool = tools.find((t) => t.name === "render_eox_ui");
    assert.ok(renderTool);
    assert.equal(renderTool._meta?.ui?.resourceUri, EOX_APP_RESOURCE_URI);
    assert.deepEqual(renderTool.annotations, {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    });

    const readResult = await client.readResource({ uri: EOX_APP_RESOURCE_URI });
    assert.equal(readResult.contents.length, 1);
    assert.equal(readResult.contents[0].mimeType, MCP_APP_RESOURCE_MIME_TYPE);
    assert.ok(readResult.contents[0].text.includes("<eox-mcp-app"));
    assert.ok(
      readResult.contents[0].text.includes(
        '<meta name="eox-external-fonts" content="false" />',
      ),
    );
    assert.deepEqual(
      readResult.contents[0]._meta,
      getEoxAppCspMeta(["https://earth-search.aws.element84.com"]),
    );

    const mapCall = await client.callTool({
      name: "render_eox_ui",
      arguments: {
        title: "Vienna Basin",
        bbox: [16.05, 48.05, 16.7, 48.38],
        layerControl: { tools: ["legend"], toolsAutoExpand: true },
      },
    });
    assert.equal(mapCall.structuredContent.title, "Vienna Basin");
    assert.deepEqual(mapCall.structuredContent.layerControl, {
      tools: ["legend"],
      toolsAutoExpand: true,
    });

    const a2uiCall = await client.callTool({
      name: "render_eox_ui",
      arguments: {
        components: [
          {
            id: "root",
            component: "EOxMapWorkspace",
            children: ["m", "lc"],
          },
          { id: "m", component: "EOxMap", slot: "map", zoom: 8 },
          { id: "lc", component: "EOxLayercontrol", slot: "sidebar" },
        ],
      },
    });
    assert.equal(a2uiCall.structuredContent.components.length, 3);

    // Canonical EOxMaps tile_url passes strict-CSP validation
    const canonicalTileCall = await client.callTool({
      name: "render_eox_ui",
      arguments: {
        tile_url:
          "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg",
        center: [16.37, 48.21],
        zoom: 7,
      },
    });
    assert.equal(canonicalTileCall.isError, undefined);

    // Empty payload returns isError: true with fix hint
    const emptyCall = await client.callTool({
      name: "render_eox_ui",
      arguments: {},
    });
    assert.equal(emptyCall.isError, true);
    assert.ok(
      emptyCall.content[0].text.includes("Could not determine UI mode"),
    );

    // Non-allowlisted tile origin returns isError: true with CSP hint
    const blockedTileCall = await client.callTool({
      name: "render_eox_ui",
      arguments: {
        tile_url: "https://untrusted.tiles.example.org/{z}/{y}/{x}.png",
      },
    });
    assert.equal(blockedTileCall.isError, true);
    assert.ok(
      blockedTileCall.content[0].text.includes("Blocked by strict CSP"),
    );

    // Dangling A2UI child reference returns isError: true
    const badA2uiCall = await client.callTool({
      name: "render_eox_ui",
      arguments: {
        components: [{ id: "root", component: "Card", child: "missing_child" }],
      },
    });
    assert.equal(badA2uiCall.isError, true);
    assert.ok(badA2uiCall.content[0].text.includes("missing_child"));

    // 3D globe projection returns isError: true
    const globeCall = await client.callTool({
      name: "render_eox_ui",
      arguments: {
        projection: "globe",
        center: [16.37, 48.21],
        zoom: 4,
      },
    });
    assert.equal(globeCall.isError, true);
    assert.ok(globeCall.content[0].text.includes("globe"));

    // Verify mcp-server/index.js keeps ui://eox-elements/app.html as sole ui:// resource
    const indexSrc = fs.readFileSync(
      fileURLToPath(new URL("../index.js", import.meta.url)),
      "utf8",
    );
    assert.ok(!indexSrc.includes("EOX_PREVIEW_RESOURCE_URI"));
    assert.ok(!indexSrc.includes("registerEoxPreviewResource"));

    await Promise.all([client.close(), server.close()]);
  });

  it("produces a self-contained single-file dist/index.html with zero external font imports", () => {
    assert.ok(
      fs.existsSync(distHtmlPath),
      "dist/index.html must exist after npm run build -w mcp-server",
    );
    const html = fs.readFileSync(distHtmlPath, "utf8");
    assert.ok(
      html.includes('<meta name="eox-external-fonts" content="false" />'),
    );
    assert.ok(html.includes("<eox-mcp-app"));
    assert.ok(!html.includes("materialdesignicons.min.css"));
    assert.ok(!html.includes('@import"https://eox.at/fonts/'));
    assert.ok(!html.includes("cdn.jsdelivr.net/npm/beercss"));
    assert.ok(!html.includes("?no-inline"));
  });
});
