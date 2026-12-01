// Exported test methods

export {
  selectSubscriptionLifecycle,
  selectDeferredSubscriptionCleanup,
} from "./subscription-lifecycle.js";

export { default as addSelectInteractionVectorTile } from "./add-select-interaction-vector-tile";
export { default as addSelectInteractionVector } from "./add-select-interaction-vector";
export { default as addSelectInteractionToExistingLayer } from "./add-select-interaction-to-existing-layer";
export { default as highlightByIdVectorLayer } from "./highlight-by-id-vector-layer";
export { default as highlightByIdVectorTileLayer } from "./highlight-by-id-vector-tile-layer";
export { default as removeSelectInteraction } from "./remove-select-interaction";
export { default as removeSelectInteractionLayer } from "./remove-select-interaction-layer";
export { default as removeSelectInteractionCleansUp } from "./remove-select-interaction-cleanup";
export { default as noDuplicateVectorLoad } from "./no-duplicate-vector-load";
export { testGlobeHighlightById } from "./globe-highlight-by-id.js";
export { testGlobeClickSelection } from "./globe-click.js";
export { testGlobeSelectEvent } from "./globe-select-event.js";
export { testGlobeSelectRemove } from "./globe-remove.js";
export { testGlobeFitSelection } from "./globe-fit.js";
