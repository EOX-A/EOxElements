import { STORIES_LAYER_TERRAIN_LIGHT } from "../src/enums";
import { STORIES_LAYER_N9_OMI_NO2 } from "../src/enums/stories";
import { layerLegendDynamicStory } from "./layer-legend-dynamic.js";

const { args } = layerLegendDynamicStory;

export const scaledRasterLegendStory = {
  ...layerLegendDynamicStory,
  args: {
    ...args,
    additionalComponents: {
      "eox-map": {
        ...args.additionalComponents["eox-map"],
        center: [0, 0],
        zoom: 1,
        layers: [STORIES_LAYER_TERRAIN_LIGHT, STORIES_LAYER_N9_OMI_NO2],
        id: "scaled-raster-legend",
      },
    },
    for: "eox-map#scaled-raster-legend",
  },
};
