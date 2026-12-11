import "../src/main";
import "../src/plugins/advancedLayersAndSources/index";
import { loadShapefileLayer } from "./cases/layer-type";

/**
 * Test suite for the EOX Map to load a layer with a Shapefile source
 */
describe("Shapefile Source", () => {
  /**
   * Test case to load a Shapefile source, reprojected with its `.prj`
   */
  it("loads a Shapefile source", () => loadShapefileLayer());
});
