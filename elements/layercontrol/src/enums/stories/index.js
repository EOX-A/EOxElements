import POLARIS_STYLE from "./assets/polaris-style.json";

const SENTINEL_HUB_URL =
  "https://services.sentinel-hub.com/ogc/wms/0635c213-17a1-48ee-aef7-9d1731695a54";

const S2MAP_URL = (id) =>
  `//tiles.maps.eox.at/wmts/1.0.0/${id}/default/g/{z}/{y}/{x}.jpg`;

const LAYER_EOX_CLOUDLESS = (year) => ({
  type: "Tile",
  properties: { title: `EOxCloudless ${year}` },
  source: {
    type: "XYZ",
    url: S2MAP_URL(`s2cloudless-${year}_3857`),
    attribution: `EOxCloudless <a href="https://cloudless.eox.at" target="_blank" rel="noreferrer">https://cloudless.eox.at</a> by <a href="https://eox.at" target="_blank">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data ${year})`,
  },
});

export const STORIES_LAYERCONTROL_STYLE = "width: 350px;";

export const STORIES_MAP_STYLE =
  "width: 400px; height: 300px; margin-left: 7px;";

export const STORIES_LAYER_SENTINEL_HUB = {
  wind: {
    type: "Tile",
    properties: { id: "WIND", title: "WIND" },
    source: {
      type: "TileWMS",
      url: SENTINEL_HUB_URL,
      params: { LAYERS: "AWS_VIS_WIND_V_10M" },
    },
  },
  no2: {
    type: "Tile",
    properties: { id: "NO2", title: "NO2" },
    source: {
      type: "TileWMS",
      url: SENTINEL_HUB_URL,
      params: { LAYERS: "AWS_NO2-VISUALISATION" },
    },
  },
};

export const STORIES_LAYER_REGION = {
  type: "Vector",
  properties: {
    title: "Regions",
    id: "regions",
    description: "Ecological regions of the earth.",
  },
  source: {
    type: "Vector",
    url: "https://openlayers.org/data/vector/ecoregions.json",
    format: "GeoJSON",
    attributions: "Regions: @ openlayers.org",
  },
};

export const STORIES_LAYER_S2 = {
  type: "WebGLTile",
  properties: {
    id: "s2",
    layerControlExclusive: true,
    title: "EOxCloudless 2024 Exploitation Ready",
  },
  style: {
    variables: {
      red: 1,
      green: 2,
      blue: 3,
      redMax: 3000,
      greenMax: 3000,
      blueMax: 3000,
    },
    color: [
      "array",
      ["/", ["band", ["var", "red"]], ["var", "redMax"]],
      ["/", ["band", ["var", "green"]], ["var", "greenMax"]],
      ["/", ["band", ["var", "blue"]], ["var", "blueMax"]],
      1,
    ],
    gamma: 1.1,
  },
  source: {
    type: "GeoTIFF",
    normalize: false,
    attributions:
      'EOxCloudless <a href="https://cloudless.eox.at" target="_blank" rel="noreferrer">https://cloudless.eox.at</a> by <a href="https://eox.at" target="_blank">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2024)',
    sources: [
      {
        url: "https://cloudlessdownloads.eox.at/api/public/dl/jvu06wnt/exploitation-ready-epsg-4326/exploitation-ready_eoxcloudless-sentinel-2-2024_zoom-1_4bands_16bit.tif",
      },
    ],
  },
};

export const STORIES_LAYER_OSM = {
  type: "Tile",
  properties: {
    id: "osm",
    title: "Open Street Map",
    layerControlExclusive: true,
  },
  visible: false,
  opacity: 0.5,
  source: {
    type: "OSM",
  },
};

export const STORIES_LAYER_TERRAIN_LIGHT = {
  type: "Tile",
  properties: { id: "terrain-light", title: "Terrain Light" },
  source: {
    type: "XYZ",
    url: S2MAP_URL("terrain-light_3857"),
  },
};

export const STORIES_LAYER_EOX_CLOUDLESS_2019 = LAYER_EOX_CLOUDLESS("2019");
export const STORIES_LAYER_EOX_CLOUDLESS_2020 = LAYER_EOX_CLOUDLESS("2020");
export const STORIES_LAYER_EOX_CLOUDLESS_2021 = LAYER_EOX_CLOUDLESS("2021");

export const STORIES_MAIN_MAP_LAYERS = [
  {
    type: "Group",
    properties: {
      id: "group1",
      title: "Background Layers",
    },
    layers: [STORIES_LAYER_OSM, STORIES_LAYER_S2],
  },
  {
    type: "Group",
    properties: {
      id: "group2",
      title: "Data Layers",
      layerControlExpand: true,
      description: "# Hello world",
    },
    layers: [
      STORIES_LAYER_SENTINEL_HUB.wind,
      STORIES_LAYER_SENTINEL_HUB.no2,
      STORIES_LAYER_REGION,
    ],
  },
];

export const STORIES_LAYER_DEFORESTED_BIOMASS = {
  type: "Tile",
  properties: {
    id: "customId",
    title: "Tile XYZ",
    layerControlToolsExpand: true,
    layerConfig: {
      schema: {
        type: "object",
        properties: {
          vminmax: {
            type: "object",
            properties: {
              vmin: {
                type: "number",
                minimum: 0,
                maximum: 10,
                format: "range",
              },
              vmax: {
                type: "number",
                minimum: 0,
                maximum: 10,
                format: "range",
              },
            },
            format: "minmax",
          },
          cbar: {
            type: "string",
            enum: ["rain", "temperature"],
          },
        },
      },
    },
  },
  source: {
    type: "XYZ",
    url: "https://reccap2.api.brockmann-consult.de/api/tiles/cop28~reccap2-9x108x139-0.0.1.zarr/deforested_biomass/{z}/{y}/{x}?crs=EPSG:3857&time=2018-01-01T00:00:00Z&vmin=0&vmax=3&cbar=rain",
  },
};

const STYLES_LAYER_CROPOMHUSC2 = {
  variables: {
    vmin: 0,
    vmax: 500,
    crop: "Maize",
    vstat: "average",
  },
  "fill-color": [
    "case",
    ["==", ["get", "water_need", ["var", "crop"], ["var", "vstat"]], "N/A"],
    [253, 231, 37, 0.25],
    [
      "interpolate",
      ["linear"],
      [
        "/",
        [
          "-",
          ["get", "water_need", ["var", "crop"], ["var", "vstat"]],
          ["var", "vmin"],
        ],
        ["var", "vmax"],
      ],
      0,
      [68, 1, 84, 1],
      0.06666666666666667,
      [70, 23, 103, 1],
      0.13333333333333333,
      [71, 44, 122, 1],
      0.2,
      [65, 63, 131, 1],
      0.26666666666666666,
      [59, 81, 139, 1],
      0.3333333333333333,
      [52, 97, 141, 1],
      0.4,
      [44, 113, 142, 1],
      0.4666666666666667,
      [39, 129, 142, 1],
      0.5333333333333333,
      [33, 144, 141, 1],
      0.6,
      [39, 173, 129, 1],
      0.6666666666666666,
      [66, 187, 114, 1],
      0.7333333333333333,
      [92, 200, 99, 1],
      0.8,
      [131, 210, 75, 1],
      0.8666666666666667,
      [170, 220, 50, 1],
      0.9333333333333333,
      [212, 226, 44, 1],
      1,
      [253, 231, 37, 1],
    ],
  ],
  "stroke-color": "black",
  "stroke-width": 1,
};
const JSONFORM_SCHEMA_LAYER_CROPOMHUSC2 = {
  type: "object",
  title: "Data configuration",
  properties: {
    crop: {
      title: "Crop",
      type: "string",
      enum: ["Maize", "Soybean", "Sunflower", "Wheat"],
      default: "Maize",
    },
    vstat: {
      title: "Statistical value",
      type: "string",
      enum: ["average", "best", "worst"],
      default: "average",
    },
    vminmax: {
      title: "Dynamic range",
      description: "Water need [mm]",
      type: "object",
      properties: {
        vmin: {
          type: "number",
          minimum: 0,
          maximum: 800,
          format: "range",
          default: 0,
        },
        vmax: {
          type: "number",
          minimum: 0,
          maximum: 800,
          format: "range",
          default: 500,
        },
      },
      format: "minmax",
    },
  },
};

export const STORIES_LAYER_CROPOMHUSC2 = {
  type: "Vector",
  source: {
    type: "Vector",
    url: "/cropomhusc.json",
    format: {
      type: "GeoJSON",
      dataProjection: "EPSG:3035",
    },
  },
  properties: {
    id: "id",
    title: "Crop Yield Vector Example",
    layerConfig: {
      schema: JSONFORM_SCHEMA_LAYER_CROPOMHUSC2,
      style: STYLES_LAYER_CROPOMHUSC2,
    },
  },
};

const LAYERCONFIG_LAYER_SEE = {
  type: "style",
  legend: {
    title: "Global horizontal irradiation",
    range: [
      "rgba(253, 231, 37, 1)",
      "rgba(33, 144, 141, 1)",
      "rgba(68, 1, 84, 1)",
    ],
    domainProperties: ["vmin", "vmax"],
  },
  schema: {
    type: "object",
    title: "Data configuration",
    properties: {
      settlementDistance: {
        type: "number",
        minimum: 0,
        maximum: 5000,
        format: "range",
        default: 0,
      },
      vminmax: {
        title: "Global horizontal irradiation",
        description: "[kWh/m²/day]",
        type: "object",
        properties: {
          vmin: {
            type: "number",
            minimum: 0,
            maximum: 5,
            format: "range",
            default: 2,
            step: 0.001,
          },
          vmax: {
            type: "number",
            minimum: 0,
            maximum: 5,
            format: "range",
            default: 5,
          },
        },
        format: "minmax",
      },
    },
  },
};

const STYLES_LAYER_SEE = {
  variables: {
    vmin: 2,
    vmax: 5,
    settlementDistance: 0,
  },
  color: [
    "case",
    [
      "all",
      [">", ["band", 1], 1],
      [">=", ["band", 2], ["var", "settlementDistance"]],
    ],
    [
      "interpolate",
      ["linear"],
      [
        "/",
        ["-", ["band", 1], ["var", "vmin"]],
        ["-", ["var", "vmax"], ["var", "vmin"]],
      ],
      0,
      [68, 1, 84, 1],
      0.067,
      [70, 23, 103, 1],
      0.133,
      [71, 44, 122, 1],
      0.2,
      [65, 63, 131, 1],
      0.266,
      [59, 81, 139, 1],
      0.333,
      [52, 97, 141, 1],
      0.4,
      [44, 113, 142, 1],
      0.467,
      [39, 129, 142, 1],
      0.533,
      [33, 144, 141, 1],
      0.6,
      [39, 173, 129, 1],
      0.666,
      [66, 187, 114, 1],
      0.733,
      [92, 200, 99, 1],
      0.8,
      [131, 210, 75, 1],
      0.867,
      [170, 220, 50, 1],
      0.933,
      [212, 226, 44, 1],
      1,
      [253, 231, 37, 1],
    ],
    ["color", 0, 0, 0, 0],
  ],
};

export const STORIES_LAYER_POLARIS = {
  type: "Vector",
  source: {
    type: "FlatGeoBuf",
    url: "https://eox-gtif-public.s3.eu-central-1.amazonaws.com/EOX/polaris/202408131425_CapeFarewell_RIC-processed.fgb",
    format: "GeoJSON",
  },
  properties: {
    id: "Polaris_algorithm_dmi_demo;:;2024-08-13T00:00:00Z;:;0",
    title: "Polaris Results demo",
    layerConfig: {
      schema: {
        type: "object",
        title: "Data configuration",
        properties: {
          type_of_visualisation: {
            title: "Type of Visualisation",
            type: "string",
            enum: [
              "polaris",
              "WMO Concentration",
              "WMO Stage of Development",
              "AIRSS Ice Numeral Go/No Go",
            ],
            options: {
              enum_titles: [
                "POLARIS",
                "WMO Concentration",
                "WMO Stage of Development",
                "AIRSS Ice Numeral Go/No Go",
              ],
            },
            default: "polaris",
          },
          ship_class: {
            title: "Ship Class",
            type: "string",
            enum: [
              "pc_1",
              "pc_2",
              "pc_3",
              "pc_4",
              "pc_5",
              "pc_6",
              "pc_7",
              "pc_ias",
              "pc_ia",
              "pc_ib",
              "pc_ic",
              "pc_nis",
            ],
            options: {
              enum_titles: [
                "PC1",
                "PC2",
                "PC3",
                "PC4",
                "PC5",
                "PC6",
                "PC7",
                "PC IA Super",
                "PC IA",
                "PC IB",
                "PC IC",
                "PC NIS",
              ],
            },
            default: "pc_nis",
          },
          type_of_ice: {
            title: "Type of Ice (decayed/standard)",
            type: "string",
            enum: ["standard", "decayed"],
            default: "standard",
          },
          combined_prop: {
            type: "string",
            template: "{{vis}}_{{ice}}_{{ship}}_rio",
            options: {
              hidden: true,
            },
            watch: {
              vis: "type_of_visualisation",
              ice: "type_of_ice",
              ship: "ship_class",
            },
          },
        },
      },
      type: "style",
      legend: [
        {
          title: "Total concentration colour code standard",
          range: [
            "#367a4a",
            "#3e9655",
            "#66bc76",
            "#fcfb01",
            "#e36c09",
            "#bc0106",
            "#fcfb01",
          ],
          domain: [
            "RIO > 20: Normal Operation",
            ">= 10 RIO < 20: Normal Operation",
            ">= 0 RIO < 10: Normal Operation",
            ">= -10 RIO < 0: Operation subject to special consideration",
            ">= -20 RIO < -10: Operation subject to special consideration",
            "RIO < -20: Operation subject to special consideration",
            "<= -10 RIO < 0: Elevated operational risk",
          ],
          scaleType: "categorical",
          markType: "circle",
          boundTo: {
            key: "type_of_visualisation",
            value: "polaris",
          },
        },
        {
          title: "WMO Concentration",
          range: ["#8cff9f", "#ffff00", "#ff7d07", "#ff0000"],
          domain: ["1 - 3", "4 - 6", "7 - 9", "10"],
          scaleType: "categorical",
          markType: "circle",
          boundTo: {
            key: "type_of_visualisation",
            value: "WMO Concentration",
          },
        },
      ],
      style: POLARIS_STYLE,
      layerLegend: {
        title: "Total concentration colour code standard",
        range: [
          "#367a4a",
          "#3e9655",
          "#66bc76",
          "#fcfb01",
          "#e36c09",
          "#bc0106",
          "#fcfb01",
        ],
        domain: [
          "RIO > 20: Normal Operation",
          ">= 10 RIO < 20: Normal Operation",
          ">= 0 RIO < 10: Normal Operation",
          ">= -10 RIO < 0: Operation subject to special consideration",
          ">= -20 RIO < -10: Operation subject to special consideration",
          "RIO < -20: Operation subject to special consideration",
          "<= -10 RIO < 0: Elevated operational risk",
        ],
        scaleType: "categorical",
        markType: "circle",
      },
    },
  },
};

export const STORIES_LAYER_JAXA_WMS = {
  type: "Tile",
  properties: {
    id: "jaxa-wms-smc",
    title: "JAXA WMS",
    layerControlToolsExpand: true,
    layerConfig: {
      legend: {
        domain: [0, 300, 600, 750, 900, 1200, 1500],
        range: [
          "#9f409f",
          "#2187f9",
          "#76f6ff",
          "#99e599",
          "#f6fc81",
          "#ff8a7f",
          "#8b0b0b",
        ],
        scaleType: "continuous",
        tickFormat: ".0f",
        title: "mgC/m²/day",
      },
      schema: {
        type: "object",
        properties: {
          TIME: {
            type: "string",
            title: "Time",
            enum: [
              "2022-01-01T00:00:00.000Z",
              "2022-02-01T00:00:00.000Z",
              "2022-03-01T00:00:00.000Z",
              "2022-04-01T00:00:00.000Z",
              "2022-05-01T00:00:00.000Z",
              "2022-06-01T00:00:00.000Z",
            ],
            default: "2022-01-01T00:00:00.000Z",
          },
        },
      },
    },
  },
  source: {
    type: "TileWMS",
    url: "https://gpwmap.jaxa.jp/wms",
    params: {
      LAYERS: "EODASH:SMC-GCOMW-World-Monthly",
      TIME: "2022-01-01T00:00:00.000Z",
    },
  },
};

export const STORIES_LAYER_COPERNICUS_WMTS = {
  type: "Tile",
  properties: {
    id: "copernicus-wmts",
    title: "Copernicus Marine WMTS",
    layerControlToolsExpand: true,
    layerConfig: {
      schema: {
        type: "object",
        properties: {
          cmap: {
            type: "string",
            title: "Colormap",
            enum: ["speed", "thermal", "ice"],
            default: "speed",
          },
          vminmax: {
            type: "object",
            title: "Range",
            properties: {
              vmin: {
                type: "number",
                title: "Min",
                default: 0,
                format: "range",
              },
              vmax: {
                type: "number",
                title: "Max",
                default: 24,
                format: "range",
              },
            },
            format: "minmax",
          },
          style: {
            type: "string",
            template:
              "cmap:{{cmap}},vectorStyle:solidAndVector,range:{{vminmax.vmin}}/{{vminmax.vmax}}",
            watch: {
              cmap: "cmap",
              vminmax: "vminmax",
            },
            options: { hidden: true },
          },
        },
        options: {
          removeProperties: ["cmap", "vminmax"],
        },
      },
    },
  },
  source: {
    type: "WMTSCapabilities",
    url: "https://wmts.marine.copernicus.eu/teroWmts/WIND_GLO_PHY_CLIMATE_L4_MY_012_003/cmems_obs-wind_glo_phy_my_l4_P1M_202411?request=GetCapabilities&service=WMTS",
    layer:
      "WIND_GLO_PHY_CLIMATE_L4_MY_012_003/cmems_obs-wind_glo_phy_my_l4_P1M_202411/wind",
    dimensions: {
      elevation: 0,
      style: "cmap:speed,vectorStyle:solidAndVector,range:0/24",
    },
  },
};

export const STORIES_LAYER_SEE = {
  type: "WebGLTile",
  style: STYLES_LAYER_SEE,
  properties: {
    id: "solar-energy-cog-example",
    title: "Solar Energy COG Example",
    layerConfig: LAYERCONFIG_LAYER_SEE,
  },
  source: {
    type: "GeoTIFF",
    normalize: false,
    sources: [
      {
        url: "https://eox-gtif-public.s3.eu-central-1.amazonaws.com/DHI/v2/SolarPowerPotential_Annual_COG_clipped_3857_fixed.tif",
      },
      {
        url: "https://eox-gtif-public.s3.eu-central-1.amazonaws.com/DHI/WSF_EucDist_Austria_3857_COG_fix.tif",
      },
    ],
  },
};

export const STORIES_LAYER_VESSEL_DENSITY_CARGO = {
  type: "Tile",
  properties: {
    id: "lz83t24tf72212zcxq6",
    title: "vessel_density_cargo",
    layerControlExpand: true,
    layerControlToolsExpand: true,
    layerLegend: {
      title: "total ships presence time per squared km",
      domain: [0.5, 150],
      range: ["#C3EBDC", "#0ADC00", "#FEF500", "#F29300", "#800303"],
    },
    layerDatetime: {
      play: false,
      slider: true,
      currentStep: "2021-03-01",
      displayFormat: "DD.MM.YYYY",
      showUTC: true,
      controlValues: [
        "2022-12-01",
        "2022-11-01",
        "2022-10-01",
        "2022-09-01",
        "2022-08-01",
        "2022-07-01",
        "2022-06-01",
        "2022-05-01",
        "2022-04-01",
        "2022-03-01",
        "2022-02-01",
        "2022-01-01",
        "2021-12-01",
        "2021-11-01",
        "2021-10-01",
        "2021-09-01",
        "2021-08-01",
        "2021-07-01",
        "2021-06-01",
        "2021-05-01",
        "2021-04-01",
        "2021-03-01",
        "2021-02-01",
        "2021-01-01",
        "2020-12-01",
        "2020-11-01",
        "2020-10-01",
        "2020-09-01",
        "2020-08-01",
        "2020-07-01",
        "2020-06-01",
        "2020-05-01",
        "2020-04-01",
        "2020-03-01",
        "2020-02-01",
        "2020-01-01",
        "2019-12-01",
        "2019-11-01",
        "2019-10-01",
        "2019-09-01",
        "2019-08-01",
        "2019-07-01",
        "2019-06-01",
        "2019-05-01",
        "2019-04-01",
        "2019-03-01",
        "2019-02-01",
        "2019-01-01",
        "2018-12-01",
        "2018-11-01",
        "2018-10-01",
        "2018-09-01",
        "2018-08-01",
        "2018-07-01",
        "2018-06-01",
        "2018-05-01",
        "2018-04-01",
        "2018-03-01",
        "2018-02-01",
        "2018-01-01",
        "2017-12-01",
        "2017-11-01",
        "2017-10-01",
        "2017-09-01",
        "2017-08-01",
        "2017-07-01",
        "2017-06-01",
        "2017-05-01",
        "2017-04-01",
        "2017-03-01",
        "2017-02-01",
        "2017-01-01",
      ],
    },
  },
  source: {
    type: "TileWMS",
    url: "https://services.sentinel-hub.com/ogc/wms/0635c213-17a1-48ee-aef7-9d1731695a54",
    params: {
      LAYERS: ["AWS_VIS_VESSELDENSITY_CARGO"],
      TILED: true,
      TIME: "2021-03-01T00:00:00Z",
    },
  },
};

export const STORIES_LAYER_ESDL_DYNAMIC = {
  type: "Tile",
  properties: {
    id: "esdl-dynamic",
    title: "Dynamic Legends Layer",
    layerControlExpand: true,
    layerControlToolsExpand: true,
    layerConfig: {
      type: "tileUrl",
      legend: {
        title: "Dynamic Legend",
        rangeProperty: "cbar",
        domainProperties: ["vmin", "vmax"],
        tickFormat: ".2f",
      },
      schema: {
        type: "object",
        properties: {
          vminmax: {
            title: "Range",
            type: "object",
            properties: {
              vmin: {
                type: "number",
                minimum: 0,
                maximum: 1,
                step: 0.01,
                format: "range",
                default: 0,
              },
              vmax: {
                type: "number",
                minimum: 0,
                maximum: 1,
                step: 0.01,
                format: "range",
                default: 1,
              },
            },
            format: "minmax",
          },
          cbar: {
            title: "Colormap",
            type: "string",
            enum: ["magma", "viridis", "plasma", "plasma_r"],
            default: "plasma_r",
          },
        },
      },
    },
  },
  source: {
    type: "XYZ",
    url: "https://api.earthsystemdatalab.net/api/tiles/hydrology/SM/{z}/{y}/{x}?crs=EPSG:3857&time=2022-06-15T00:00:00Z&vmin=0&vmax=1&cbar=plasma_r",
  },
};

export const STORIES_LAYER_N9_OMI_NO2 = {
  type: "Tile",
  properties: {
    id: "N9_OMI_trno2-COG",
    title: "Nitrogen Dioxide from OMI (Yearly)",
    layerControlExpand: true,
    layerControlToolsExpand: true,
    layerConfig: {
      type: "tileUrl",
      legend: {
        title: "NO2 [10^14 molecules/cm²]",
        scaleType: "continuous",
        rangeProperty: "colormap_name",
        domainProperties: ["vmin", "vmax"],
        displayUnitMultiplier: 1e-14,
      },
      schema: {
        type: "object",
        properties: {
          vminmax: {
            type: "object",
            title: "Value Range",
            format: "minmax",
            options: {
              displayUnitMultiplier: 1e-14,
            },
            properties: {
              vmin: {
                type: "number",
                format: "range",
                minimum: 0,
                default: 0,
                step: 2e13,
              },
              vmax: {
                type: "number",
                format: "range",
                maximum: 4.64e15,
                default: 3.7e15,
                step: 2e13,
              },
            },
          },
          rescale: {
            type: "string",
            template: "{{vminmax.vmin}},{{vminmax.vmax}}",
            watch: {
              vminmax: "vminmax",
            },
            options: {
              hidden: true,
            },
          },
          colormap_name: {
            type: "string",
            title: "Colormap",
            default: "magma",
            enum: ["magma", "viridis", "plasma"],
          },
        },
        required: ["vminmax"],
      },
    },
  },
  source: {
    type: "XYZ",
    url: "https://openveda.cloud/api/raster/cog/tiles/WebMercatorQuad/{z}/{x}/{y}?url=s3://veda-data-store/OMI_trno2-COG/OMI_trno2_0.10x0.10_2022_Col3_V4.tif&bidx=1&colormap_name=magma&rescale=0,37e14&resampling_method=nearest",
  },
};
