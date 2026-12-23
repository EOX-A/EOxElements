import "../src/main";
import "../src/plugins/advancedLayersAndSources/index";
import {
  flatGeoBufLayer,
  flatGeoBufLayerCombined,
  testFlatGeoBufPolarLogic,
  streamFlatGeoBufFeatures,
} from "./cases/layer-type";

/**
 * Test suite for the EOX Map to load a layer with a  FlatGeoBuf source
 */
describe("FlatGeoBuf Source", () => {
  /**
   * Test case to load flatgeobuf source
   */
  it("loads a FlatGeoBuf source", () => flatGeoBufLayer());

  /**
   * Test case to verify polar and antimeridian logic
   */
  it("correctly calculates bbox for polar and antimeridian crossings", () =>
    testFlatGeoBufPolarLogic());

  /**
   * Test case to stream the whole file in batches, e.g. for the globe
   */
  it("streams all features in batches", () => streamFlatGeoBufFeatures());
});

/**
 * Test suite for the EOX Map to load a layer with a FlatGeoBuf source with two urls
 */
describe("FlatGeoBuf Source with url array", () => {
  /**
   * Test case to load flatgeobuf source with two urls
   */
  it("loads a FlatGeoBuf source with two urls", () =>
    flatGeoBufLayerCombined());
});
