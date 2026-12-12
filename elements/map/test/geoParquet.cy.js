import "../src/main";
import "../src/plugins/advancedLayersAndSources/index";
import {
  loadGeoParquetLayer,
  streamGeoParquetFeatures,
} from "./cases/layer-type";

/**
 * Test suite for the EOX Map to load a layer with a GeoParquet source
 */
describe("GeoParquet Source", () => {
  /**
   * Test case to load a GeoParquet source
   */
  it("loads a GeoParquet source", () => loadGeoParquetLayer());

  /**
   * Test case to read a GeoParquet file with range requests, one row group at a time
   */
  it("streams features per row group with range requests", () =>
    streamGeoParquetFeatures());
});
