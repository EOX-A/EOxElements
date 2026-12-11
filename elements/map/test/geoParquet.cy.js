import "../src/main";
import "../src/plugins/advancedLayersAndSources/index";
import { loadGeoParquetLayer } from "./cases/layer-type";

/**
 * Test suite for the EOX Map to load a layer with a GeoParquet source
 */
describe("GeoParquet Source", () => {
  /**
   * Test case to load a GeoParquet source
   */
  it("loads a GeoParquet source", () => loadGeoParquetLayer());
});
