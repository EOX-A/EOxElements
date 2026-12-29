// Importing necessary modules, test cases, and enums
import "../src/main";
import "./_mockMap";
import {
  clickDiscardBtnTest,
  clickDrawBtnTest,
  copyGeoJsonEditorTest,
  loadDrawToolsTest,
  setDifferentFormats,
  setLayerId,
  featureListTest,
  measureTest,
  layerIdWithMeasure,
  drawUpdateEventTest,
  abortDrawingWithEscapeTest,
  stopDrawingMethodTest,
  removeFeatureTest,
  forwardFitView,
  selectFeaturesProgrammatically,
  selectFeaturesClearAndGeometryEdgeCases,
} from "./cases";

import { TEST_SELECTORS } from "../src/enums";

// Destructuring TEST_SELECTORS object
const { drawTools } = TEST_SELECTORS;

// Test suite for Drawtools
describe("Drawtools", () => {
  // Setting up the environment before each test
  beforeEach(() => {
    // Mounting mock-map and eox-drawtools elements
    cy.mount("<mock-map></mock-map>").as("mock-map");
    cy.mount(
      `<eox-drawtools show-editor import-features show-list for="mock-map"></eox-drawtools>`,
    ).as(drawTools);
  });

  // Test case to ensure the drawtools component loads successfully
  it("loads the drawtools", () => loadDrawToolsTest());

  // Test case to simulate clicking the draw button
  it("clicks the draw button", () => clickDrawBtnTest());

  // Test case to simulate clicking the discard button and clearing drawn features
  it("clicks the discard button and clears drawn features", () =>
    clickDiscardBtnTest());

  // Test case to check whether a valid geo-json present in the clipboard
  it("check valid geo-json present in the clipboard.", () =>
    copyGeoJsonEditorTest());
  // Test case to set the layer id and check if the draw button icon changes
  it("setting layer id changes draw btn icon", () => setLayerId());

  // Test case to check if the drawn features are emitted in different formats
  it("emits drawn features in different formats", () => setDifferentFormats());

  // Test case to render a list of features
  it("renders a list of features", () => featureListTest());

  // Test case to check area and line measurement
  it("checks area and line measurement", () => measureTest());

  // Test case to ensure layer-id works with measure
  it("ensures layer-id works with measure enabled", () => layerIdWithMeasure());

  // Test case to ensure drawupdate event is fired exactly once
  it("ensures drawupdate event is fired exactly once", () =>
    drawUpdateEventTest());

  // Test case to ensure drawing is aborted on Escape key
  it("aborts drawing on Escape key", () => abortDrawingWithEscapeTest());

  // Test case to ensure drawing is stopped programmatically
  it("stops drawing programmatically", () => stopDrawingMethodTest());

  // Test case to ensure features can be removed programmatically
  it("removes features programmatically", () => removeFeatureTest());

  it("forwards the fitView option to the map", () => forwardFitView());

  it("selects features programmatically from the target layer", () =>
    selectFeaturesProgrammatically());

  it("emits drawupdate when clearing selection and clones ol/Feature without getCoordinates", () =>
    selectFeaturesClearAndGeometryEdgeCases());
});
