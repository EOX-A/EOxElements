import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  computeGeoJsonBbox,
  detectPayloadMode,
  EOX_A2UI_CATALOG_URL,
  extractStructuredContent,
  lonLatExtentToMercator,
  MCP_APP_MODES,
  normalizeA2uiComponents,
  normalizeA2uiStream,
  normalizeChartPayload,
  normalizeMapPayload,
  normalizeStacPayload,
} from "../src/index.js";

describe("payload detection and normalization", () => {
  it("detects A2UI, chart, map, and empty payload modes accurately", () => {
    assert.equal(detectPayloadMode(null), MCP_APP_MODES.EMPTY);
    assert.equal(detectPayloadMode({}), MCP_APP_MODES.EMPTY);
    assert.equal(detectPayloadMode({ stream: [] }), MCP_APP_MODES.A2UI);
    assert.equal(detectPayloadMode({ components: [] }), MCP_APP_MODES.A2UI);
    assert.equal(
      detectPayloadMode([{ createSurface: { surfaceId: "s" } }]),
      MCP_APP_MODES.A2UI,
    );
    assert.equal(
      detectPayloadMode({ vega_lite_spec: { mark: "bar" } }),
      MCP_APP_MODES.CHART,
    );
    assert.equal(
      detectPayloadMode({ spec: { mark: "line" } }),
      MCP_APP_MODES.CHART,
    );
    assert.equal(
      detectPayloadMode({
        $schema: "https://vega.github.io/schema/vega-lite/v5.json",
        mark: "point",
      }),
      MCP_APP_MODES.CHART,
    );
    assert.equal(detectPayloadMode({ layers: [] }), MCP_APP_MODES.MAP);
    assert.equal(
      detectPayloadMode({
        tile_url: "https://tiles.example.com/{z}/{x}/{y}.png",
      }),
      MCP_APP_MODES.MAP,
    );
    assert.equal(
      detectPayloadMode({ bbox: [15.8, 47.9, 16.6, 48.4] }),
      MCP_APP_MODES.MAP,
    );
    assert.equal(
      detectPayloadMode({
        stac_version: "1.0.0",
        type: "Collection",
        id: "sentinel-2-l2a",
      }),
      MCP_APP_MODES.STACINFO,
    );
    assert.equal(
      detectPayloadMode({
        stac: {
          stac_version: "1.0.0",
          type: "Feature",
          id: "S2A_MSIL2A",
          bbox: [15.8, 47.9, 16.6, 48.4],
        },
      }),
      MCP_APP_MODES.STACINFO,
    );
    assert.equal(
      detectPayloadMode({
        tile_url: "https://titiler.xyz/cog/tiles/{z}/{x}/{y}.png",
        bbox: [15.8, 47.9, 16.6, 48.4],
        stac: { stac_version: "1.0.0", type: "Feature", id: "S2A_MSIL2A" },
      }),
      MCP_APP_MODES.MAP,
    );
  });

  it("normalizes A2UI components shorthand into a v0.9 stream", () => {
    const stream = normalizeA2uiStream({
      surfaceId: "custom_surface",
      components: [
        { id: "root", component: "EOxMap", zoom: 6, center: [16.37, 48.21] },
      ],
      dataModel: { selected: "Vienna" },
    });

    assert.equal(stream.length, 3);
    assert.deepEqual(stream[0], {
      createSurface: {
        surfaceId: "custom_surface",
        catalogId: EOX_A2UI_CATALOG_URL,
        sendDataModel: true,
      },
    });
    assert.deepEqual(stream[1], {
      updateComponents: {
        surfaceId: "custom_surface",
        components: [
          { id: "root", component: "EOxMap", zoom: 6, center: [16.37, 48.21] },
        ],
      },
    });
    assert.deepEqual(stream[2], {
      updateDataModel: {
        surfaceId: "custom_surface",
        value: { selected: "Vienna" },
      },
    });
  });

  it("sanitizes common LLM A2UI quirks (casing, Card children/slot, Button text, missing root)", () => {
    const normalized = normalizeA2uiComponents([
      {
        id: "workspace",
        component: "EOxMapWorkspace",
        children: ["m", "lc", "chart_card"],
      },
      { id: "m", component: "EOxMap", slot: "map", zoom: 8 },
      { id: "lc", component: "EOxLayerControl", slot: "sidebar" },
      {
        id: "chart_card",
        component: "Card",
        slot: "sidebar-right",
        children: ["hdr", "ch", "btn"],
      },
      { id: "hdr", component: "Text", text: "Biomass", usageHint: "h4" },
      {
        id: "ch",
        component: "EOxChart",
        vega_lite_spec: { mark: "bar", data: { values: [] } },
      },
      {
        id: "btn",
        component: "Button",
        text: "Refresh",
        action: { event: { name: "refresh" } },
      },
    ]);

    const root = normalized.find((c) => c.id === "root");
    assert.ok(root);
    assert.equal(root.component, "EOxMapWorkspace");
    assert.deepEqual(root.children, ["m", "lc", "right_col"]);

    const lc = normalized.find((c) => c.id === "lc");
    assert.equal(lc.component, "EOxLayercontrol");

    const card = normalized.find((c) => c.id === "chart_card");
    assert.equal(card.slot, undefined);
    assert.equal(card.children, undefined);
    assert.equal(card.child, "chart_card_col");

    const rightCol = normalized.find((c) => c.id === "right_col");
    assert.deepEqual(rightCol.children, ["chart_card"]);

    const hdr = normalized.find((c) => c.id === "hdr");
    assert.equal(hdr.usageHint, undefined);
    assert.equal(hdr.variant, "h4");

    const ch = normalized.find((c) => c.id === "ch");
    assert.equal(ch.vega_lite_spec, undefined);
    assert.deepEqual(ch.spec, { mark: "bar", data: { values: [] } });

    const btn = normalized.find((c) => c.id === "btn");
    assert.equal(btn.text, undefined);
    assert.equal(btn.child, "btn_label");
  });

  it("hydrates EOxMap inside A2UI components from top-level layers/center/zoom and auto-composes combined map+chart payloads", () => {
    const hydrated = normalizeA2uiStream({
      basemap: false,
      center: [16.5, 48.15],
      zoom: 8.6,
      components: [
        {
          id: "root",
          component: "EOxMapWorkspace",
          children: ["map", "layers"],
        },
        { id: "map", component: "EOxMap", slot: "map" },
        { id: "layers", component: "EOxLayercontrol", slot: "sidebar" },
      ],
      layers: [
        {
          type: "Tile",
          properties: { id: "terrain-light", title: "Terrain Light" },
          source: {
            type: "XYZ",
            url: "https://tiles.maps.eox.at/{z}/{y}/{x}.jpg",
          },
        },
      ],
    });

    const comps = hydrated[1].updateComponents.components;
    const mapComp = comps.find((c) => c.id === "map");
    assert.equal(mapComp.layers.length, 1);
    assert.equal(mapComp.layers[0].properties.id, "terrain-light");
    assert.deepEqual(mapComp.center, [16.5, 48.15]);
    assert.equal(mapComp.zoom, 8.6);

    const combined = {
      center: [16.37, 48.21],
      zoom: 9,
      layers: [{ type: "Vector", properties: { id: "aoi", title: "AOI" } }],
      vega_lite_spec: { mark: "bar", data: { values: [{ a: "A", b: 1 }] } },
    };
    assert.equal(detectPayloadMode(combined), MCP_APP_MODES.A2UI);
    const autoStream = normalizeA2uiStream(combined);
    const autoComps = autoStream[1].updateComponents.components;
    assert.equal(autoComps[0].component, "EOxMapWorkspace");
    const autoMap = autoComps.find((c) => c.component === "EOxMap");
    assert.equal(autoMap.layers.length, 2);
    assert.equal(autoMap.layers[0].properties.id, "eox-basemap");
    assert.ok(autoComps.some((c) => c.component === "EOxChart"));
  });

  it("normalizes map payloads with tile_url, geojson, and EPSG:4326 bbox", () => {
    const normalized = normalizeMapPayload({
      tile_url: "https://titiler.xyz/cog/tiles/{z}/{x}/{y}.png",
      geojson: {
        type: "Polygon",
        coordinates: [
          [
            [16.0, 48.0],
            [16.5, 48.0],
            [16.5, 48.3],
            [16.0, 48.3],
            [16.0, 48.0],
          ],
        ],
      },
      bbox: [16.0, 48.0, 16.5, 48.3],
      layerControl: true,
    });

    assert.equal(normalized.layers.length, 3);
    assert.equal(normalized.layers[0].properties.id, "eox-basemap");
    assert.equal(normalized.layers[1].source.type, "XYZ");
    assert.equal(
      normalized.layers[1].source.url,
      "https://titiler.xyz/cog/tiles/{z}/{x}/{y}.png",
    );
    assert.equal(normalized.layers[2].type, "Vector");
    assert.equal(normalized.layers[2].source.features.type, "Feature");
    assert.equal(normalized.showLayerControl, true);

    const expectedMercator = lonLatExtentToMercator([16.0, 48.0, 16.5, 48.3]);
    assert.deepEqual(normalized.zoomExtent, expectedMercator);
  });

  it("preserves explicit layers without adding an unrequested basemap", () => {
    const normalized = normalizeMapPayload({
      layers: [
        { type: "Tile", properties: { id: "osm" }, source: { type: "OSM" } },
      ],
      center: [16.37, 48.21],
      zoom: 10,
      projection: "EPSG:4326",
      bbox: [16.0, 48.0, 16.5, 48.3],
    });

    assert.equal(normalized.layers.length, 1);
    assert.equal(normalized.layers[0].properties.id, "osm");
    assert.deepEqual(normalized.center, [16.37, 48.21]);
    assert.equal(normalized.zoom, 10);
    assert.equal(normalized.hideLayerControl, false);
    assert.deepEqual(normalized.zoomExtent, [16.0, 48.0, 16.5, 48.3]);

    const hiddenLc = normalizeMapPayload({
      center: [16.37, 48.21],
      zoom: 10,
      layerControl: false,
    });
    assert.equal(hiddenLc.hideLayerControl, true);
    assert.equal(hiddenLc.showLayerControl, false);
  });

  it("normalizes Vega-Lite chart payloads", () => {
    const chart = normalizeChartPayload({
      vega_lite_spec: { mark: "bar" },
      data_values: { series: [{ x: 1, y: 2 }] },
      opt: { actions: false },
    });

    assert.deepEqual(chart.spec, { mark: "bar" });
    assert.deepEqual(chart.dataValues, { series: [{ x: 1, y: 2 }] });
    assert.deepEqual(chart.opt, { actions: false });
  });

  it("normalizes direct STAC payloads with safe allowHtml=false default and default sections", () => {
    const record = {
      stac_version: "1.0.0",
      type: "Collection",
      id: "coastal-observations",
      title: "Coastal observations",
    };
    const stac = normalizeStacPayload(record);

    assert.deepEqual(stac.data, record);
    assert.equal(stac.allowHtml, false);
    assert.equal(stac.useDefaultSections, true);
    assert.deepEqual(stac.header, ["title"]);
    assert.ok(stac.body.includes("description"));

    const customStac = normalizeStacPayload({
      stac: record,
      header: ["id"],
      allowHtml: true,
    });
    assert.equal(customStac.allowHtml, true);
    assert.equal(customStac.useDefaultSections, false);
    assert.deepEqual(customStac.header, ["id"]);
    assert.equal(customStac.body, undefined);
  });

  it("computes bounding boxes from GeoJSON and extracts structuredContent", () => {
    const bbox = computeGeoJsonBbox({
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: [
              [10, 45],
              [12.5, 47.2],
            ],
          },
          properties: {},
        },
      ],
    });
    assert.deepEqual(bbox, [10, 45, 12.5, 47.2]);

    assert.deepEqual(
      extractStructuredContent({
        structuredContent: { zoom: 5 },
        content: [{ type: "text", text: "ignored" }],
      }),
      { zoom: 5 },
    );

    assert.deepEqual(
      extractStructuredContent({
        content: [{ type: "text", text: '{"zoom":7}' }],
      }),
      { zoom: 7 },
    );
  });
});
