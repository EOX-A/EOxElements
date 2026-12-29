import "@eox/map";
import "@eox/drawtools";
import "@eox/jsonform";
import {
  preserveSpatialViewport,
  restoreGeojsonAndFeatureSelection,
} from "./cases";

describe("Jsonform spatial viewport", () => {
  it("keeps a linked map's viewport when loading and updating spatial values", () =>
    preserveSpatialViewport());

  it("restores geojson bounding-box, wkt, and selected layer features", () =>
    restoreGeojsonAndFeatureSelection());
});
