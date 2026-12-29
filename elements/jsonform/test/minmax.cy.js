import "../src/main";
import {
  compactMinMaxLabelsTest,
  exactMinMaxValuesTest,
  offsetMinMaxGridTest,
  scaledMinMaxLabelsTest,
} from "./cases";

describe("JSONForm: raster range precision", () => {
  it(
    "preserves grid precision when the lower bound is finer than the step",
    offsetMinMaxGridTest,
  );
  it(
    "preserves off-grid defaults and programmatic values until the corresponding handle moves",
    exactMinMaxValuesTest,
  );
  it(
    "uses bounded positions and scales labels without scaling raw form values",
    scaledMinMaxLabelsTest,
  );
  it(
    "fits compact signed labels into a narrow panel without a display unit multiplier",
    compactMinMaxLabelsTest,
  );
});
