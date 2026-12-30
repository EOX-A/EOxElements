// Exported test methods

export { default as addSelectInteraction } from "./add-select-interaction";
export { default as selectAfterReArrangingLayers } from "./select-after-re-arranging-layers";
export { default as clearHoverHighlightOnPointerLeave } from "./clear-hover-highlight-on-pointer-leave";
export { default as displayTooltip } from "./display-tooltip";
export { default as displayCustomTooltip } from "./display-custom-tooltip";
export { default as disableTooltip } from "./disable-tooltip";
export { default as displayTooltipOneLayerVisible } from "./display-tooltip-one-layer-visible";
export {
  default as displayTooltipOnWMS,
  displayTooltipOnWMSFeatureWithoutXSS,
  displayTooltipOnWMSNullProperties,
} from "./display-wms-getFeatureInfo-tooltip";
export { default as displayTooltipCogWithCustomTooltip } from "./display-cog-tooltip-custom";
export {
  testGlobeHoverSelection,
  testGlobeHoverLayerStyle,
} from "./globe-hover.js";
