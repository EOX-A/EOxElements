import "color-legend-element";
import "@eox/jsonform";
import "../src/main";
import { rasterRangeRoundTripTest } from "./cases";

describe("LayerControl: raster range round trip", () => {
  it("displays CO2 in ppm while keeping exact tile values through edits and reopening", () => {
    rasterRangeRoundTripTest({
      raw: "0.000408,0.000419",
      min: 0.000408,
      max: 0.000419,
      bound: 0.0006285,
      step: 0.00001,
      displayUnitMultiplier: 1e6,
      movedMin: 0.0004,
      key: "ArrowLeft",
      displayRange: [408, 419],
      movedDisplayMin: 400,
    });
  });

  it("projects scientific NO2 values only for slider labels and the rendered legend", () => {
    rasterRangeRoundTripTest({
      raw: "0,37e14",
      min: 0,
      max: 3.7e15,
      bound: 5.55e15,
      step: 1,
      displayUnitMultiplier: 1e-14,
      movedMin: 5.55e12,
      displayRange: [0, 37],
      movedDisplayMin: 0.0555,
    });
  });
});
