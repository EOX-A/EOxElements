import { html } from "lit";
import "color-legend-element";
import COLORMAPS from "../src/enums/stories/assets/colormaps.json";
import {
  STORIES_LAYER_N9_OMI_NO2,
  STORIES_LAYERCONTROL_STYLE,
  STORIES_MAP_STYLE,
  STORIES_LAYER_TERRAIN_LIGHT,
} from "../src/enums";

export const scaledRasterLegendStory = {
  args: {
    additionalComponents: {
      "eox-map": {
        center: [0, 0],
        zoom: 1,
        style: STORIES_MAP_STYLE,
        layers: [STORIES_LAYER_TERRAIN_LIGHT, STORIES_LAYER_N9_OMI_NO2],
        id: "scaled-raster-legend",
      },
    },
    style: STORIES_LAYERCONTROL_STYLE,
    colormapRegistry: COLORMAPS,
    tools: ["legend", "config"],
    for: "eox-map#scaled-raster-legend",
  },
  render: (args) => html`
    <eox-layercontrol
      .tools=${args.tools}
      for=${args.for}
      .style=${args.style}
      .colormapRegistry=${args.colormapRegistry}
    ></eox-layercontrol>
    <hr />
    <eox-map
      id=${args.additionalComponents["eox-map"].id}
      .center=${args.additionalComponents["eox-map"].center}
      .zoom=${args.additionalComponents["eox-map"].zoom}
      .style=${args.additionalComponents["eox-map"].style}
      .layers=${args.additionalComponents["eox-map"].layers}
    ></eox-map>
  `,
};

export default scaledRasterLegendStory;
