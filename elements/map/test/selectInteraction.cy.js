import "../src/main";
import "../src/plugins/globe/index";
import {
  addSelectInteractionVector,
  addSelectInteractionVectorTile,
  addSelectInteractionToExistingLayer,
  highlightByIdVectorLayer,
  highlightByIdVectorTileLayer,
  removeSelectInteractionLayer,
  removeSelectInteraction,
  removeSelectInteractionCleansUp,
  noDuplicateVectorLoad,
  testGlobeHighlightById,
  testGlobeClickSelection,
  testGlobeSelectEvent,
  testGlobeFitSelection,
  testGlobeFitAfterUrlChange,
} from "./cases/select/index.js";

const vectorTileInteraction = [
  {
    type: "select",
    options: {
      id: "selectInteraction",
      condition: "click",
      layer: {
        type: "VectorTile",
        properties: {
          id: "selectLayer",
        },
        source: {
          type: "VectorTile",
        },
        style: {
          "stroke-color": "chartreuse",
          "stroke-width": 5,
        },
      },
    },
  },
];

/**
 * Test suite for the EOX Map to test select interaction
 */
describe("select interaction on click", () => {
  /**
   * Test case to adds a select interaction to VectorTile layer
   */
  it("adds a select interaction to VectorTile layer", () =>
    addSelectInteractionVectorTile(vectorTileInteraction));

  /**
   * Test case to adds a select interaction to Vector layer
   */
  it("adds a select interaction to Vector layer", () =>
    addSelectInteractionVector());

  /**
   * Test case to add a selection to a layer that was initially created without a selection
   */
  it("adds a select interaction to an existing layer (without interaction)", () =>
    addSelectInteractionToExistingLayer());

  /**
   * Test case to highlight by ID (Vector Layer)
   */
  it("programmatically highlight by IDs (VectorLayer)", () =>
    highlightByIdVectorLayer());

  /**
   * Test case to highlight by ID (Vector Tile Layer)
   */
  it("programmatically highlight by IDs (VectorTileLayer)", () =>
    highlightByIdVectorTileLayer(vectorTileInteraction));

  /**
   * Test case to remove interaction by removing the layer
   */
  it("remove interaction with the layer", () => removeSelectInteractionLayer());

  /**
   * Test case to remove interaction
   */
  it("remove interaction", () => removeSelectInteraction());

  /**
   * Removing the layer must tear down the interaction's layer-group listener so
   * re-adding a same-id layer does not re-attach the dead select style layer
   */
  it("cleans up listeners so a re-added layer does not restore a stale highlight", () =>
    removeSelectInteractionCleansUp());

  /**
   * Adding a select interaction must not duplicate the vector source XHR
   */
  it("does not duplicate vector source XHR with select interaction", () =>
    noDuplicateVectorLoad());

  it("highlights globe vectors selected by id, as from a list", () =>
    testGlobeHighlightById());

  it("selects, replaces and clears features by clicking the globe", () =>
    testGlobeClickSelection());

  it("fires the same select events on the globe as in 2D", () =>
    testGlobeSelectEvent());

  it("zooms the globe to panned and fitted features", () =>
    testGlobeFitSelection());

  it("zooms the globe to features fitted after their url changed in 3D", () =>
    testGlobeFitAfterUrlChange());
});
