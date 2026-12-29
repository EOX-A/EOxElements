import {
  AppBridge,
  PostMessageTransport,
} from "@modelcontextprotocol/ext-apps/app-bridge";

const PRESETS = [
  {
    id: "map",
    title: "1. 2D Map + LayerControl + GeoJSON AOI",
    subtitle: "@eox/map + @eox/layercontrol (no eval, EPSG:3857 + EOX tiles)",
    viewUrl: "/view.html",
    resourceLabel: "ui://eox-elements/map (/view.html)",
    payload: {
      tile_url: {
        id: "s2cloudless",
        title: "Sentinel-2 Cloudless 2021",
        url: "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2021_3857/default/g/{z}/{y}/{x}.jpg",
      },
      geojson: {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            properties: { name: "Vienna Basin AOI" },
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [16.18, 48.11],
                  [16.58, 48.11],
                  [16.58, 48.33],
                  [16.18, 48.33],
                  [16.18, 48.11],
                ],
              ],
            },
          },
        ],
      },
      bbox: [16.05, 48.05, 16.7, 48.38],
      layerControl: true,
    },
  },
  {
    id: "layercontrol-simple-light",
    title: "2. Simple LayerControl (Light — Legend Only)",
    subtitle:
      "EOxMapWorkspace left legend-only panel, auto-expanded, no toggles",
    defaultTheme: "light",
    viewUrl: "/view.html",
    resourceLabel: "ui://eox-elements/layercontrol-simple (/view.html)",
    payload: {
      components: [
        {
          id: "root",
          component: "EOxMapWorkspace",
          children: ["simple_map", "simple_lc"],
        },
        {
          id: "simple_map",
          component: "EOxMap",
          slot: "map",
          center: [16.37, 48.21],
          zoom: 9,
          layers: [
            {
              type: "Tile",
              properties: {
                id: "s2-base",
                title: "Sentinel-2 Cloudless 2021",
                layerControlHide: true,
              },
              source: {
                type: "XYZ",
                url: "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2021_3857/default/g/{z}/{y}/{x}.jpg",
              },
            },
            {
              type: "Vector",
              properties: {
                id: "ndvi-zones",
                title: "Vegetation Density Index (NDVI)",
                layerControlToolsExpand: true,
                layerLegend: {
                  title: "NDVI Scale",
                  domain: [0.0, 0.9],
                  range: ["#d73027", "#fee08b", "#a6d96a", "#1a9850"],
                },
              },
              style: {
                "fill-color": "rgba(26, 152, 80, 0.32)",
                "stroke-color": "#1a9850",
                "stroke-width": 2,
              },
              source: {
                type: "Vector",
                features: {
                  type: "FeatureCollection",
                  features: [
                    {
                      type: "Feature",
                      properties: { name: "Danube Floodplain", ndvi: 0.78 },
                      geometry: {
                        type: "Polygon",
                        coordinates: [
                          [
                            [16.22, 48.13],
                            [16.52, 48.13],
                            [16.52, 48.29],
                            [16.22, 48.29],
                            [16.22, 48.13],
                          ],
                        ],
                      },
                    },
                  ],
                },
              },
            },
          ],
        },
        {
          id: "simple_lc",
          component: "EOxLayercontrol",
          slot: "sidebar",
          for: "eox-map",
          tools: ["legend"],
          toolsAutoExpand: true,
          styleOverride:
            ":host { --layer-input-visibility: none; --layer-tools-button-visibility: none; --layer-type-visibility: none; } .action.visibility { display: none !important; }",
        },
      ],
    },
  },
  {
    id: "layercontrol-webgis-dark",
    title: "3. WebGIS LayerControl (Dark — Groups & Tools)",
    subtitle:
      "EOxMapWorkspace dark theme: groups, exclusive base, optional & chart",
    defaultTheme: "dark",
    viewUrl: "/view.html",
    resourceLabel: "ui://eox-elements/layercontrol-webgis (/view.html)",
    payload: {
      components: [
        {
          id: "root",
          component: "EOxMapWorkspace",
          children: ["webgis_map", "webgis_lc", "right_col"],
        },
        {
          id: "webgis_map",
          component: "EOxMap",
          slot: "map",
          center: [16.37, 48.21],
          zoom: 9,
          layers: [
            {
              type: "Group",
              properties: {
                id: "basemaps",
                title: "Background Layers",
              },
              layers: [
                {
                  type: "Tile",
                  visible: false,
                  properties: {
                    id: "terrain-light",
                    title: "EOX Terrain Light",
                    layerControlExclusive: true,
                    description: "Topographic hillshade & elevation basemap.",
                  },
                  source: {
                    type: "XYZ",
                    url: "https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/{z}/{y}/{x}.jpg",
                  },
                },
                {
                  type: "Tile",
                  visible: true,
                  properties: {
                    id: "s2cloudless-2021",
                    title: "Sentinel-2 Cloudless 2021",
                    layerControlExclusive: true,
                    description: "Global cloudless Sentinel-2 mosaic (EOX).",
                  },
                  source: {
                    type: "XYZ",
                    url: "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2021_3857/default/g/{z}/{y}/{x}.jpg",
                  },
                },
              ],
            },
            {
              type: "Group",
              properties: {
                id: "overlays",
                title: "EO Analysis Layers",
                layerControlExpand: true,
              },
              layers: [
                {
                  type: "Vector",
                  opacity: 0.85,
                  properties: {
                    id: "vienna-aoi",
                    title: "Vienna Basin AOI",
                    description:
                      "Target monitoring polygon with continuous biomass legend.",
                    layerLegend: {
                      title: "Biomass Index (t/ha)",
                      domain: [10, 120],
                      range: [
                        "#2c7bb6",
                        "#abd9e9",
                        "#ffffbf",
                        "#fdae61",
                        "#d7191c",
                      ],
                    },
                  },
                  style: {
                    "fill-color": "rgba(56, 189, 248, 0.28)",
                    "stroke-color": "#38bdf8",
                    "stroke-width": 2,
                  },
                  source: {
                    type: "Vector",
                    features: {
                      type: "FeatureCollection",
                      features: [
                        {
                          type: "Feature",
                          properties: { name: "Vienna Basin AOI" },
                          geometry: {
                            type: "Polygon",
                            coordinates: [
                              [
                                [16.18, 48.11],
                                [16.58, 48.11],
                                [16.58, 48.33],
                                [16.18, 48.33],
                                [16.18, 48.11],
                              ],
                            ],
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  type: "Vector",
                  visible: false,
                  properties: {
                    id: "optional-corridor",
                    title: "Danube Corridor (Optional)",
                    layerControlOptional: true,
                    description: "Optional hydrological study corridor.",
                  },
                  style: {
                    "fill-color": "rgba(251, 191, 36, 0.25)",
                    "stroke-color": "#fbbf24",
                    "stroke-width": 2,
                  },
                  source: {
                    type: "Vector",
                    features: {
                      type: "FeatureCollection",
                      features: [
                        {
                          type: "Feature",
                          properties: { name: "Danube Corridor" },
                          geometry: {
                            type: "Polygon",
                            coordinates: [
                              [
                                [16.05, 48.18],
                                [16.75, 48.14],
                                [16.75, 48.24],
                                [16.05, 48.27],
                                [16.05, 48.18],
                              ],
                            ],
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          ],
        },
        {
          id: "webgis_lc",
          component: "EOxLayercontrol",
          slot: "sidebar",
          for: "eox-map",
          tools: ["info", "opacity", "legend", "sort", "remove"],
          toolsAsList: true,
          showLayerZoomState: true,
          addExternalLayers: true,
        },
        {
          id: "right_col",
          component: "Column",
          children: ["webgis_right"],
        },
        {
          id: "webgis_right",
          component: "Card",
          child: "webgis_right_col",
        },
        {
          id: "webgis_right_col",
          component: "Column",
          children: ["webgis_chart_title", "webgis_chart"],
        },
        {
          id: "webgis_chart_title",
          component: "Text",
          text: "**Regional Biomass Trend**",
        },
        {
          id: "webgis_chart",
          component: "EOxChart",
          spec: {
            $schema: "https://vega.github.io/schema/vega-lite/v5.json",
            background: "transparent",
            config: {
              axis: {
                labelColor: "#cbd5e1",
                titleColor: "#e2e8f0",
                gridColor: "#334155",
              },
            },
            data: {
              values: [
                { month: "May", biomass: 48 },
                { month: "Jun", biomass: 82 },
                { month: "Jul", biomass: 104 },
                { month: "Aug", biomass: 91 },
              ],
            },
            mark: {
              type: "bar",
              cornerRadiusTopLeft: 4,
              cornerRadiusTopRight: 4,
            },
            encoding: {
              x: { field: "month", type: "nominal", title: null },
              y: { field: "biomass", type: "quantitative", title: "t/ha" },
              color: { value: "#38bdf8" },
            },
          },
        },
      ],
    },
  },
  {
    id: "chart",
    title: "4. Vega-Lite Chart (vega-interpreter AST)",
    subtitle: "@eox/chart with transform expression & zero new Function()",
    viewUrl: "/view.html",
    resourceLabel: "ui://eox-elements/chart (/view.html)",
    payload: {
      vega_lite_spec: {
        $schema: "https://vega.github.io/schema/vega-lite/v5.json",
        description: "Sentinel-2 NDVI Time Series (AST Interpreter Mode)",
        data: {
          values: [
            { date: "2025-04-01", nir: 0.42, red: 0.14 },
            { date: "2025-05-01", nir: 0.56, red: 0.11 },
            { date: "2025-06-01", nir: 0.68, red: 0.08 },
            { date: "2025-07-01", nir: 0.72, red: 0.07 },
            { date: "2025-08-01", nir: 0.64, red: 0.09 },
            { date: "2025-09-01", nir: 0.51, red: 0.12 },
          ],
        },
        transform: [
          {
            calculate: "(datum.nir - datum.red) / (datum.nir + datum.red)",
            as: "ndvi",
          },
        ],
        mark: { type: "line", point: true, tooltip: true },
        encoding: {
          x: { field: "date", type: "temporal", title: "Acquisition Date" },
          y: {
            field: "ndvi",
            type: "quantitative",
            title: "NDVI",
            scale: { domain: [0, 1] },
          },
          color: { value: "#004170" },
        },
      },
    },
  },
  {
    id: "stacinfo",
    title: "5. Direct STAC Record (no fetch, allowHtml=false)",
    subtitle: "@eox/stacinfo direct data property + HTML-escaped metadata",
    viewUrl: "/view.html",
    resourceLabel: "ui://eox-elements/stacinfo (/view.html)",
    payload: {
      stac: {
        stac_version: "1.0.0",
        type: "Collection",
        id: "sentinel-2-l2a",
        title: "Sentinel-2 Level-2A Surface Reflectance",
        license: "proprietary",
        keywords: ["sentinel-2", "copernicus", "optical", "l2a"],
        description:
          "Global Sentinel-2 L2A Bottom-Of-Atmosphere reflectance rendered directly from MCP structuredContent without client-side fetch(). Raw HTML like <img src=x onerror=alert(1)> stays escaped.",
        extent: {
          spatial: { bbox: [[-180, -56, 180, 83]] },
          temporal: {
            interval: [["2015-06-27T00:00:00Z", "2026-12-23T00:00:00Z"]],
          },
        },
        providers: [
          {
            name: "ESA / Copernicus",
            roles: ["producer", "licensor"],
            url: "https://dataspace.copernicus.eu",
          },
        ],
        links: [
          {
            rel: "example",
            href: "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a",
            title: "Earth Search STAC Collection",
            description: "Public STAC API endpoint",
          },
        ],
      },
    },
  },
  {
    id: "a2ui",
    title: "6. A2UI Declarative Multi-Element Surface",
    subtitle: "@eox/elements-a2ui combining Map + Chart + Action Button",
    defaultTheme: "light",
    viewUrl: "/view.html",
    resourceLabel: "ui://eox-elements/a2ui (/view.html)",
    payload: {
      components: [
        {
          id: "root",
          component: "Column",
          children: ["heading", "a2ui_row", "action_btn"],
        },
        {
          id: "heading",
          component: "Text",
          text: "### Danube Delta EO Overview (A2UI v0.9 Surface)",
        },
        {
          id: "a2ui_row",
          component: "Row",
          children: ["a2ui_map", "a2ui_chart"],
        },
        {
          id: "a2ui_map",
          component: "EOxMap",
          center: [29.15, 45.15],
          zoom: 9,
          layers: [
            {
              type: "Tile",
              properties: { id: "s2", title: "Sentinel-2 Cloudless" },
              source: {
                type: "XYZ",
                url: "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2021_3857/default/g/{z}/{y}/{x}.jpg",
              },
            },
          ],
        },
        {
          id: "a2ui_chart",
          component: "EOxChart",
          spec: {
            $schema: "https://vega.github.io/schema/vega-lite/v5.json",
            title: "Danube Delta Mean NDVI",
            data: {
              values: [
                { month: "May", ndvi: 0.54 },
                { month: "Jun", ndvi: 0.67 },
                { month: "Jul", ndvi: 0.71 },
                { month: "Aug", ndvi: 0.62 },
              ],
            },
            mark: { type: "area", line: true, point: true },
            encoding: {
              x: { field: "month", type: "nominal", title: null },
              y: {
                field: "ndvi",
                type: "quantitative",
                scale: { domain: [0, 1] },
              },
              color: { value: "#004170" },
            },
          },
        },
        {
          id: "action_btn",
          component: "Button",
          child: "btn_label",
          action: {
            event: {
              name: "analyze_danube_ndvi",
              context: {
                region: "Danube Delta",
                bbox: [28.5, 44.8, 29.8, 45.5],
              },
            },
          },
        },
        {
          id: "btn_label",
          component: "Text",
          text: "Send A2UI Action to MCP Host",
        },
      ],
    },
  },
  {
    id: "server-preview",
    title: "7. mcp-server ui://eox-elements/preview",
    subtitle: "Tests get_element_stories preview resource from mcp-server",
    viewUrl: "/server-preview.html",
    resourceLabel: "ui://eox-elements/preview (/server-preview.html)",
    payload: {
      tagName: "eox-map",
      stories: [
        {
          element: "eox-map",
          name: "Primary 2D Map (Strict-CSP Safe)",
          description:
            "Renders OpenLayers 2D map with EOX Terrain Light WMTS tiles and zero eval().",
          code: '<eox-map style="width: 100%; height: 400px;" zoom="7" center="[16.37, 48.21]"></eox-map>',
        },
        {
          element: "eox-stacinfo",
          name: "Direct STAC Data Record",
          description:
            "Passes STAC JSON directly via .data without client-side fetch().",
          code: 'const el = document.querySelector("eox-stacinfo");\nel.header = ["title"];\nel.data = stacItemJson;',
        },
      ],
    },
  },
  {
    id: "map-compare",
    title: "8. Split-Screen Map Compare (Direct Mode)",
    subtitle:
      "A/B slider <eox-map-compare> + view sync + A/B pill badges & dual LayerControl",
    defaultTheme: "light",
    viewUrl: "/view.html",
    resourceLabel: "ui://eox-elements/map-compare (/view.html)",
    payload: {
      center: [16.37, 48.21],
      zoom: 11,
      basemap: false,
      layerControl: {
        tools: ["opacity", "info"],
      },
      compare: {
        value: 50,
        enabled: "true",
        first: {
          title: "Sentinel-2 Cloudless 2024",
          layers: [
            {
              type: "Tile",
              properties: {
                id: "s2cloudless-2024",
                title: "Sentinel-2 Cloudless 2024",
                description: "EOX global cloudless optical mosaic (2024).",
              },
              source: {
                type: "XYZ",
                url: "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg",
              },
            },
          ],
        },
        second: {
          title: "EOX Terrain Light",
          layers: [
            {
              type: "Tile",
              properties: {
                id: "terrain-light",
                title: "EOX Terrain Light",
                description: "EOX shaded relief & hydrography basemap.",
              },
              source: {
                type: "XYZ",
                url: "https://tiles.maps.eox.at/wmts/1.0.0/terrain-light_3857/default/g/{z}/{y}/{x}.jpg",
              },
            },
          ],
        },
      },
      geojson: {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            properties: { name: "Danube Island Comparison AOI" },
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [16.31, 48.17],
                  [16.46, 48.17],
                  [16.46, 48.26],
                  [16.31, 48.26],
                  [16.31, 48.17],
                ],
              ],
            },
          },
        ],
      },
      geojsonTitle: "Danube Island AOI",
    },
  },
  {
    id: "a2ui-map-compare",
    title: "9. A2UI Workspace + EOxMapCompare",
    subtitle:
      "EOxMapWorkspace + EOxMapCompare (slot='map') + auto slot/sync + EOxLayercontrol",
    defaultTheme: "dark",
    viewUrl: "/view.html",
    resourceLabel: "ui://eox-elements/a2ui-compare (/view.html)",
    payload: {
      theme: "dark",
      center: [11.39, 47.26],
      zoom: 11,
      components: [
        {
          id: "root",
          component: "EOxMapWorkspace",
          children: ["ab_compare", "left_col"],
        },
        {
          id: "ab_compare",
          component: "EOxMapCompare",
          slot: "map",
          value: 50,
          children: ["map_left", "map_right"],
        },
        {
          id: "map_left",
          component: "EOxMap",
          layers: [
            {
              type: "Tile",
              properties: {
                id: "s2-2024",
                title: "A: Sentinel-2 Cloudless 2024",
              },
              source: {
                type: "XYZ",
                url: "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg",
              },
            },
          ],
        },
        {
          id: "map_right",
          component: "EOxMap",
          layers: [
            {
              type: "Tile",
              properties: {
                id: "eox-osm",
                title: "B: EOX OpenStreetMap",
              },
              source: {
                type: "XYZ",
                url: "https://tiles.maps.eox.at/wmts/1.0.0/osm_3857/default/g/{z}/{y}/{x}.jpg",
              },
            },
          ],
        },
        {
          id: "left_col",
          component: "Column",
          children: ["lc_left", "lc_right"],
        },
        {
          id: "lc_left",
          component: "EOxLayercontrol",
          for: "#map_left",
          tools: ["opacity"],
        },
        {
          id: "lc_right",
          component: "EOxLayercontrol",
          for: "#map_right",
          tools: ["opacity"],
        },
      ],
    },
  },
];

const bridgeStatusEl = document.getElementById("bridge-status");
const cspStatusEl = document.getElementById("csp-status");
const sizeStatusEl = document.getElementById("size-status");
const themeToggleBtn = document.getElementById("theme-toggle");
const presetListEl = document.getElementById("preset-list");
const payloadEditorEl = /** @type {HTMLTextAreaElement} */ (
  document.getElementById("payload-editor")
);
const sendPayloadBtn = document.getElementById("send-payload");
const reloadFrameBtn = document.getElementById("reload-frame");
const iframeMountEl = document.getElementById("iframe-mount");
const frameUrlEl = document.getElementById("frame-url");
const logListEl = document.getElementById("log-list");
const cspHeaderDisplayEl = document.getElementById("csp-header-display");

let currentTheme = "light";
let currentPreset = PRESETS[0];
let currentViewUrl = "";
let currentViewportWidth = "100%";
/** @type {AppBridge | null} */
let activeBridge = null;
let bridgeInitialized = false;
let cspViolations = 0;

function addLog(text, isError = false) {
  const row = document.createElement("div");
  row.className = isError ? "log-item err" : "log-item";
  const ts = new Date().toISOString().slice(11, 23);
  row.textContent = `[${ts}] ${text}`;
  logListEl.prepend(row);
}

window.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") return;
  if (data.type === "eox-csp-violation") {
    const isZodJitlessProbe =
      data.blockedURI === "eval" &&
      typeof data.sourceFile === "string" &&
      (data.sourceFile.includes("v4-") || data.sourceFile.includes("zod"));
    cspViolations += 1;
    cspStatusEl.textContent =
      isZodJitlessProbe && cspViolations === 1
        ? "CSP Violations: 1 (Zod jitless probe)"
        : `CSP Violations: ${cspViolations}`;
    cspStatusEl.className =
      isZodJitlessProbe && cspViolations === 1 ? "badge" : "badge err";
    addLog(
      isZodJitlessProbe
        ? `CSP Notice: blocked=eval in ${data.sourceFile.split("/").pop()} (Zod try/catch jitless feature-detect probe — caught & non-blocking)`
        : `CSP VIOLATION: directive=${data.violatedDirective} blocked=${data.blockedURI}`,
      !isZodJitlessProbe,
    );
  } else if (data.type === "eox-runtime-error") {
    addLog(`Iframe Runtime Error: ${data.message}`, true);
  }
});

async function loadCspPolicyBanner() {
  try {
    const res = await fetch("/api/csp-policy");
    const info = await res.json();
    cspHeaderDisplayEl.textContent = `Enforced HTTP Content-Security-Policy: ${info.cspHeader}`;
  } catch {
    cspHeaderDisplayEl.textContent = "Strict CSP active on /view.html";
  }
}

async function deliverPayload(structuredContent) {
  if (!activeBridge || !bridgeInitialized) {
    addLog("Bridge still initializing; payload queued for oninitialized...");
    return;
  }
  await activeBridge.sendToolInput({
    arguments: { preset: currentPreset.id },
  });
  await activeBridge.sendToolResult({
    content: [
      {
        type: "text",
        text: JSON.stringify(structuredContent),
      },
    ],
    structuredContent,
  });
  addLog(
    `Host -> View: ui/notifications/tool-result (preset="${currentPreset.id}")`,
  );
}

async function mountSandbox(viewUrl, initialPayload) {
  bridgeInitialized = false;
  currentViewUrl = viewUrl;
  cspViolations = 0;
  cspStatusEl.textContent = "CSP Violations: 0";
  cspStatusEl.className = "badge ok";
  bridgeStatusEl.textContent = "Handshake: Connecting...";
  bridgeStatusEl.className = "badge";
  frameUrlEl.textContent = currentPreset.resourceLabel;

  if (activeBridge) {
    try {
      await activeBridge.close();
    } catch {
      // ignore close errors on previous frame
    }
    activeBridge = null;
  }

  iframeMountEl.innerHTML = "";
  const iframe = document.createElement("iframe");
  iframe.id = "sandbox-frame";
  iframe.style.width = currentViewportWidth;
  iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
  iframeMountEl.appendChild(iframe);

  const bridge = new AppBridge(
    null,
    { name: "eox-mcp-apps-local-inspector", version: "1.0.0" },
    {
      message: { text: {} },
      serverTools: {},
      openLinks: {},
      logging: {},
    },
    {
      hostContext: {
        theme: currentTheme,
        displayMode: "inline",
        availableDisplayModes: ["inline", "fullscreen"],
      },
    },
  );

  bridge.addEventListener("initialized", async () => {
    bridgeInitialized = true;
    const appInfo = bridge.getAppVersion();
    bridgeStatusEl.textContent = `Connected: ${appInfo?.name || "view"} v${appInfo?.version || "0.1.0"}`;
    bridgeStatusEl.className = "badge ok";
    addLog(
      `View -> Host: ui/notifications/initialized (${appInfo?.name || "view"})`,
    );
    await deliverPayload(initialPayload);
  });

  bridge.addEventListener("sizechange", ({ width, height }) => {
    if (typeof height === "number" && height > 0) {
      const clamped = Math.max(260, Math.min(height, 780));
      iframe.style.height = `${clamped}px`;
    }
    sizeStatusEl.textContent = `Iframe: ${width ?? "?"}×${height ?? "?"}px`;
    addLog(`View -> Host: ui/notifications/size-changed (${width}×${height})`);
  });

  bridge.onmessage = async ({ role, content }) => {
    const text = content
      .map((c) => ("text" in c ? c.text : JSON.stringify(c)))
      .join(" ");
    addLog(`View -> Host: ui/message [${role}]: ${text}`);
    return {};
  };

  bridge.oncalltool = async (params) => {
    addLog(
      `View -> Host: tools/call "${params.name}" args=${JSON.stringify(params.arguments)}`,
    );
    return {
      content: [
        {
          type: "text",
          text: `Simulated response for ${params.name}`,
        },
      ],
      structuredContent: {
        tool: params.name,
        receivedArguments: params.arguments,
      },
    };
  };

  activeBridge = bridge;

  const transport = new PostMessageTransport(
    iframe.contentWindow,
    iframe.contentWindow,
  );
  await bridge.connect(transport);

  iframe.src = viewUrl;
}

function setHostTheme(theme) {
  if (theme !== "light" && theme !== "dark") return;
  currentTheme = theme;
  document.documentElement.dataset.hostTheme = currentTheme;
  themeToggleBtn.textContent = `Theme: ${currentTheme === "light" ? "Light" : "Dark"}`;
  if (activeBridge && bridgeInitialized) {
    activeBridge.setHostContext({
      theme: currentTheme,
      displayMode: "inline",
      availableDisplayModes: ["inline", "fullscreen"],
    });
    addLog(`Host -> View: host-context-changed (theme="${currentTheme}")`);
  }
}

function selectPreset(preset) {
  currentPreset = preset;
  for (const btn of presetListEl.querySelectorAll("button.preset")) {
    btn.classList.toggle("active", btn.dataset.id === preset.id);
  }
  payloadEditorEl.value = JSON.stringify(preset.payload, null, 2);

  if (preset.defaultTheme && preset.defaultTheme !== currentTheme) {
    setHostTheme(preset.defaultTheme);
  }

  if (currentViewUrl !== preset.viewUrl || !activeBridge) {
    mountSandbox(preset.viewUrl, preset.payload);
  } else {
    frameUrlEl.textContent = preset.resourceLabel;
    deliverPayload(preset.payload);
  }
}

for (const preset of PRESETS) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "preset";
  btn.dataset.id = preset.id;
  btn.innerHTML = `<strong>${preset.title}</strong><span>${preset.subtitle}</span>`;
  btn.addEventListener("click", () => selectPreset(preset));
  presetListEl.appendChild(btn);
}

sendPayloadBtn.addEventListener("click", () => {
  try {
    const parsed = JSON.parse(payloadEditorEl.value);
    deliverPayload(parsed);
  } catch (err) {
    addLog(`Invalid JSON in editor: ${err.message}`, true);
  }
});

reloadFrameBtn.addEventListener("click", () => {
  try {
    const parsed = JSON.parse(payloadEditorEl.value);
    mountSandbox(currentPreset.viewUrl, parsed);
  } catch {
    mountSandbox(currentPreset.viewUrl, currentPreset.payload);
  }
});

themeToggleBtn.addEventListener("click", () => {
  setHostTheme(currentTheme === "light" ? "dark" : "light");
});

for (const vpBtn of document.querySelectorAll(".vp-btn")) {
  vpBtn.addEventListener("click", () => {
    const width = vpBtn.getAttribute("data-width") || "100%";
    currentViewportWidth = width;
    for (const b of document.querySelectorAll(".vp-btn")) {
      b.classList.toggle("active", b === vpBtn);
    }
    const iframe = document.getElementById("sandbox-frame");
    if (iframe) {
      iframe.style.width = width;
    }
  });
}

loadCspPolicyBanner();
selectPreset(PRESETS[0]);
