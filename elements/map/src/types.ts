import type {
  OLBasicLayers,
  OLAdvancedLayers,
  OLBasicSources,
  OLAdvancedSources,
  OLAdvancedFormats,
} from "./layers";
export type DrawOptions = Omit<
  import("ol/interaction/Draw").Options,
  "type"
> & {
  id: string | number;
  type: "Point" | "LineString" | "Polygon" | "Circle" | "Box";
  modify?: boolean;
  active?: boolean;
  geometryFunction?: import("ol/interaction/Draw").GeometryFunction;
};

export type layerType = keyof OLBasicLayers | keyof OLAdvancedLayers;
export type sourceType = keyof OLBasicSources | keyof OLAdvancedSources;

export type VectorOrVectorTileLayer =
  | import("ol/layer").Vector
  | import("ol/layer").VectorTile;

export type AnyLayerWithSource =
  | import("ol/layer/Base").default
  | import("ol/layer/BaseImage").default<
      import("ol/source/Image").default,
      import("ol/renderer/canvas/ImageLayer").default
    >
  | import("ol/layer/Tile").default<import("ol/source/Tile").default>
  | VectorOrVectorTileLayer;

export type AnyLayer = AnyLayerWithSource | import("ol/layer/Group").default;

export type EOxInteraction = {
  active?: boolean;
  type: "draw" | "select" | "clusterExplode";
  options: DrawOptions | SelectOptions | { [key: string]: any };
};

export type EoxLayer = import("./layers").EoxLayer;
export type EoxLayers = import("./layers").EoxLayer[];

export type SelectLayer =
  | import("ol/layer/Vector").default
  | import("ol/layer/VectorTile").default
  | import("ol/layer/Tile").default
  | import("ol/layer/WebGLTile").default;

export type SelectLayerWithFeatures =
  | InstanceType<typeof import("ol/layer/VectorTile").default>
  | InstanceType<typeof import("ol/layer/Vector").default>;

export type SelectOptions = Omit<
  import("ol/interaction/Select").Options,
  "condition"
> & {
  id: string | number;
  idProperty?: string;
  condition: "click" | "pointermove";
  layer?: EoxLayer;
  style?: import("ol/style/flat.js").FlatStyleLike;
  overlay?: import("ol/Overlay").Options;
  /**
   * @property {boolean} [tooltip = true] if true, will display a tooltip when hovering over a feature.
   */
  tooltip?: boolean;
  active?: boolean;
  panIn?: boolean;
  modify?: boolean;
  type?: string;
  geometryFunction?: import("ol/interaction/Draw").GeometryFunction;
  cursor?: "string";
  atPixelOptions?: import("ol/Map").AtPixelOptions;
  coordinates?: boolean;
  projection?: {
    name: string;
    proj4_string: string;
  };
  precision?: number;
};

/**
 * Where a select interaction was triggered, in 2D or on the globe.
 */
export type SelectPointer = {
  /** Pixel in the map element. */
  pixel: number[];
  /** Coordinate in the view projection, if the pointer hit the ground. */
  coordinate?: import("ol/coordinate").Coordinate;
  /** The event that triggered the selection. */
  originalEvent: unknown;
};

export type ClusterExplodeOptions =
  import("ol/interaction/Interaction").InteractionOptions & {
    id: string | number;
    layer?: EoxLayer;
    style?: import("ol/style/flat.js").FlatStyleLike;
    active?: boolean;
    /**
     * @property {number} [maxZoom=20] maximum zoom level after which the cluster will always be exploded.
     */
    maxZoom?: number;
    atPixelOptions?: import("ol/Map").AtPixelOptions;
    fitOptions?: import("ol/View").FitOptions;
  };

export type ControlOptions = import("ol/control/Control").Options;

export type GeolocationOptions = import("ol/control/Control").Options & {
  /**
   * @property {import("ol/style/flat.js").FlatStyleLike} style style definition of the position feature.
   */
  style?: import("ol/style/flat.js").FlatStyleLike;
  /**
   * @property {boolean} centerWhenReady will pan the view to the user-location on the first position update.
   */
  centerWhenReady?: boolean;
  /**
   * @property {boolean} highAccuracy enables high accuracy of geolocator. Required for tracking the heading.
   */
  highAccuracy?: boolean;
  /**
   * @property {boolean} trackAccuracy tracks accuracy and displays it as a circle underneath the position feature.
   */
  trackAccuracy?: boolean;
  /**
   * @property {boolean} trackHeading tracks heading and sets it as 'heading'-property on the position feature.
   * "highAccuracy" must be set in order to track heading.
   */
  trackHeading?: boolean;
  /**
   * @property {string} buttonIcon image src of control element icon
   */
  buttonIcon?: string;
};

export type EOxClusterOptions = Omit<
  import("ol/source/Cluster").Options,
  "geometryFunction" | "createCluster"
>;

export type LoadingIndicatorType = "small" | "fullscreen";

export type LoadingIndicatorOptions = import("ol/control/Control").Options & {
  /**
   * @property {string} spinnerSvg svg to be used as spinner icon
   */
  spinnerSvg?: string;
  /**
   * @property {Number} opacity opacity, defaults to 1
   */
  opacity?: number;
  /**
   * @property {LoadingIndicatorType} type type of appearance. Small button style of fullscreen style. Defaults to button style.
   */
  type?: LoadingIndicatorType;
};

export type ControlType = keyof ControlDictionary;

type Override<T, V> = Omit<T, keyof V> & V;

export type EOxControlPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "center-left"
  | "center-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type EOxControlLayoutOptions = {
  position?: EOxControlPosition;
  orientation?: "horizontal" | "vertical";
};

export type ControlDictionary = {
  Zoom?: ConstructorParameters<typeof import("ol/control/Zoom").default>[0] &
    EOxControlLayoutOptions;
  ScaleLine?: ConstructorParameters<
    typeof import("ol/control/ScaleLine").default
  >[0] &
    EOxControlLayoutOptions;
  Rotate?: ConstructorParameters<
    typeof import("ol/control/Rotate").default
  >[0] &
    EOxControlLayoutOptions;
  FullScreen?: ConstructorParameters<
    typeof import("ol/control/FullScreen").default
  >[0] &
    EOxControlLayoutOptions;
  ZoomSlider?: ConstructorParameters<
    typeof import("ol/control/ZoomSlider").default
  >[0] &
    EOxControlLayoutOptions;
  Attribution?: ConstructorParameters<
    typeof import("ol/control/Attribution").default
  >[0] &
    EOxControlLayoutOptions;
  OverviewMap?: Override<
    ConstructorParameters<typeof import("ol/control/OverviewMap").default>[0],
    { layers?: EoxLayer[] | AnyLayer[] }
  > &
    EOxControlLayoutOptions;
  ZoomToExtent?: ConstructorParameters<
    typeof import("ol/control/ZoomToExtent").default
  >[0] &
    EOxControlLayoutOptions;
  MousePosition?: ConstructorParameters<
    typeof import("ol/control/MousePosition").default
  >[0] &
    EOxControlLayoutOptions;
  GlobeSwitcher?: ConstructorParameters<
    typeof import("./controls/GlobeSwitcher").GlobeSwitcher
  >[0] &
    EOxControlLayoutOptions;
  Geolocation?: ConstructorParameters<
    typeof import("./controls/geo-location").default
  >[0] &
    EOxControlLayoutOptions;
  LoadingIndicator?: ConstructorParameters<
    typeof import("./controls/loading-indicator").default
  >[0] &
    EOxControlLayoutOptions;
};

export type AttributionLike =
  | import("ol/source/Source").AttributionLike
  | string
  | Array<string>;
export type ProjectionLike = import("ol/proj").ProjectionLike;

export type FlatGeoBufOptions = {
  url: string | string[];
  attributions?: import("ol/source/Source").AttributionLike;
  wrapX?: boolean;
  projection?: ProjectionLike;
};

export type GeoParquetOptions = {
  /** URL of the GeoParquet file (WKB-encoded geometries). Read with HTTP range requests, one row group at a time; servers without range support send the whole file once. With a bbox covering column (GeoParquet 1.1), the 2D map reads only the row groups and rows in view. */
  url: string;
  attributions?: import("ol/source/Source").AttributionLike;
  wrapX?: boolean;
  /** Projection of the geometries; overrides the CRS in the file's "geo" metadata (default: EPSG:4326). */
  projection?: ProjectionLike;
};

export type ShapefileOptions = {
  /** URL of the `.shp` file. The `.shx`, `.dbf`, `.prj` and `.cpg` files are loaded from the same location. The whole file is read at once. */
  url: string;
  attributions?: import("ol/source/Source").AttributionLike;
  wrapX?: boolean;
  /** Projection of the coordinates; overrides the `.prj` file (default without `.prj`: EPSG:4326). */
  projection?: ProjectionLike;
};

export type WMTSCapabilitiesOptions = {
  url: string;
  layer: string;
  attributions?: import("ol/source/Source").AttributionLike;
  attributionsCollapsible?: boolean;
  cacheSize?: number;
  crossOrigin?: null | string;
  interpolate?: boolean;
  projection?: ProjectionLike;
  transition?: number;
  key?: string;
  tilePixelRatio?: number;
  zDirection?: number;
  wrapX?: boolean;
  dimensions: object;
  version: string;
};

export type HTMLElementEvent<T extends HTMLElement> = Event & {
  target: T;
};

export type EOxAnimationOptions = import("ol/View").AnimationOptions &
  import("ol/View").FitOptions;

/**
 * Configuration for the globe projection.
 */
export type GlobeConfig = {
  /**
   * Option for whether or not there will be terrain on the globe projection.
   * Defaults to false.
   */
  terrain?: boolean;
  /**
   * Whether use high level of details or not.
   * Defaults to false.
   */
  useHighLOD?: boolean;
  /**
   * Whether to draw an atmosphere around the globe.
   * Defaults to false.
   */
  atmosphere?: boolean;
  /**
   * Stars around the globe: `true` for the default star map, or the image
   * URLs of six cube faces. Applies when the globe is created.
   * Default star map: Solar System Scope, CC BY 4.0.
   * Defaults to false.
   * @see https://www.solarsystemscope.com/textures/
   */
  stars?: boolean | GlobeStarFaces;
};

/**
 * Image URLs of the six cube faces of a sky box, named by the axis they face.
 */
export type GlobeStarFaces = {
  px: string;
  nx: string;
  py: string;
  ny: string;
  pz: string;
  nz: string;
};

export type ConfigObject = {
  controls: ControlDictionary;
  layers: EoxLayers;
  view: {
    center: Array<number>;
    zoom: number;
    zoomExtent?: import("ol/extent").Extent;
    projection?: ProjectionLike;
    minZoom?: number;
    maxZoom?: number;
  };
  preventScroll: boolean;
  animationOptions?: EOxAnimationOptions;
};

declare global {
  interface Window {
    eoxMapAdvancedOlFormats: OLAdvancedFormats;
    eoxMapAdvancedOlLayers: OLAdvancedLayers;
    eoxMapAdvancedOlSources: OLAdvancedSources;
    eoxMapGlobe: {
      create: typeof import("./plugins/globe/index").create;
      refresh: typeof import("./plugins/globe/openglobus").refreshGlobe;
      enable: typeof import("./plugins/globe/openglobus").enableGlobe;
      disable: typeof import("./plugins/globe/openglobus").disableGlobe;
      flyToState: typeof import("./plugins/globe/openglobus").flyGlobeToState;
      setTerrain: typeof import("./plugins/globe/openglobus").setGlobeTerrain;
      getLonLatExtent: typeof import("./plugins/globe/view-extent").getGlobeLonLatExtent;
      connectSynchronization: typeof import("./plugins/globe/lifecycle").connectGlobeSynchronization;
      disconnectSynchronization: typeof import("./plugins/globe/lifecycle").disconnectGlobeSynchronization;
      getViewForExtent: typeof import("./plugins/globe/openglobus").getGlobeViewForExtent;
      getLayerFeatures: typeof import("./plugins/globe/openglobus").getGlobeLayerFeatures;
      highlightEntitiesById: typeof import("./plugins/globe/select").highlightGlobeEntitiesById;
      placeTooltip: typeof import("./plugins/globe/select").placeGlobeTooltip;
      hideTooltip: typeof import("./plugins/globe/select").hideGlobeTooltip;
      getMapFeature: typeof import("./plugins/globe/select").getMapFeature;
    };
  }
}
