import "color-legend-element";
import "../src/main.js";
import {
  directLayerLegendMultiplierTest,
  directLayerLegendArrayMultiplierTest,
} from "./cases/index.js";

describe("LayerControl: direct layerLegend display multiplier", () => {
  it(
    "scales a single legend without changing the source or input",
    directLayerLegendMultiplierTest,
  );
  it(
    "scales each legend independently in an array",
    directLayerLegendArrayMultiplierTest,
  );
});
