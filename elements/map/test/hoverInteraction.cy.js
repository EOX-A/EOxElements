import "../src/main";
import "../src/plugins/globe/index";
import {
  addSelectInteraction,
  selectAfterReArrangingLayers,
  clearHoverHighlightOnPointerLeave,
  testGlobeHoverSelection,
  testGlobeHoverLayerStyle,
} from "./cases/hover/index.js";

/**
 * Test suite for the EOX Map to test hover interaction
 */
describe("select interaction with hover", () => {
  /**
   * Test case to add select interaction in EOx Map
   */
  it("adds a select interaction", () => addSelectInteraction());

  /**
   * Test case to check select interaction work after layers re-arranging
   */
  it("working selection after re-arranging layers", () =>
    selectAfterReArrangingLayers());

  /**
   * Test case that the hover highlight clears when the pointer leaves the map
   */
  it("clears the hover highlight when the pointer leaves the map", () =>
    clearHoverHighlightOnPointerLeave());

  it("highlights the hovered feature on the globe and clears it on leave", () =>
    testGlobeHoverSelection());

  it("highlights with the style of a custom select layer on the globe", () =>
    testGlobeHoverLayerStyle());
});
