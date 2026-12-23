import "../src/components/layer.js";
import { layerVisibilityExternalUpdateTest } from "./cases/index.js";

describe("Layercontrol visibility updates", () => {
  it(
    "updates checkboxes when layer visibility is changed outside the control",
    layerVisibilityExternalUpdateTest,
  );
});
