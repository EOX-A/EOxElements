// Global import of eox-elements in .storybook/preview.js!
import { html } from "lit";
import {
  PrimaryStory,
  VectorLayerStory,
  VectorLayerInlineGeojsonStory,
  VectorTileLayerStory,
  WMSLayerStory,
  WMTSCapabilitiesLayerStory,
  WMTSTileGridStory,
  StaticImageLayerStory,
  STACLayerStory,
  MapboxStyleLayerStory,
  MapboxStyle4326Story,
  GeoTIFFLayerStory,
  GeoZarrLayerStory,
  GroupLayerStory,
  ControlsStory,
  ControlsLayoutStory,
  GeolocationStory,
  StandardLoadingIndicatorStory,
  CustomFullScreenLoadingIndicatorStory,
  HoverSelectStory,
  ClickSelectStory,
  ClusterExplodeStory,
  TooltipStory,
  TooltipWithPropertyTransformStory,
  HighlightFeaturesAndAnimateStory,
  MapSyncStory,
  ABCompareStory,
  ConfigObjectStory,
  ProjectionStory,
  AnimationsStory,
  PreventScrollStory,
  FlatGeoBufStory,
  FlatGeoBufStoryMultipleUrls,
  FlatGeoBufGlobeStory,
  GeoParquetStory,
  ShapefileStory,
  CustomTooltipStory,
  GetFeatureInfoTooltipStory,
  CoordinatesCustomTooltipsStory,
  HelperMethodsStory,
  GlobeStory,
} from "./index.js";

export default {
  title: "Elements/eox-map",
  tags: ["autodocs"],
  component: "eox-map",
  render: /** @param {Object.<string, unknown>} args **/ (args) => html`
    <style>
      #story--elements-eox-map--primary--primary-inner eox-map {
        height: 300px;
      }
    </style>
    <eox-map
      .center=${args.center}
      .controls=${args.controls}
      .layers=${args.layers}
      .projection=${args.projection}
      .zoom=${args.zoom}
      .globeConfig=${args.globeConfig}
    ></eox-map>
  `,
};

/**
 * Basic map rendered using `eox-map` configuration
 *
 * This renders a map centered on Austria (`lon` of `15`, and `lat` of `48`), with a `zoom` of `7`. The `layers` property allows creating one or multiple layers, in this case it is creating one layer of type `Tile` (analog to OpenLayers `Tile` layer), with a source of type `OSM`(analog to Openlayers `OSM` source).
 *
 * Note that `properties.id` has been set. It is strongly recommended to always set a `properties.id` so that `eox-map` can perform smart layer updates (in essence, checking if the layer type is compatible, then keep it and switch out the source, or replacing the entire layer if the id is the same, or discarding the layer if the id is not present any longer after a property update).
 *
 * The `properties` passed in this object are passed along to the OpenLayers layer, so they are available there via the `get("<property>")` syntax, e.g. `eoxMap.map.getLayers().getArray()[0].get("id")`. `eox-map` also offers a helper function to get a layer by id: `eoxMap.getLayerById("<id>")`; this helper function also works recursively, so it finds layers inside groups as well.
 *
 * Notice that the `eox-map` DOM element has a property `map` which stores a reference to the actual OpenLayers map instance, so one could do e.g. `eoxMap.map.getView().getCenter()`, and other native OpenLayers things.
 */
export const Primary = PrimaryStory;

/**
 * Instead of passing each property individually, one can also pass a `config` property:
 * Note two things here: when using the `config` property, then `center` and `zoom` are nested inside the `view` property. Secondly, this example includes `controls`: by passing `Zoom: {}` this enables the OpenLayers `Zoom` control, without any options (which could be passed inside the object).
* `config` supports the following properties:
*
* ```ts
* export type ConfigObject = {
*   controls: ControlDictionary;
*   layers: EoxLayers;
*   view: {
*     center: Array<number>;
*     zoom: number;
*     zoomExtent?: import("ol/extent").Extent;
*     projection?: ProjectionLike;
*     minZoom?: number;
*     maxZoom?: number;
*   };
*   preventScroll: boolean;
*   animationOptions?: EOxAnimationOptions;
* };
* ```
*
* ```ts
* export type ControlDictionary = {
*   Zoom?: ConstructorParameters<typeof import("ol/control/Zoom").default>[0];
*   ScaleLine?: ConstructorParameters<
*     typeof import("ol/control/ScaleLine").default
*   >[0];
*   Rotate?: ConstructorParameters<typeof import("ol/control/Rotate").default>[0];
*   FullScreen?: ConstructorParameters<
*     typeof import("ol/control/FullScreen").default
*   >[0];
*   ZoomSlider?: ConstructorParameters<
*     typeof import("ol/control/ZoomSlider").default
*   >[0];
*   Attribution?: ConstructorParameters<
*     typeof import("ol/control/Attribution").default
*   >[0];
*   OverviewMap?: Override<
*     ConstructorParameters<typeof import("ol/control/OverviewMap").default>[0],
*     { layers?: EoxLayer[] | AnyLayer[] }
*   >;
*   ZoomToExtent?: ConstructorParameters<
*     typeof import("ol/control/ZoomToExtent").default
*   >[0];
*   MousePosition?: ConstructorParameters<
*     typeof import("ol/control/MousePosition").default
*   >[0];
*   Geolocation?: ConstructorParameters<
*     typeof import("./controls/geo-location").default
*   >[0];
*   LoadingIndicator?: ConstructorParameters<
*     typeof import("./controls/loading-indicator").default
*   >[0];
* };
```

```ts
export type ProjectionLike = import("ol/proj").ProjectionLike;
```

```ts
export type EOxAnimationOptions = import("ol/View").AnimationOptions &
  import("ol/View").FitOptions;
```
 */
export const ConfigObject = ConfigObjectStory;

/**
 * Basic vector layer map rendered using `GeoJSON`
 * This example also shows how to pass multiple layers (two objects in the layers array).
 * Notice that no zoom or center are set; they default to center `[0, 0]` and `zoom`of `0`.
 */
export const VectorLayer = VectorLayerStory;

/**
 * Vector layer with inline GeoJSON features.
 * This demonstrates the convenience of passing GeoJSON features directly in the source definition,
 * which are automatically parsed and transformed into the map projection.
 */
export const VectorLayerInlineGeojson = VectorLayerInlineGeojsonStory;

/**
 * Basic vector layer map rendered using `MVT` tiles
 */
export const VectorTileLayer = VectorTileLayerStory;

/**
 * Renders WMS layer using geo-server
 */
export const WMSLayer = WMSLayerStory;

/**
 * Renders `WMTSCapabilities` layer and fetches the provided capabilities url
 */
export const WMTSCapabilitiesLayer = WMTSCapabilitiesLayerStory;

/**
 * Renders `FlatGeoBuf` layer
 */
export const FlatGeoBuf = FlatGeoBufStory;

/**
 * Renders `FlatGeoBuf` layer
 */
export const FlatGeoBufTwoUrls = FlatGeoBufStoryMultipleUrls;

/**
 * Renders a `FlatGeoBuf` layer natively on the 3D globe (`projection: "globe"`).
 *
 * On the globe, features intersecting the visible 3D bounding box are fetched on demand via HTTP range requests
 * (respecting `minZoom` and `maxZoom`) and drawn as OpenGlobus vector entities styled from the layer `style`,
 * instead of downloading the entire file at once or rasterizing into tiles. Select interactions work in 3D as in 2D.
 * FlatGeoBuf features carry no id of their own, so the select interaction uses `idProperty` to match features between 2D and 3D.
 * Use the globe switcher to toggle between 2D and 3D.
 *
 * ```js
 * import "@eox/map";
 * import "@eox/map/src/plugins/advancedLayersAndSources";
 * import "@eox/map/src/plugins/globe";
 *
 * const eoxMap = document.querySelector("eox-map");
 * eoxMap.projection = "globe";
 * eoxMap.controls = { GlobeSwitcher: {} };
 * eoxMap.layers = [
 *   {
 *     type: "Vector",
 *     properties: { id: "countries" },
 *     source: {
 *       type: "FlatGeoBuf",
 *       url: "https://flatgeobuf.org/test/data/countries.fgb",
 *     },
 *     style: { "stroke-color": "#004170", "fill-color": "rgba(0, 65, 112, 0.3)" },
 *     interactions: [
 *       {
 *         type: "select",
 *         options: { id: "selectCountry", condition: "click", idProperty: "id" },
 *       },
 *     ],
 *   },
 *   { type: "Tile", properties: { id: "osm" }, source: { type: "OSM" } },
 * ];
 * ```
 */
export const FlatGeoBufGlobe = FlatGeoBufGlobeStory;

/**
 * Renders a `GeoParquet` layer, in 2D and natively on the 3D globe (use the globe switcher to toggle).
 *
 * The `GeoParquet` source reads a [GeoParquet](https://geoparquet.org) file with WKB-encoded geometries
 * (read with [hyparquet](https://github.com/hyparam/hyparquet)). The file is read with HTTP range requests, one row
 * group at a time, and the features of each row group are shown as soon as it is read, in 2D and on the globe. Fetched
 * bytes are shared by the 2D map and the globe, so each row group is downloaded once. Servers without range support
 * send the whole file once instead. For files with a `bbox` covering column (GeoParquet 1.1), the 2D map reads only the
 * rows in view, and row groups outside it are skipped by their bbox statistics without being downloaded; this pays off
 * for spatially sorted files with several row groups. The data projection is taken from the file's `geo` metadata (unknown EPSG codes are
 * looked up automatically) and can be overridden with `projection`. Feature ids are `<url>_<row index>`, so select
 * interactions match the same feature in 2D and 3D. 64-bit integer columns are converted to numbers.
 *
 * ```js
 * import "@eox/map";
 * import "@eox/map/src/plugins/advancedLayersAndSources";
 * import "@eox/map/src/plugins/globe"; // only needed for the 3D globe
 *
 * const eoxMap = document.querySelector("eox-map");
 * eoxMap.controls = { GlobeSwitcher: {} };
 * eoxMap.layers = [
 *   {
 *     type: "Vector",
 *     properties: { id: "countries" },
 *     source: {
 *       type: "GeoParquet",
 *       url: "https://raw.githubusercontent.com/opengeospatial/geoparquet/main/examples/example.parquet",
 *     },
 *     style: { "stroke-color": "#004170", "fill-color": "rgba(0, 65, 112, 0.3)" },
 *     interactions: [
 *       { type: "select", options: { id: "selectCountry", condition: "click" } },
 *     ],
 *   },
 *   { type: "Tile", properties: { id: "osm" }, source: { type: "OSM" } },
 * ];
 * ```
 */
export const GeoParquet = GeoParquetStory;

/**
 * Renders a `Shapefile` layer, in 2D and natively on the 3D globe (use the globe switcher to toggle).
 *
 * The `Shapefile` source reads an ESRI Shapefile with [loaders.gl](https://loaders.gl/docs/modules/shapefile/api-reference/shapefile-loader).
 * `url` points to the `.shp` file; the `.shx` (index), `.dbf` (attributes), `.prj` (projection) and `.cpg` (attribute encoding)
 * files are loaded from the same location. The whole file is fetched once, and its features are reused by the 2D map and the globe.
 * Coordinates are reprojected from the projection in the `.prj` file (EPSG:4326 without one), which can be overridden with `projection`.
 * Feature ids are `<url>_<index>`, so select interactions match the same feature in 2D and 3D.
 *
 * ```js
 * import "@eox/map";
 * import "@eox/map/src/plugins/advancedLayersAndSources";
 * import "@eox/map/src/plugins/globe"; // only needed for the 3D globe
 *
 * const eoxMap = document.querySelector("eox-map");
 * eoxMap.controls = { GlobeSwitcher: {} };
 * eoxMap.layers = [
 *   {
 *     type: "Vector",
 *     properties: { id: "countries" },
 *     source: {
 *       type: "Shapefile",
 *       url: "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/110m_cultural/ne_110m_admin_0_countries.shp",
 *     },
 *     style: { "stroke-color": "#004170", "fill-color": "rgba(0, 65, 112, 0.3)" },
 *     interactions: [
 *       { type: "select", options: { id: "selectCountry", condition: "click" } },
 *     ],
 *   },
 *   { type: "Tile", properties: { id: "osm" }, source: { type: "OSM" } },
 * ];
 * ```
 */
export const Shapefile = ShapefileStory;

/**
 * Renders `WMTSCapabilities` layer and fetches the provided capabilities url
 */
export const WMTSTileGrid = WMTSTileGridStory;

/**
 * Renders a static image layer
 */
export const StaticImage = StaticImageLayerStory;

/**
 * Renders STAC Layer using STAC url json.
 */
export const STACLayer = STACLayerStory;

/**
 * Renders a Layer Composition using Mapbox Styles.
 *
 * A layer of type `MapboxStyle` can take any Mapbox-Style object or URL to an Mapbox-Style document.
 * The `mapboxStyle` property and the `applyOptions` property of the EOxLayer are mapped to `style`- and `options`-property of `apply` of `ol-mapbox-style` respectively.
 * (compare https://openlayers.org/ol-mapbox-style/functions/apply.html)
 */
export const MapboxStyleLayer = MapboxStyleLayerStory;

/**
 * Renders a `MapboxStyle` vector tile layer in `EPSG:4326` (`WorldCRS84Quad`).
 * `eox-map` automatically inherits the map projection and aligns tile grids to `WorldCRS84Quad`.
 */
export const MapboxStyleLayer4326 = MapboxStyle4326Story;

/**
 * Renders `GeoTIFF` layer as `WebGLTile`
 */
export const GeoTIFFLayer = GeoTIFFLayerStory;

/**
 * Renders `GeoZarr` layer as `WebGLTile`
 */
export const GeoZarrLayer = GeoZarrLayerStory;

/**
 * Renders `Group` layer which contains multiple layers in a group
 */
export const GroupLayer = GroupLayerStory;

/**
 * Renders different `Controls` for the `eox-map` using control config.
 *
 * ### Controls Layout Grid Diagram
 * Standard map controls are placed within a 3x3 layout grid overlaid on the map.
 * Custom HTML elements can be cleanly slotted into any of these regions via named slots:
 *
 * ```
 * +-----------------+-------------------+-----------------+
 * |    top-left     |    top-center     |    top-right    |
 * +-----------------+-------------------+-----------------+
 * |   center-left   |         .         |  center-right   |
 * +-----------------+-------------------+-----------------+
 * |   bottom-left   |   bottom-center   |  bottom-right   |
 * +-----------------+-------------------+-----------------+
 * ```
 *
 * ### Default Positions for Built-In Controls
 * When not explicitly configured, standard controls are placed as follows:
 * - `Zoom`, `ZoomSlider`, `Geolocation`: **`top-left`** (vertical orientation)
 * - `FullScreen`, `GlobeSwitcher`: **`top-right`** (vertical orientation)
 * - `OverviewMap`, `ScaleLine`, `MousePosition`, `LoadingIndicator`: **`bottom-left`**
 * - `Attribution`: **`bottom-right`**
 *
 * ### ⚠️ Overlay Collision Warning & Guidelines
 * Standard controls are rendered in specific layout regions (such as `top-left`, `top-right`, `bottom-left`, `bottom-right`).
 * When creating custom overlays, floating panels, legends, or sidebars, **do not use absolute-positioned elements** directly over map corners. This will overlap and obscure native controls like Zoom, Geolocation, or Attribution.
 *
 * **Best Practices for Developers, Agents, & Integrations:**
 * 1. **Query Active Controls:** Query the map's current `controls` property first to identify which regions already have native controls configured.
 * 2. **Avoid Corner Overlaying:** If a region already contains active controls, avoid placing custom absolute panels there, or move your overlays to unoccupied regions.
 * 3. **Consistent Theme Styling:** Custom floating panels should style their buttons and containers with CSS custom variables (such as `--map-control-size`, `--map-controls-bg`, and `--map-controls-box-shadow`) to maintain uniform appearance with standard controls.
 */
export const Controls = ControlsStory;

/**
 * Renders different `Controls` for the `eox-map` using layout API with `position`, `target` and `orientation` options, and demonstrates how to slot in custom HTML elements as controls in the different regions.
 *
 * You can customize the position, grouping, and orientation of map controls.
 * By combining `position`, `target` and `orientation` (`horizontal`|`vertical`), you
 * can flexibly lay out controls to match your UI needs.
 * Custom controls can also be passed directly to the map via `<slot>`s targeted
 * to specific regions (e.g. `<div slot="top-right">...</div>`).
 *
 * ### Controls Layout Grid Diagram
 * Custom components can be cleanly appended into any of these regions alongside native controls:
 *
 * ```
 * +-----------------+-------------------+-----------------+
 * |    top-left     |    top-center     |    top-right    |
 * +-----------------+-------------------+-----------------+
 * |   center-left   |         .         |  center-right   |
 * +-----------------+-------------------+-----------------+
 * |   bottom-left   |   bottom-center   |  bottom-right   |
 * +-----------------+-------------------+-----------------+
 * ```
 *
 * ### ⚠️ Overlay Collision Warning & Guidelines
 * Standard controls occupy distinct areas in the control overlay (e.g. `top-left` for `Zoom`, `top-right` for `FullScreen`, `bottom-left` for `ScaleLine`, `bottom-right` for `Attribution`).
 * Placing absolute floating elements on top of these regions will break UI usability.
 *
 * **How to cleanly integrate custom tools:**
 * 1. **Prefer Custom Slots:** Always inject custom buttons/panels directly into layout regions using slot attributes (e.g., `<button slot="top-right">...`). Custom items in slots automatically participate in the layout's flex flow, nesting nicely alongside native controls without overlapping them.
 * 2. **Check Control Setup:** Retrieve `map.controls` first to see which native tools are active, ensuring your custom additions respect already populated areas.
 * 3. **Follow Responsive Breakpoints:** Listen to the map's `resize` event to dynamically alter controls and adjust sizing parameters like `--map-control-size` and padding for small touch screens.
 *
 * **Mobile Support**: The \`eox-map\` component emits a \`resize\` event with the width and height
 * of its container. Developers can leverage this event to modify the controls object being passed down,
 * and adjust CSS sizing properties (like \`--map-control-size\`) on the fly to support narrow screens.
 */
export const ControlsLayout = ControlsLayoutStory;

/**
 * Renders Geolocation Control in `eox-map`
 */
export const Geolocation = GeolocationStory;

/**
 * A simple, unobtrusive loading indicator in the bottom left that appears any time when the map is loading.
 */
export const StandardLoadingIndicator = StandardLoadingIndicatorStory;

/**
 * Loading Indicators can also be centered over the entire map by setting the option `type` to `'fullscreen'`, adapting the opacity is adviced when doing so.
 */
export const CustomFullScreenLoadingIndicator =
  CustomFullScreenLoadingIndicatorStory;

/**
 * Renders `eox-map` with `Hover` interaction
 */
export const HoverSelect = HoverSelectStory;

/**
 * Renders `eox-map` with `Click` interaction
 */
export const ClickSelect = ClickSelectStory;

/**
 * Renders `eox-map` with `Cluster-Explode` interaction
 */
export const ClusterExplode = ClusterExplodeStory;

/**
 * `eox-map` offers a built-in tooltip, which needs to be placed inside the default slot:
 * ```
 * <eox-map [...]>
 *   <eox-map-tooltip></eox-map-tooltip>
 * </eox-map>
 * ```
 * The tooltip feature supports Vector, VectorTile, WebGLTile, and (wms) Tile layers.
 * when hovering or clicking a feature, the tooltip will be updated with the feature properties.
 * This renders a list of all feature properties of the currently selected feature.
 * Note that if multiple interactions are registered (e.g. `pointermove` and `singleclick`),
 * the `pointermove` interaction will have higher priority for the tooltip.
 */
export const Tooltip = TooltipStory;

/** * The `eox-map` tooltip can also be used to display information about a feature in a (wms) Tile layers on click
 */
export const GetFeatureInfoTooltip = GetFeatureInfoTooltipStory;

/**
 * The rendering of feature properties inside the tooltip can be transformed
 * by passing a `propertyTransform` function to the tooltip element which applies to each property in the rendering loop:
 * ```
 * <eox-map [...]>
 *   <eox-map-tooltip
 *     .propertyTransform=${({key, value}, feature) => key.includes("COLOR") ? { key: key.toLowerCase(), value }}
 *   ></eox-map-tooltip>
 * </eox-map>
 * ```
 *
 * The first argument are `key` and `value` of the current feature property; this object needs to be
 * returned in order to render the property in the list.
 * Additionally, the entire feature is passed as a second argument, for cases of more advanced property
 * transformation in which needs access to the entire feature.
 */
export const TooltipWithPropertyTransform = TooltipWithPropertyTransformStory;

/**
 * Instead of the built-in `eox-map-tooltip`, it is possible to use any other (custom) element as tooltip by setting the `is` attribute:
 * ```
 * <eox-map [...]>
 *   <custom-element is="eox-map-tooltip"></custom-element>
 * </eox-map>
 * ```
 *
 * This custom tooltip is updated each time a feature is selected by setting its `feature` property; it can also be updated manually by e.g. hooking into the `@select` event.
 */
export const CustomTooltip = CustomTooltipStory;

/** * The `eox-map` tooltip can also be used to display information about a COG's pixel.
 * The tooltip will then display the bands values of the hovered/clicked feature.
 * The tooltip can also provide coordinates of the clicked/selected pixel, it will show it in WGS84 by default.
 * The coordinates can be transformed to any other projection by setting the `projection` property of the tooltip.
 * The displayed coordinates decimal places can be set via the `precision` property.
 */
export const CoordinatesCustomTooltips = CoordinatesCustomTooltipsStory;

/**
 * Select interactions offer a `highlightById` method, with which vector features can be programmatically selected via their id property.
 * It expects an array with a list of ids to be selected.
 * Optionally, passing a second argument allows to set the [`fitOptions`](https://openlayers.org/en/latest/apidoc/module-ol_View.html#~FitOptions),
 * adding view animation to the selection.
 */
export const HighlightFeaturesAndAnimate = HighlightFeaturesAndAnimateStory;

/**
 * Sync the views of two maps using the `sync` attribute (e.g. `sync="eox-map#a"`).
 */
export const MapSync = MapSyncStory;

/**
 * To compare two maps, wrap them in an `<eox-map-compare>` element and assign them to the slot `first` and `second`.
 * Also use the `sync` attribute so both move their view together.
 *
 * `eox-map-compare` also takes a `value` property (0 - 100) which determines the position of the comparison slider;
 * and an `enabled` attribute, which can be either `"first"` (only left map visible), `"second"` (only second map visible)
 * or `undefined` (default, both visible).
 *
 * In the Controls panel, try changing the `enabled` attribute to `"first"` or `"second"` and see how only one map is visible.
 */
export const ABCompare = ABCompareStory;

/**
 * The projection of the view can be changed via the `projection`-attribute/property.
 * Out-of-the-box the projections EPSG:3857 (default) and EPSG:4326 (geographic coordinates)
 * are included, additional projections can be used by registering them via the `registerProjection` or
 * `registerProjectionFromCode` helper functions beforehand.
 * In the Controls panel, try changing the projection from the default `EPSG:3857` to `EPSG:4326` and see
 * how the map instantly updates.
 */
export const Projection = ProjectionStory;

/**
 * changing the properties `zoom`, `center` or `zoomExtent` will trigger animations, if the
 * `animationOptions`-property is set.
 * animation options for `zoom` or `center`: https://openlayers.org/en/latest/apidoc/module-ol_View.html#~AnimationOptions
 * animation options for `zoomExtent`: https://openlayers.org/en/latest/apidoc/module-ol_View.html#~FitOptions
 * In the Controls panel, try changing the `zoom` or `center` properties and see how the map animates to the new view.
 */
export const Animations = AnimationsStory;

/**
 * By setting the `prevent-scroll` attribute or by setting `preventScroll` property to `true` (either on the element or within the config object),
 * the map doesnt mouse-scroll (on desktop) or drag-touch (on tab/mobile). Pressing the platform modifier key (ctrl/cmd) will enable scrolling.
 * Useful for maps embedded in scrollable websites.
 */
export const PreventScroll = PreventScrollStory;

/**
 * The `eox-map` offers a number of maprelated and map-unrelated helper methods. The map-related ones directly affect (or read from) the
 * map state, whereas the unrelated ones are general helper methods.
 *
 * In this story, an example for each helper method is shown - please refer to the console to read the outputs.
 */
export const HelperMethods = HelperMethodsStory;

/**
 * Basic Globe rendered using `projection: "globe"`, and OpenGlobus as globe renderer.
 * When the projection of the view is set to "globe", the map will be rendered as a 3D globe.
 * The `globeConfig` property allows to configure the globe, e.g. setting `terrain` to `true` to enable terrain rendering,
 * `useHighLOD` to `true` for higher level of detail, `atmosphere` to `true` to draw an atmosphere, or `stars` to `true` (or six cube face image URLs, as in this example) to draw stars around the globe (star map: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0).
 * ( Geotiff, Vector, WMS/WMTS) layers are supported natively in OpenGlobus, for these layer types, interaction configuration is also possible in the globe (click, pointermove).
 * This example renders a globe centered on Austria, with 2 layers: an XYZ tile layer as base layer, and a Cloud Optimized GeoTiff (COG) layer on top.
 * Both XYZ and COG layers are rendered natively in the OpenGlobus. For other layer types, the globe will fallback to OpenLayers rendering.
 * The tooltip is displayed when hovering over COG on the globe.
 */
export const Globe = GlobeStory;
