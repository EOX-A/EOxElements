import { html } from "lit";

/**
 * Renders `GeoZarr` layer as `WebGLTile`, with a globe switcher and a band value tooltip
 *
 * @returns {object} The story configuration with arguments for the component.
 */
const GeoZarrLayerStory = {
  args: {
    center: [1363663, 5700582],
    controls: { GlobeSwitcher: {} },
    layers: [
      {
        type: "Tile",
        properties: {
          id: "customId",
        },
        source: {
          type: "OSM",
        },
      },
      {
        type: "WebGLTile",
        properties: {
          id: "sentinel-2-l2a",
          title: "Surface Reflectance",
        },
        source: {
          type: "GeoZarr",
          url: "https://s3.explorer.eopf.copernicus.eu/esa-zarr-sentinel-explorer-fra/tests-output/sentinel-2-l2a/S2C_MSIL2A_20260815T101021_N0512_R022_T32TQR_20260815T152913.zarr/measurements/reflectance",
          bands: ["b04", "b03", "b02"],
        },
        style: {
          gamma: 1.5,
          color: [
            "color",
            ["interpolate", ["linear"], ["band", 1], 0, 0, 0.5, 255],
            ["interpolate", ["linear"], ["band", 2], 0, 0, 0.5, 255],
            ["interpolate", ["linear"], ["band", 3], 0, 0, 0.5, 255],
          ],
        },
        interactions: [
          {
            type: "select",
            options: {
              id: "geozarrTooltipInteraction",
              condition: "pointermove",
            },
          },
        ],
      },
    ],
    zoom: 9,
    storyCodeBefore: `import "@eox/map/src/plugins/advancedLayersAndSources"
import "@eox/map/src/plugins/globe"`,
    storyAdditionalComponents: {
      "eox-map-tooltip": {
        storyImport: false,
        storySlot: true,
        // Bands are numbered from 1, in the order of the source's `bands`.
        // Other entries, such as the alpha band OpenLayers may add, are left out.
        propertyTransform: ({ key, value }) => {
          const name = { band1: "Red", band2: "Green", band3: "Blue" }[key];
          return name && { key: name, value: value.toFixed(4) };
        },
      },
    },
  },
  render: /** @param {Record<string, any>} args **/ (args) => html`
    <eox-map
      .center=${args.center}
      .controls=${args.controls}
      .layers=${args.layers}
      .zoom=${args.zoom}
    >
      <eox-map-tooltip
        .propertyTransform=${args.storyAdditionalComponents["eox-map-tooltip"]
          .propertyTransform}
      ></eox-map-tooltip>
    </eox-map>
  `,
};

export default GeoZarrLayerStory;
