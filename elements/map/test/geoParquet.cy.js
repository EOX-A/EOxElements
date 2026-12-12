import "../src/main";
import "../src/plugins/advancedLayersAndSources/index";
import {
  loadGeoParquetLayer,
  streamGeoParquetFeatures,
  loadGeoParquetInView,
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

  /**
   * Test case to read only the rows in view of a file with a bbox covering column
   */
  it("reads only the rows in view with a bbox covering", () =>
    loadGeoParquetInView());
});
