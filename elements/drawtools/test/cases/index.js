// Exported test methods

export { default as clickDiscardBtnTest } from "./click-discard-btn"; // Test for clicking the discard button
export { default as clickDrawBtnTest } from "./click-draw-btn"; // Test for clicking the draw button
export { default as loadDrawToolsTest } from "./load-drawtool"; // Test for loading the drawtools component
export { default as copyGeoJsonEditorTest } from "./copy-geo-json-editor"; // Test to check whether a valid geo-json present in the clipboard
export { default as setLayerId } from "./set-layer-id"; // Test to set the layer id and check if the draw button icon changes
export { default as setDifferentFormats } from "./set-different-formats"; // Test if the drawn features are emitted in different formats
export { default as featureListTest } from "./feature-list";
export { default as measureTest } from "./measure";
export { default as layerIdWithMeasure } from "./layer-id-with-measure";
export { default as drawUpdateEventTest } from "./drawupdate-event";
export { default as abortDrawingWithEscapeTest } from "./abort-drawing-with-escape";
export { default as stopDrawingMethodTest } from "./stop-drawing-method";
export { default as removeFeatureTest } from "./remove-feature";
export { default as forwardFitView } from "./forward-fit-view";
export {
  default as selectFeaturesProgrammatically,
  selectFeaturesClearAndGeometryEdgeCases,
} from "./select-features";
