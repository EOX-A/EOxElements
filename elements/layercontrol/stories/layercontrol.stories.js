import {
  ExclusiveLayersStory,
  ExpandedLayersStory,
  HiddenLayersStory,
  LayerConfigStory,
  LayerStylesConfigStory,
  unstyledStory,
  OptionalLayersStory,
  PrimaryStory,
  ToolsStory,
  toolsAutoExpandStory,
  addExternalLayerStory,
  layerDatetimeStory,
  layerZoomStateStory,
  toolsAsListStory,
  layerLegendStory,
  layerLegendDynamicStory,
  layerColorStory,
  geozarrStory,
  geozarrMultibandStory,
} from ".";
import { scaledRasterLegendStory } from "./scaled-raster-legend.js";
import { directScaledLayerLegendStory } from "./direct-scaled-layer-legend.js";

export default {
  title: "Elements/eox-layercontrol",
  tags: ["autodocs"],
  component: "eox-layercontrol",
  parameters: {
    componentSubtitle: "Manage and configure OpenLayers map layers",
    layout: "centered",
  },
  argTypes: {
    tools: {
      control: { type: "multi-select" },
      options: [
        "info",
        "opacity",
        "config",
        "datetime",
        "legend",
        "sort",
        "remove",
      ],
    },
  },
};

/**
 * Basic usage of eox-layercontrol. It shows that also with a `for` attribute,
 * it automatically connects to the first `eox-map` it finds in the DOM.
 */
export const Primary = PrimaryStory;

/**
 * Demonstrates mutually exclusive layers. By setting the `layerControlExclusive` property on map layers, only one layer can be visualized at a time. Useful for toggling between base layers or other exclusive datasets. The example shows two layers, only one of which can be active at a time.
 */
export const ExclusiveLayers = ExclusiveLayersStory;

/**
 * Demonstrates optional layers. By setting the `layerControlOptional` property, layers are initially hidden from the main layer list and appear in a selection interface. Users can add optional layers to the list manually, and removing a layer returns it to the optional pool. This is useful for large datasets or overlays that should not clutter the main view.
 */
export const OptionalLayers = OptionalLayersStory;

/**
 * Shows how to pre-expand layers in the control. By setting the `layerControlExpand` property, the corresponding layer dropdown is opened by default, making its details and tools immediately visible. This is useful for highlighting important layers or groups.
 */
export const ExpandedLayers = ExpandedLayersStory;

/**
 * Demonstrates the use of layer tools. The layer control accepts a `tools` array, enabling extra functionalities such as info, opacity, config, datetime (time), legend, sort, and remove. This example shows how to configure and display these tools for each layer.
 * In the Controls panel, try toggling different combinations of tools to see how the layer control adapts.
 */
export const Tools = ToolsStory;

/**
 * Shows the config tool in action. The "config" tool reads settings from the `layerConfig` property and renders a form based on a provided JSON schema, allowing users to update source URL parameters and other settings. Requires the `@eox/jsonform` package for form rendering.
 * This example demonstrates `layerConfig.type: "tileUrl"` , with a top level special option `removeProperties` in the schema that describes a list of parameter keys whose initial tile URL values are dropped, so they are not carried over as start values into the form updates.
 */
export const LayerConfig = LayerConfigStory;

/**
 * Demonstrates layer style configuration. The "styles" tool allows users to modify layer appearance, such as color and opacity, using a dedicated interface. Useful for customizing the look and feel of map layers interactively.
 */
export const LayerStylesConfig = LayerStylesConfigStory;

/**
 * Shows how to modify layer time properties. By adding the "datetime" tool, users can interact with time-based layers, adjusting the current step, available values, and playback controls. The `layerDatetime` property passes configuration options to the time control.
 */
export const LayerDateTime = layerDatetimeStory;

/**
 * Demonstrates dynamic color legends for layers. The "legend" tool reads configuration from the `layerLegend` property and creates a color legend based on value ranges and domains. Supports partial configuration of the color-legend-element. Useful for visualizing data ranges and categories.
 */
export const LayerLegend = layerLegendStory;

/**
 * Demonstrates dynamic color legends that update when the layer configuration changes. Using `rangeProperty` and `domainProperties`, the legend reacts to slider changes and colormap selection. Also defines the property `colormapRegistry` on the LayerControl with externally supplied ranges for given colormap.
 */
export const LayerLegendDynamic = layerLegendDynamicStory;

/**
 * A dynamic legend and slider using the same display unit multiplier for NO2. The
 * rendered range starts at 0–37, while the underlying XYZ URL uses 0–3.7e15.
 * Move a handle to update the displayed legend without changing the tile units.
 */
export const ScaledRasterLegend = scaledRasterLegendStory;

/**
 * A direct OpenLayers `layerLegend` configuration with `displayUnitMultiplier: 1e-14`.
 * The displayed domain and ticks are 0–37, while the layer's tile URL still uses
 * `rescale=0,37e14`. Pass the raw `layer.get("layerLegend")` to the legend tool.
 */
export const DirectScaledLayerLegend = directScaledLayerLegendStory;

/**
 * Shows how to hide layers from the control. By setting the `layerControlHide` property, layers are excluded from the layer control UI but may still be rendered on the map. Useful for background or technical layers that should not be user-managed.
 */
export const HiddenLayers = HiddenLayersStory;

/**
 * Demonstrates adding external layers. The control can be configured to allow users to add WMS, XYZ, or import JSON layers dynamically. This example shows the interface for external layer addition and integration.
 */
export const AddExternalLayer = addExternalLayerStory;

/**
 * Shows zoom-based layer state. Layers can be configured with `minZoom` and `maxZoom` properties, and the control will indicate their visibility state based on the current map zoom. The color change state is visible when `showLayerZoomState` is enabled.
 */
export const LayerZoomState = layerZoomStateStory;

/**
 * Shows tools rendered as a list instead of tabs. By enabling the `toolsAsList` property, the tools section is displayed as a vertical list, which can be useful for compact or mobile layouts.
 */
export const ToolsAsList = toolsAsListStory;

/**
 * Demonstrates the `toolsAutoExpand` property. When enabled, toggling a layer's visibility automatically expands or collapses its tools section. Additionally, the manual tools toggle button is hidden, as the visibility checkbox takes over its role.
 */
export const ToolsAutoExpand = toolsAutoExpandStory;

/**
 * Demonstrates color swatches for layers. Shows how to define and display custom colors for layers, useful for thematic mapping and visual differentiation of datasets.
 */
export const ColoredLayers = layerColorStory;

/**
 * Demonstrates the unstyled version of the element. By setting the `unstyled` property, the layer control is rendered without default styles, allowing for custom styling and integration into different design systems.
 */
export const Unstyled = unstyledStory;

/**
 * Demonstrates multi-dimensional GeoZarr layer support in eox-layercontrol. Connects to zarr.json and GeoZarr dimensions to dynamically populate time controls, band/variable selection, and value ranges.
 *
 * When the store has a time axis, `eox-map` sets up the layer's `layerDatetime` (for the "datetime" tool) and `timeControlValues` (for `eox-timecontrol`) from it. Both properties follow the same rules:
 * - Not set: filled from the store's time axis.
 * - `false`: not set up.
 * - Set by the client: kept. A `timeControlValues` list stays as given. A `layerDatetime` object keeps its options, gets `controlValues` and `sliceMap` from the store, and opens the slice whose date matches `currentStep` exactly, otherwise the earliest slice.
 *
 * Updating a layer with the same `id` runs the time setup again only when the update changes the source, `layerDatetime` or `timeControlValues`. The current `currentStep` stays unless the update sets another one.
 *
 * The "datetime" tool shows once `layerDatetime` has `controlValues`.
 */
export const GeoZarr = geozarrStory;

/**
 * Demonstrates dynamic multi-band, multi-dimensional GeoZarr datacube controls with eox-layercontrol and eox-timecontrol.
 *
 * Visualizes the Sea Ice GeoZarr datacube in a polar stereographic projection (EPSG:6932).
 * Shows how selecting a band (e.g. Sea Surface Salinity, Floes Density, Sea Ice Thickness) dynamically switches
 * the active band, updates the layerConfig min and max ranges from the variable's valid_range (falling back to defaults when omitted),
 * and seamlessly updates the timeline in both eox-layercontrol and eox-timecontrol.
 *
 * ```html
 * <div style="display: flex; gap: 16px;">
 *   <eox-layercontrol for="eox-map#geozarr-multiband" tools='["datetime","config","opacity"]'></eox-layercontrol>
 *   <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
 *     <eox-map id="geozarr-multiband" projection="EPSG:6932"></eox-map>
 *     <eox-timecontrol for="eox-map#geozarr-multiband">
 *       <eox-timecontrol-date navigation="true"></eox-timecontrol-date>
 *       <eox-timecontrol-picker showDots="true" popup="true"></eox-timecontrol-picker>
 *       <eox-timecontrol-slider></eox-timecontrol-slider>
 *     </eox-timecontrol>
 *   </div>
 * </div>
 * ```
 */
export const GeoZarrMultiband = geozarrMultibandStory;
