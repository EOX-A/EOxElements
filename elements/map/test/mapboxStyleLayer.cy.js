import "../src/plugins/advancedLayersAndSources/index";
import "../src/main";
import { loadMapboxStyleLayer, loadMapboxStyle4326 } from "./cases/layer-type";

/**
 * Test suite for the EOX Map to load a mapbox-style layer
 */
describe("layers", () => {
  /**
   * Test case to load a mapbox-style layer
   */
  it("loads a mapbox-style Layer", () => loadMapboxStyleLayer());

  /**
   * Test case to load a mapbox-style layer in EPSG:4326 with WorldCRS84Quad tileGrid
   */
  it("loads a mapbox-style Layer in EPSG:4326", () => loadMapboxStyle4326());
});
