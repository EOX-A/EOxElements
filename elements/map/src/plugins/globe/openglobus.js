import {
  Globe as OgGlobe,
  LonLat,
  Vec3,
  CanvasTiles,
  XYZ,
  WMS,
  GeoTIFFLayer,
  OpenStreetMap,
  Vector,
  Entity,
  GlobusRgbTerrain,
  EmptyTerrain,
  Extent as OgExtent,
  Quat,
  utils,
} from "@openglobus/og";
import { asArray } from "ol/color.js";
import { getFontParameters } from "ol/css.js";
import Icon from "ol/style/Icon.js";
import GeoJSON from "ol/format/GeoJSON.js";
import {
  OG_FONTS_SRC,
  LABEL_ALIGN,
  TRANSPARENT,
  DEFAULT_STROKE_COLOR,
  MIN_PICKABLE_ALPHA,
  OG_GEOMETRY_TYPES,
  GEOMETRY_STYLE_SETTERS,
  OL_ALPHA_VALID,
} from "../../enums/index.js";
import {
  distributeTileToIdealMap,
  clearPoolQueue,
  disposeMapPool,
  syncGeoZarrPoolLayer,
} from "./methods.js";
import {
  transform,
  transformExtent,
  isGeoZarrLayer,
} from "../../helpers/index.js";
import cancelAnimation from "../../helpers/cancel-animation.js";
import OSM from "ol/source/OSM.js";
import XYZ_ol from "ol/source/XYZ.js";
import WMS_ol from "ol/source/TileWMS.js";
import UrlTile from "ol/source/UrlTile.js";
import Vector_ol from "ol/source/Vector.js";
import GeoTIFF_ol from "ol/source/GeoTIFF.js";
import BaseTileLayer from "ol/layer/BaseTile.js";
import FullScreen from "ol/control/FullScreen";
import { unByKey } from "ol/Observable";
import { getLayerById } from "../../helpers/layer.js";
import { translateOLColorExpression } from "./colorScale.js";
import { disposeGlobeSynchronization } from "./lifecycle.js";
import { createStarsSkyBox } from "./stars.js";
import { getGlobeLonLatExtent } from "./view-extent.js";
import {
  attachGlobeSelect,
  mountGlobeTooltip,
  mountGlobeSelection,
  unmountGlobeTooltip,
  reapplyGlobeHighlight,
  highlightGlobeEntitiesById,
} from "./select.js";

/** @typedef {import("./types").ExtendedOLLayer} ExtendedOLLayer */

/**
 * The OL feature behind each globe entity, to highlight and select it.
 * @type {WeakMap<Entity, import("ol/Feature").default>}
 */
export const entityFeatures = new WeakMap();

/**
 * All features of a globe vector layer, also those a style hides, to rebuild on style changes.
 * @type {WeakMap<Vector, import("ol/Feature").default[]>}
 */
const layerFeatures = new WeakMap();

/** @type {WeakMap<import("ol/DataTile").ImageLike, string>} */
const imageDataURLs = new WeakMap();

/**
 * Creates the og entities of an OL feature in EPSG:4326; og draws points only as billboards.
 *
 * @param {import("ol/Feature").default} feature - OL feature in EPSG:4326.
 * @param {import("ol/style/Style").StyleFunction} styleFunction - The layer's style function.
 * @returns {Entity[]} One entity per point, or one per line/polygon; none when nothing is styled.
 */
export function createGlobeEntities(feature, styleFunction) {
  const style = translateOLStyleExpressions(styleFunction, feature);
  const { geometry, billboard, label } = style;
  const olGeometry = /** @type {import("ol/geom/SimpleGeometry").default} */ (
    feature.getGeometry()
  );
  const type = olGeometry.getType();
  const properties = { ...feature.getProperties() };
  delete properties[feature.getGeometryName()];

  /** @type {Entity[]} */
  let entities = [];
  if (!hasEntityParts(type, style)) return entities;
  if (type === "Point" || type === "MultiPoint") {
    const points =
      type === "Point"
        ? [olGeometry.getCoordinates()]
        : olGeometry.getCoordinates();
    entities = points.map(
      (lonlat) => new Entity({ lonlat, billboard, label, properties }),
    );
  } else {
    entities = [
      new Entity({
        properties,
        geometry: {
          type: OG_GEOMETRY_TYPES[type],
          coordinates: olGeometry.getCoordinates(),
          style: {
            fillColor: geometry?.fillColor ?? TRANSPARENT,
            lineColor: geometry?.lineColor ?? TRANSPARENT,
            lineWidth: geometry?.lineWidth,
          },
        },
        ...(label && { lonlat: labelPoint(olGeometry), label }),
      }),
    ];
  }
  entities.forEach((entity) => entityFeatures.set(entity, feature));
  return entities;
}

/**
 * Restyles the entities of a globe vector layer in place
 *
 * @param {Entity[]} entities - Current entities of the layer.
 * @param {import("ol/Feature").default[]} features - All features of the layer.
 * @param {import("ol/style/Style").StyleFunction | undefined} styleFunction - The layer's style function.
 * @returns {boolean} False when the style shows, hides or reshapes entities, which needs a rebuild.
 */
export function restyleGlobeEntities(entities, features, styleFunction) {
  const styles = new Map(
    features.map((feature) => [
      feature,
      translateOLStyleExpressions(styleFunction, feature),
    ]),
  );
  const shown = new Set(entities.map((entity) => entityFeatures.get(entity)));
  const sameEntities =
    features.every(
      (feature) =>
        shown.has(feature) ===
        hasEntityParts(feature.getGeometry().getType(), styles.get(feature)),
    ) &&
    entities.every((entity) => {
      const { billboard, label } = styles.get(entityFeatures.get(entity));
      const pointImage = !entity.geometry && billboard;
      return (
        !!entity.billboard === !!pointImage &&
        (!pointImage || entity.billboard.getScale() === pointImage.scale) &&
        !!entity.label === !!label
      );
    });
  if (!sameEntities) return false;

  entities.forEach((entity) => {
    const { geometry, billboard, label } = styles.get(
      entityFeatures.get(entity),
    );
    if (entity.geometry) {
      const geometryStyle = {
        fillColor: TRANSPARENT,
        lineColor: TRANSPARENT,
        ...geometry,
      };
      Object.entries(geometryStyle).forEach(([key, value]) => {
        if (value === undefined) return;
        entity.geometry[GEOMETRY_STYLE_SETTERS[key]](
          typeof value === "number" ? value : utils.createColorRGBA(value),
        );
      });
    }
    if (entity.billboard) {
      // Same images reuse the og atlas entry instead of reloading.
      if (entity.billboard.getSrc() !== billboard.src) {
        entity.billboard.setSize(...(billboard.size ?? [0, 0]));
        entity.billboard.setSrc(billboard.src);
      } else if (billboard.size) {
        entity.billboard.setSize(...billboard.size);
      }
      entity.billboard.setColor(...billboard.color);
      entity.billboard.setOffset(...billboard.offset);
      entity.billboard.setRotation(billboard.rotation);
    }
    if (label) {
      entity.label.setText(label.text);
      entity.label.setSize(label.size);
      entity.label.setColor(...label.color);
      entity.label.setOutline(label.outline ?? 0);
      if (label.outlineColor)
        entity.label.setOutlineColor(...label.outlineColor);
      entity.label.setAlign(label.align);
      entity.label.setOffset(...label.offset);
      entity.label.setRotation(label.rotation);
    }
    reapplyGlobeHighlight(entity);
  });
  return true;
}

/**
 * Whether a feature of this geometry type gets globe entities with this style.
 *
 * @param {string} type - OL geometry type.
 * @param {import("./types").GlobeEntityStyle} style - Translated style.
 * @returns {boolean}
 */
function hasEntityParts(type, { geometry, billboard, label }) {
  if (type === "Point" || type === "MultiPoint") return !!(billboard || label);
  return !!(OG_GEOMETRY_TYPES[type] && (geometry || label));
}

/**
 * Translates the style OL resolves for a feature, as in 2D, into OpenGlobus entity options.
 *
 * @param {import("ol/style/Style").StyleFunction} styleFunction - The layer's or select interaction's style function.
 * @param {import("ol/Feature").default} feature - The feature to style.
 * @returns {import("./types").GlobeEntityStyle} The geometry, billboard and label options.
 */
export function translateOLStyleExpressions(styleFunction, feature) {
  /** @type {import("./types").GlobeEntityStyle} */
  const ogStyle = {};
  // Later styles are drawn on top in 2D, so their defined values win.
  for (const style of [].concat(styleFunction?.(feature, 1) ?? [])) {
    const geometry = geometryOptions(style);
    const billboard = billboardOptions(style.getImage());
    const label = labelOptions(style.getText());
    if (geometry) ogStyle.geometry = { ...ogStyle.geometry, ...geometry };
    if (billboard) ogStyle.billboard = billboard;
    if (label) ogStyle.label = label;
  }
  return ogStyle;
}

export const setupGlobeSync = (EOxMap, globus) => {
  const { planet } = globus;
  const map = EOxMap.map;
  const onGlobeMove = () => {
    // Let a running view animation (e.g. panIn) drive the globe.
    if (map.getView().getAnimating()) return;
    const cam = planet.camera;

    const centerCartesian = planet.getCartesianFromPixelEllipsoid(
      planet.renderer.handler.getCenter(),
    );
    if (!centerCartesian) {
      return;
    }

    const lonLat = planet.ellipsoid.cartesianToLonLat(centerCartesian);
    const zoomFactor = EOxMap.globeConfig?.useHighLOD ? 1 : 2;
    const zoom =
      Math.log2(21050000 / cam.eye.distance(centerCartesian)) + zoomFactor;
    const center = transform(
      [lonLat.lon, lonLat.lat],
      "EPSG:4326",
      map.getView().getProjection().getCode(),
    );
    const local = planet
      .getFrameRotation(centerCartesian)
      .conjugate()
      .inverse()
      .mul(cam.getRotation());
    // og's Euler angles move the heading into roll near straight down, so read the axes.
    const right = local.mulVec3(new Vec3(1, 0, 0));
    const back = local.mulVec3(new Vec3(0, 0, 1));
    const rotation = -Math.atan2(right.z, right.x);
    EOxMap._isSyncing = true;
    map.getView().setCenter(center);
    map.getView().setZoom(zoom);
    // OL has no tilt; synced globes read it from the shared view.
    const pitch = Math.atan2(-back.y, back.z * right.x - back.x * right.z);
    // The frame is undefined exactly at a pole.
    if (!Number.isNaN(pitch)) map.getView().set("pitch", pitch);
    if (!Number.isNaN(rotation) && rotation !== map.getView().getRotation()) {
      map.getView().setRotation(rotation);
    }

    EOxMap._isSyncing = false;
  };

  const updateGlobeCamera = () => {
    // A programmatic flight owns the camera; setLonLat would stop it.
    if (EOxMap._isSyncing || globus.planet.camera.isFlying()) {
      return;
    }
    const view = map.getView();
    const center = view.getCenter();
    const resolution = view.getResolution();
    // const rotation = view.getRotation();
    // const pitch = view.get("pitch") || -90;

    if (!center || resolution === undefined) {
      return;
    }

    const lonLatCenter = transform(
      center,
      view.getProjection().getCode(),
      "EPSG:4326",
    );

    let currZoom = EOxMap.map.getView().getZoom() - 1;
    if (!EOxMap.globeConfig?.useHighLOD) {
      currZoom = currZoom - 1;
    }

    const groundHeight = 21050000 / Math.pow(2, currZoom);

    EOxMap._isSyncing = true;
    globus.planet.camera.setLonLat(
      new LonLat(lonLatCenter[0], lonLatCenter[1], groundHeight),
      new LonLat(lonLatCenter[0], lonLatCenter[1], 0),
      Vec3.NORTH,
    );

    const pitch = view.get("pitch");
    const rotation = view.getRotation();
    if (pitch !== undefined || rotation) {
      // Keep the shared tilt and heading, looking at the view center.
      const { camera, ellipsoid } = globus.planet;
      const target = ellipsoid.lonLatToCartesian(
        new LonLat(lonLatCenter[0], lonLatCenter[1], 0),
      );
      const tilt = pitch ?? -Math.PI / 2;
      const orientation = new Quat().setPitchYawRoll(
        tilt,
        -rotation,
        0,
        globus.planet.getFrameRotation(target),
      );
      const eye = target.add(
        orientation.mulVec3(new Vec3(0, 0, 1)).scaleTo(groundHeight),
      );
      camera.set(eye, target, orientation.mulVec3(new Vec3(0, 1, 0)));
      camera.update();
    }

    EOxMap._isSyncing = false;
  };

  const startMove = () => {
    // Only attach the listener if we are not in the middle of a programmatic update
    if (!EOxMap._isSyncing) {
      // The user takes over from a running view animation, e.g. a fit.
      cancelAnimation(map.getView());
      planet.renderer.events.on("draw", onGlobeMove);
    }
  };

  const endMove = () => {
    planet.renderer.events.off("draw", onGlobeMove);
    // Once movement is finished, we can stop listening for the 'moveend' event.
    planet.camera.events.off("moveend", endMove);
  };

  // Debounced function to detach the move listener after mouse wheel scrolling stops.
  const debouncedEndMove = debounce(endMove, 250);

  const onMouseWheel = () => {
    if (!EOxMap._isSyncing) {
      // Attach the listener for immediate feedback during scroll
      startMove();
      // Reset the timer to detach the listener when scrolling stops
      debouncedEndMove();
    }
  };

  const onMouseUp = () => {
    // When the mouse is released, we don't stop the sync immediately.
    // Instead, we wait for the camera to completely stop moving (including inertia).
    planet.camera.events.on("moveend", endMove);
    // Keep a view animation the click started, e.g. panIn.
    if (!map.getView().getAnimating()) onMouseWheel();
  };

  // Attach listeners for events that signify the start of a user interaction
  planet.renderer.events.on("ldown", startMove);
  planet.renderer.events.on("rdown", startMove);
  planet.renderer.events.on("mdown", startMove);
  planet.renderer.events.on("touchstart", startMove);

  // Attach listeners for events that signify the end of a user interaction
  planet.renderer.events.on("lup", onMouseUp);
  planet.renderer.events.on("rup", onMouseUp);
  planet.renderer.events.on("mup", onMouseUp);
  planet.renderer.events.on("touchend", onMouseUp);

  // Handle mouse wheel separately to use debouncing
  planet.renderer.events.on("mousewheel", onMouseWheel);

  const viewListeners = [
    "change:center",
    "change:resolution",
    "change:rotation",
    "change:pitch",
  ];
  let currentView = map.getView();
  const attachViewListeners = (view) => {
    view.on(viewListeners, updateGlobeCamera);
  };
  const detachViewListeners = (view) => {
    view.un(viewListeners, updateGlobeCamera);
  };

  attachViewListeners(currentView);
  const viewChangeHandler = () => {
    detachViewListeners(currentView);
    currentView = map.getView();
    attachViewListeners(currentView);
    // A shared view (`sync`) may already be elsewhere.
    updateGlobeCamera();
  };
  map.on("change:view", viewChangeHandler);

  // Store for cleanup
  globus._startMove = startMove;
  globus._endMove = endMove;
  globus._onMouseUp = onMouseUp;
  globus._onGlobeMove = onGlobeMove;
  globus._updateGlobeCamera = updateGlobeCamera;
  globus._viewChangeHandler = viewChangeHandler;
  globus._detachViewListeners = detachViewListeners;
  globus._onMouseWheel = onMouseWheel; // Store for cleanup
};

/**
 * Reads the og geometry style from the fill and stroke of an OL style.
 *
 * @param {import("ol/style/Style").default} style - Resolved OL style.
 * @returns {import("./types").GlobeEntityStyle["geometry"]} The geometry style, if the style has a fill or stroke.
 */
function geometryOptions(style) {
  const fill = style.getFill();
  const stroke = style.getStroke();
  if (!fill && !stroke) return undefined;
  const width = stroke?.getWidth() ?? 1;
  const [r, g, b, a] = normalizeColor(fill?.getColor());
  // Only set keys, so merged styles keep earlier fills or strokes.
  return {
    // OL hit-detects transparent fills; og only picks visible pixels.
    ...(fill && { fillColor: [r, g, b, Math.max(a, MIN_PICKABLE_ALPHA)] }),
    ...(stroke && {
      // og draws width 0 as 3, so hide the line by its colour.
      lineColor: normalizeColor(
        width ? (stroke.getColor() ?? DEFAULT_STROKE_COLOR) : undefined,
      ),
      lineWidth: width,
    }),
  };
}

/**
 * Reads og billboard options from an OL image style (icon, circle or shape).
 *
 * @param {import("ol/style/Image").default | null} image - Resolved OL image style.
 * @returns {import("./types").GlobeEntityStyle["billboard"]} The billboard options, if the style has an image.
 */
function billboardOptions(image) {
  if (!image) return undefined;
  const tint = image instanceof Icon && image.getColor();
  const [r, g, b, a] = tint ? normalizeColor(tint) : [1, 1, 1, 1];
  return {
    // og only loads images by src, so circles and shapes become data URLs.
    src:
      image instanceof Icon ? image.getSrc() : imageDataURL(image.getImage(1)),
    // og keeps the first image size, so give it when the image changes.
    size: /** @type {[number, number]} */ (image.getSize() ?? undefined),
    scale: image.getScaleArray()[0],
    offset: /** @type {[number, number]} */ (image.getDisplacement()),
    rotation: image.getRotation(),
    color: [r, g, b, a * image.getOpacity()],
  };
}

/**
 * Reads og label options from an OL text style.
 *
 * @param {import("ol/style/Text").default | null} text - Resolved OL text style.
 * @returns {import("./types").GlobeEntityStyle["label"]} The label options, if the style has a text.
 */
function labelOptions(text) {
  const value = text?.getText();
  if (!value) return undefined;
  const font = getFontParameters(text.getFont() ?? "10px sans-serif");
  return {
    // Rich text alternates text and font.
    text: Array.isArray(value)
      ? value.filter((_, i) => i % 2 === 0).join("")
      : value,
    size: (parseFloat(font?.size) || 10) * text.getScaleArray()[0],
    color: normalizeColor(text.getFill()?.getColor()),
    outline: text.getStroke()?.getWidth(),
    outlineColor: normalizeColor(text.getStroke()?.getColor()),
    align: LABEL_ALIGN[text.getTextAlign()] ?? "center",
    // og offsets point up, OL offsets point down.
    offset: [text.getOffsetX(), -text.getOffsetY()],
    rotation: text.getRotation(),
  };
}

/**
 * Copies an OL symbol image to a data URL; OL may hold it as an ImageBitmap, which has no `toDataURL`.
 *
 * @param {import("ol/DataTile").ImageLike} image - OL symbol image.
 * @returns {string} The PNG data URL.
 */
function imageDataURL(image) {
  // OL reuses one image per symbol style, so encode it once.
  if (!imageDataURLs.has(image)) {
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext("2d").drawImage(image, 0, 0);
    imageDataURLs.set(image, canvas.toDataURL());
  }
  return imageDataURLs.get(image);
}

/**
 * Where OL places a label on a line or polygon.
 *
 * @param {any} geometry - OL line or polygon geometry.
 * @returns {[number, number]} The label lon/lat.
 */
function labelPoint(geometry) {
  switch (geometry.getType()) {
    case "Polygon":
      return geometry.getInteriorPoint().getCoordinates().slice(0, 2);
    case "MultiPolygon":
      return geometry.getInteriorPoints().getCoordinates()[0].slice(0, 2);
    case "LineString":
      return geometry.getCoordinateAt(0.5);
    default:
      return geometry.getLineString(0).getCoordinateAt(0.5);
  }
}

/**
 * Normalizes an OL colour to RGBA in 0..1; og parses neither 8-digit hex nor 0-255 arrays.
 *
 * @param {any} color - OL colour, colour-like or pattern.
 * @returns {import("./types").RGBA} The RGBA colour, transparent for missing colours and patterns.
 */
function normalizeColor(color) {
  if (typeof color !== "string" && !Array.isArray(color)) return TRANSPARENT;
  const [r, g, b, a = 1] = asArray(color);
  return [r / 255, g / 255, b / 255, a];
}

export const createGlobe = ({ EOxMap, target, mapPool }) => {
  const globus = new OgGlobe({
    target,
    layers: EOxMap.getFlatLayersArray(EOxMap.map.getLayers().getArray())
      .filter((l) => l.get("type") !== "Group")
      .map((l) => createGlobusLayer(l, mapPool, EOxMap))
      .filter((l) => l !== undefined),
    sun: { active: false },
    atmosphereEnabled: !!EOxMap.globeConfig?.atmosphere,
    ...(EOxMap.globeConfig?.stars && {
      skybox: createStarsSkyBox(EOxMap.globeConfig.stars),
    }),
    transparentBackground: true,
    terrain: EOxMap.globeConfig?.terrain
      ? new GlobusRgbTerrain()
      : new EmptyTerrain(), // Use EOxMap's globeConfig.terrain property
    resourcesSrc: "https://cdn.jsdelivr.net/npm/@openglobus/og@0.27.21/lib/res",
    fontsSrc: OG_FONTS_SRC,
  });
  let currZoom = EOxMap.map.getView().getZoom() - 1;
  if (!EOxMap.globeConfig?.useHighLOD) {
    globus.planet.quadTreeStrategy.setLodSize(512);
    currZoom = currZoom - 1;
  }

  const height = 21050000 / Math.pow(2, currZoom);
  const center = EOxMap.map.getView().getCenter();
  const newCenter = transform(
    center,
    EOxMap.map.getView().getProjection().getCode(),
    "EPSG:4326",
  );
  globus.planet.camera.setLonLat(
    new LonLat(newCenter[0], newCenter[1], height),
    new LonLat(newCenter[0], newCenter[1], 0),
    Vec3.NORTH,
  );

  const style = document.createElement("style");
  style.textContent = `
    .og-inner {
      height: 100%;
    }
    .og-inner *:not(canvas) {
      display: none !important;
    }
  `;
  target.appendChild(style);

  setupGlobeSync(EOxMap, globus);

  return globus;
};

/**
 * @param {OgGlobe} globus
 */
export const refreshGlobe = (globus) => {
  if (globus) {
    globus.planet.layers.forEach((l) => {
      if (l instanceof CanvasTiles) {
        l.abortLoading();
        // Force redraw of all tiles by temporarily setting animated flag
        l.animated = true;
        setTimeout(() => (l.animated = false), 200);
      }
    });
  }
};

/**
 * Switches a running globe between RGB elevation terrain and a flat ellipsoid.
 *
 * @param {import("@openglobus/og").Globe | null | undefined} globe - The globe instance.
 * @param {boolean} enabled - Whether terrain elevation is enabled.
 */
export const setGlobeTerrain = (globe, enabled) => {
  if (!globe?.planet) return;
  globe.planet.setTerrain(
    enabled ? new GlobusRgbTerrain() : new EmptyTerrain(),
  );
};

/**
 * Standard WMS GetMap parameters managed directly by OpenGlobus `WMS.createRequestUrl`.
 * Forwarding these in `extra` produces duplicate or conflicting query parameters
 * (e.g. `SRS=EPSG:3857` alongside `SRS=EPSG:4326` with an `EPSG:3857` `BBOX`).
 */
const RESERVED_WMS_PARAMS = new Set([
  "layers",
  "version",
  "service",
  "request",
  "format",
  "srs",
  "crs",
  "bbox",
  "width",
  "height",
]);

/**
 * Extracts clean OpenGlobus `WMS` options (`url`, `layers`, `version`, `extra`)
 * from an OpenLayers `TileWMS` source, stripping reserved `GetMap` parameters
 * from `extra` and preserving vendor/custom parameters (such as `TILED`,
 * `TRANSPARENT`, `STYLES`, `TIME`, `CQL_FILTER`, or MapServer `map`).
 *
 * @param {import("ol/source/TileWMS.js").default} source
 * @returns {{ url: string, layers: string, version: string, extra: Record<string, string> }}
 */
export const getGlobeWMSOptions = (source) => {
  const rawUrl = source.getUrls?.()?.[0] || "";
  const wmsParams = source.getParams?.() || {};

  let cleanUrl = rawUrl;
  /** @type {Record<string, any>} */
  const mergedParams = {};

  const queryIndex = rawUrl.indexOf("?");
  if (queryIndex !== -1) {
    cleanUrl = rawUrl.slice(0, queryIndex);
    const searchParams = new URLSearchParams(rawUrl.slice(queryIndex + 1));
    searchParams.forEach((val, key) => {
      mergedParams[key] = val;
    });
  }

  Object.entries(wmsParams).forEach(([key, val]) => {
    if (val !== undefined && val !== null) {
      mergedParams[key] = val;
    }
  });

  let layers = "default";
  let version = "1.1.1";
  /** @type {Record<string, string>} */
  const extra = {};

  Object.entries(mergedParams).forEach(([key, val]) => {
    const lower = key.toLowerCase();
    if (lower === "layers" && val !== "") {
      layers = String(val);
    } else if (lower === "version" && val !== "") {
      version = String(val);
    } else if (!RESERVED_WMS_PARAMS.has(lower)) {
      extra[key] = String(val);
    }
  });

  return { url: cleanUrl, layers, version, extra };
};

/**
 * Translates the style of an OL GeoTIFF layer into OpenGlobus render options,
 * following its source: the alpha band OL adds for nodata, and its sampling.
 *
 * @param {import("ol/layer/WebGLTile.js").default} olLayer - Layer with a GeoTIFF source.
 * @param {Record<string, any>} [variables] - Style variables, defaults to the layer's.
 * @returns {import("@openglobus/og").geotiff.IGeoTIFFRenderOptions}
 */
export function getGeoTIFFRenderOptions(olLayer, variables) {
  const source = /** @type {GeoTIFF_ol | null} */ (olLayer.getSource());
  if (!source) return {};
  return /** @type {import("@openglobus/og").geotiff.IGeoTIFFRenderOptions} */ ({
    ...translateOLColorExpression(
      // @ts-expect-error private; the style, so unstyled layers stay empty and og picks RGB
      olLayer.style_,
      // @ts-expect-error private, no public getter for the current variables
      variables ?? olLayer.styleVariables_,
      source.nodataBandIndex,
      // @ts-expect-error private, OL has no public getter for `normalize`
      source.normalize_ ? 1 : OL_ALPHA_VALID,
    ),
    // og samples nearest by default; blend only where OL interpolates.
    ...(source.getInterpolate() && { resampleMethod: "bilinear" }),
  });
}

/**
 * Translates an OL GeoTIFF source definition into OpenGlobus GeoTIFFLayer source options.
 * A single COG (one entry in `sources`, or a top-level `url`) is passed as `src`,
 * multiple COGs are passed as `sources` and stacked as bands, as in OL.
 *
 * @param {any} sourceDef - The `source` part of the layer JSON definition.
 * @returns {Pick<import("@openglobus/og").geotiff.IGeoTIFFLayerParams, "src" | "sources" | "nodata">}
 */
export const getGeoTIFFSourceOptions = (sourceDef) => {
  const sources = (sourceDef?.sources || [])
    .filter((s) => s.url || s.blob)
    .map((s) =>
      Object.fromEntries(
        Object.entries({
          src: s.url || s.blob,
          min: s.min,
          max: s.max,
          bands: s.bands,
          nodata: s.nodata,
        }).filter(([, value]) => value !== undefined),
      ),
    );

  if (sources.length > 1) {
    return { sources };
  }
  const { src = sourceDef?.url, nodata } = sources[0] || {};
  return nodata !== undefined ? { src, nodata } : { src };
};

/**
 * OL picks the deeper tile zoom once the fractional zoom reaches log2(4/3).
 *
 * @param {number} zoom - OL view zoom.
 * @returns {number} The tile zoom OL requests at that view zoom.
 */
const toTileZoom = (zoom) =>
  Math.max(0, Math.floor(zoom + 1 - Math.log2(4 / 3)));

/**
 * og zoom gates that mirror the OL layer zoom range and preload, per tile.
 *
 * @param {ExtendedOLLayer} olLayer
 */
const getZoomOptions = (olLayer) => {
  const minZoom = toTileZoom(olLayer.getMinZoom());
  const max = olLayer.getMaxZoom();
  // 50 is the og default.
  const maxZoom = Number.isFinite(max) ? toTileZoom(max) : 50;
  return {
    minZoom,
    minNativeZoom: minZoom,
    maxZoom,
    ...(Number.isFinite(max) && { maxNativeZoom: maxZoom }),
    // og walks every ancestor for any OL preload, ignoring minNativeZoom; GeoTIFF forces it off.
    waitForParentMaterial:
      olLayer instanceof BaseTileLayer &&
      olLayer.getPreload() > 0 &&
      minZoom === 0 &&
      !(olLayer.getSource() instanceof GeoTIFF_ol),
  };
};

/**
 * og loading options that mirror OL: no world preload, and per-tile zoom limits.
 *
 * @param {ExtendedOLLayer} olLayer
 * @returns {ReturnType<typeof getZoomOptions> & { preLoadZoomLevels: number[] }}
 */
const getLoadingOptions = (olLayer) => ({
  preLoadZoomLevels: [],
  ...getZoomOptions(olLayer),
});

/**
 * Replaces the globe layer of an OL vector layer with an og Vector layer
 * holding one entity set per feature.
 *
 * @param {import("../../main").EOxMap} EOxMap
 * @param {ExtendedOLLayer} olLayer - The OL vector layer.
 * @param {import("@openglobus/og").Globe} targetGlobe - The globe to add the layer to.
 * @param {import("ol/Feature").default[]} features - The features, in EPSG:4326.
 * @returns {Vector} The added og Vector layer.
 */
function addGlobeVectorLayer(EOxMap, olLayer, targetGlobe, features) {
  const id = olLayer.get("id");
  const vectorOlLayer = /** @type {import("ol/layer/Vector").default} */ (
    /** @type {unknown} */ (olLayer)
  );
  // Built before the swap, so a style error keeps the CanvasTiles fallback.
  const entities = features.flatMap((feature) =>
    createGlobeEntities(feature, vectorOlLayer.getStyleFunction()),
  );

  // remove existing layer with same id if any
  const existingLayer = targetGlobe.planet.getLayerByName(id);
  if (existingLayer) {
    targetGlobe.planet.removeLayer(existingLayer);
  }
  const vectorLayer = new Vector(id, {
    ...getLoadingOptions(olLayer),
    visibility: olLayer.getVisible(),
    opacity: olLayer.getOpacity(),
    isBaseLayer: olLayer.get("base"),
  });
  layerFeatures.set(vectorLayer, features);

  vectorLayer.addTo(targetGlobe.planet);
  // the vector layer is added asynchronously, so re-apply the OL order
  syncGlobeLayerOrder(EOxMap, targetGlobe);
  attachGlobeSelect(EOxMap, olLayer, vectorLayer);
  vectorLayer.addEntities(entities);
  highlightGlobeEntitiesById(EOxMap, olLayer);
  return vectorLayer;
}

/**
 * Adds more features to a globe vector layer made by `addGlobeVectorLayer`,
 * e.g. the next batch of a streamed file.
 *
 * @param {import("../../main").EOxMap} EOxMap
 * @param {ExtendedOLLayer} olLayer - The OL vector layer.
 * @param {Vector} vectorLayer - The og Vector layer of `olLayer`.
 * @param {import("ol/Feature").default[]} features - The new features, in EPSG:4326.
 */
function appendGlobeVectorFeatures(EOxMap, olLayer, vectorLayer, features) {
  const vectorOlLayer = /** @type {import("ol/layer/Vector").default} */ (
    /** @type {unknown} */ (olLayer)
  );
  const entities = features.flatMap((feature) =>
    createGlobeEntities(feature, vectorOlLayer.getStyleFunction()),
  );
  // The same array, so style rebuilds and `getGlobeLayerFeatures` see the new features.
  layerFeatures.get(vectorLayer)?.push(...features);
  vectorLayer.addEntities(entities);
  highlightGlobeEntitiesById(EOxMap, olLayer, entities);
}

/**
 * Creates the OpenGlobus counterpart of an OL layer.
 *
 * @param {any} olLayer - The OL layer.
 * @param {Array<any>} mapPool - The pool of offscreen maps used for CanvasTiles rendering.
 * @param {import("../../main").EOxMap} [EOxMap] - Instance of EOxMap class, used to attach select interactions.
 */
export const createGlobusLayer = (olLayer, mapPool, EOxMap) => {
  const jsonDef = olLayer.get("_jsonDefinition");
  const source = olLayer.getSource && olLayer.getSource();
  const id = olLayer.get("id");

  if (source instanceof OSM) {
    return new OpenStreetMap(id, {
      ...getLoadingOptions(olLayer),
      isBaseLayer: olLayer.get("base"),
      visibility: olLayer.getVisible(),
      opacity: olLayer.getOpacity(),
    });
  }

  if (source instanceof XYZ_ol) {
    // @ts-expect-error TODO
    const url = source._updatedUrl || source.getUrls()[0];
    return new XYZ(id, {
      ...getLoadingOptions(olLayer),
      isBaseLayer: olLayer.get("base"),
      url: url,
      visibility: olLayer.getVisible(),
      opacity: olLayer.getOpacity(),
    });
  }
  if (source instanceof WMS_ol) {
    const { url, layers, version, extra } = getGlobeWMSOptions(source);

    const wmsLayer = new WMS(id, {
      ...getLoadingOptions(olLayer),
      isBaseLayer: olLayer.get("base"),
      layers,
      url,
      visibility: olLayer.getVisible(),
      opacity: olLayer.getOpacity(),
      version,
      ...(Object.keys(extra).length > 0 ? { extra } : {}),
    });
    attachGlobeSelect(EOxMap, olLayer, wmsLayer);
    return wmsLayer;
  }
  // Spatially indexed vector sources (e.g. FlatGeoBuf) load patches by the visible 3D bbox.
  if (
    source instanceof Vector_ol &&
    typeof (/** @type {any} */ (source).streamFeaturesInExtent) === "function"
  ) {
    const vectorLayer = new Vector(id, {
      ...getLoadingOptions(olLayer),
      visibility: olLayer.getVisible(),
      opacity: olLayer.getOpacity(),
      isBaseLayer: olLayer.get("base"),
    });
    layerFeatures.set(vectorLayer, []);
    attachGlobeSelect(EOxMap, olLayer, vectorLayer);
    return vectorLayer;
  }
  // Sources that stream a whole file hand over batches of features in EPSG:4326.
  const streamFeatures =
    source instanceof Vector_ol &&
    typeof (/** @type {any} */ (source).streamFeatures) === "function"
      ? /** @type {(projection: string) => AsyncIterable<import("ol/Feature").default[]>} */ (
          /** @type {any} */ (source).streamFeatures.bind(source)
        )
      : null;
  // Sources that read a whole file at once hand over their features in EPSG:4326.
  const readAllFeatures =
    !streamFeatures &&
    source instanceof Vector_ol &&
    typeof (/** @type {any} */ (source).readAllFeatures) === "function"
      ? /** @type {(projection: string) => Promise<import("ol/Feature").default[]>} */ (
          /** @type {any} */ (source).readAllFeatures.bind(source)
        )
      : null;
  const vectorUrl = source instanceof Vector_ol && source.getUrl();
  if (streamFeatures || readAllFeatures || typeof vectorUrl === "string") {
    /** @type {import("@openglobus/og").Globe | null | undefined} */
    let targetGlobe = EOxMap?.globe;
    if (!targetGlobe) {
      queueMicrotask(() => {
        targetGlobe = EOxMap?.globe;
      });
    }
    // The source or the layer was replaced, or globe mode left, while loading.
    const isOutdated = () =>
      !targetGlobe ||
      EOxMap?.globe !== targetGlobe ||
      !EOxMap?.globeEnabled ||
      olLayer.getSource() !== source ||
      !EOxMap.map.getAllLayers().includes(olLayer);

    if (streamFeatures) {
      (async () => {
        /** @type {Vector | null} */
        let vectorLayer = null;
        // Leaving the loop early cancels the download.
        for await (const batch of streamFeatures("EPSG:4326")) {
          if (
            isOutdated() ||
            (vectorLayer &&
              targetGlobe.planet.getLayerByName(id) !== vectorLayer)
          )
            return;
          const features = batch.filter((feature) => feature.getGeometry());
          if (!vectorLayer) {
            // The first batch replaces the placeholder, later ones are appended.
            vectorLayer = addGlobeVectorLayer(
              EOxMap,
              olLayer,
              targetGlobe,
              features,
            );
          } else {
            appendGlobeVectorFeatures(EOxMap, olLayer, vectorLayer, features);
          }
        }
      })()
        // On loading or style errors, the features streamed so far (or the empty placeholder) stay.
        .catch((error) => console.warn(error));
    } else {
      const loadFeatures = readAllFeatures
        ? readAllFeatures("EPSG:4326")
        : fetch(/** @type {string} */ (vectorUrl))
            .then((r) => r.json())
            .then((data) => {
              const format = new GeoJSON();
              // A `crs` OL doesn't know keeps the CanvasTiles fallback.
              if (!format.readProjection(data)) return null;
              return format.readFeatures(data, {
                featureProjection: "EPSG:4326",
              });
            });
      loadFeatures
        .then((features) => {
          if (!features || isOutdated()) return undefined;
          return addGlobeVectorLayer(
            EOxMap,
            olLayer,
            targetGlobe,
            features.filter((feature) => feature.getGeometry()),
          );
        })
        // On loading or style errors, the CanvasTiles fallback (or the empty placeholder) stays.
        .catch((error) => console.warn(error));
    }

    // An empty placeholder until the file is read: rendering the source through
    // CanvasTiles meanwhile would load it a second time, tile by tile.
    if (streamFeatures || readAllFeatures) {
      return new Vector(id, {
        ...getLoadingOptions(olLayer),
        visibility: olLayer.getVisible(),
        opacity: olLayer.getOpacity(),
        isBaseLayer: olLayer.get("base"),
      });
    }
  }

  // Check if GeoTIFF layer can be natively rendered in OpenGlobus
  const isGeoTIFF =
    source instanceof GeoTIFF_ol &&
    (jsonDef?.source?.sources?.some((s) => s.url || s.blob) ||
      !!jsonDef?.source?.url);

  if (isGeoTIFF) {
    const tileLayer = /** @type {import("ol/layer/WebGLTile.js").default} */ (
      /** @type {unknown} */ (olLayer)
    );
    const geoTIFFLayer = new GeoTIFFLayer(id, {
      ...getGeoTIFFSourceOptions(jsonDef?.source),
      ...getLoadingOptions(olLayer),
      opacity: olLayer.getOpacity(),
      visibility: olLayer.getVisible(),
      renderOptions: getGeoTIFFRenderOptions(tileLayer),
    });

    attachGlobeSelect(EOxMap, olLayer, geoTIFFLayer);
    return geoTIFFLayer;
  }

  // Fallback to CanvasTiles for other layer types
  return new CanvasTiles(id, {
    ...getLoadingOptions(olLayer),
    opacity: olLayer.getOpacity(),
    visibility: olLayer.getVisible(),
    async drawTile(material, applyCanvas) {
      const canvasTilesLayer = /** @type {CanvasTiles} */ (material?.layer);
      if (!material.segment) {
        canvasTilesLayer?.abortMaterialLoading?.(material);
        material?.textureNotExists?.();
        return;
      }

      const projCode = material.segment._projection?.code || "EPSG:3857";
      /** @type {number[] | undefined} */
      let extent;
      if (projCode === "EPSG:4326") {
        const ext =
          material.segment.getExtentLonLat?.() ||
          material.segment.getExtent?.();
        if (ext) {
          extent = [
            ext.getWest(),
            ext.getSouth(),
            ext.getEast(),
            ext.getNorth(),
          ];
        }
      }

      const tile = {
        x: material.segment.tileX,
        y: material.segment.tileY,
        z: material.segment.tileZoom,
        projection: projCode,
        ...(extent ? { extent } : {}),
      };

      const mapPoolCandidate = distributeTileToIdealMap(
        mapPool,
        olLayer.get("id"), // Pass the layer ID to identify the correct layer in the pool
        tile,
        (renderedMapCanvas) => {
          if (!material.segment?.initialized) {
            canvasTilesLayer?.abortMaterialLoading?.(material);
            return;
          }
          applyCanvas(renderedMapCanvas);
        },
        {
          abort: () => {
            canvasTilesLayer?.abortMaterialLoading?.(material);
          },
          fail: () => {
            canvasTilesLayer?.abortMaterialLoading?.(material);
            material.textureNotExists?.();
          },
        },
      );

      mapPoolCandidate.loadNextTile();
    },
  });
};

export const enableGlobe = (map) => {
  if (map.globeEnabled) return;
  if (map.shadowRoot) {
    /** @type {HTMLElement} */
    let globeDiv = map.shadowRoot.querySelector("#globe");
    if (!globeDiv) {
      globeDiv = document.createElement("div");
      globeDiv.id = "globe";
      globeDiv.style.width = "100%";
      globeDiv.style.height = "100%";
      globeDiv.style.display = "block"; // Ensure the globe div is visible
      const mapContainer = map.shadowRoot.querySelector(".eox-map-container");
      if (mapContainer) {
        mapContainer.insertBefore(globeDiv, mapContainer.firstChild);
      } else {
        map.renderRoot?.appendChild(globeDiv);
      }
    }

    map.registerProjectionFromCode("EPSG:3857"); // Ensure projection is registered for OL, globe uses its own.

    // Store the globe instance returned by create, if any.
    const globe = window.eoxMapGlobe.create({
      EOxMap: map,
      target: globeDiv,
    });
    mountGlobeTooltip(map, globeDiv);
    mountGlobeSelection(map, globeDiv);

    /** @type {HTMLElement} */
    (map.shadowRoot.querySelector("#map")).style.display = "none";
    map.globeEnabled = true;
    map.globe = globe;
  }

  // Keep compatible controls visible, hide others
  const compatibleClasses = [
    "ol-zoom",
    "ol-attribution",
    "globe-switcher-container",
    "ol-full-screen",
    "loading-indicator",
    "ol-mouse-position",
  ];
  const incompatibleClasses = ["ol-rotate", "ol-overviewmap", "geolocation"];
  const allControls = map.shadowRoot?.querySelectorAll(
    ".ol-control, .ol-mouse-position",
  );

  if (allControls) {
    let globeControls = map.shadowRoot.querySelector(".ol-globe-controls");
    if (!globeControls) {
      globeControls = document.createElement("div");
      globeControls.className = "ol-globe-controls";
      globeControls.style.position = "absolute";
      globeControls.style.top = "0";
      globeControls.style.left = "0";
      globeControls.style.width = "100%";
      globeControls.style.height = "100%";
      globeControls.style.pointerEvents = "none";
      map.shadowRoot.querySelector("#globe").appendChild(globeControls);
    }

    allControls.forEach((controlNode) => {
      /** @type {HTMLElement} */
      const control = /** @type {any} */ (controlNode);
      const isCompatible =
        compatibleClasses.some((c) => control.classList.contains(c)) ||
        (!control.className.includes("ol-") &&
          !incompatibleClasses.some((c) => control.classList.contains(c)));
      const isIncompatible = incompatibleClasses.some((c) =>
        control.classList.contains(c),
      );

      if (isIncompatible) {
        control.dataset.originalDisplay = control.style.display || "";
        control.style.display = "none";
      } else if (
        isCompatible &&
        map.shadowRoot.querySelector("#map").contains(control)
      ) {
        control.style.pointerEvents = "auto";
        globeControls.appendChild(control); // move from hidden #map to globe overlay
      }
    });
  }

  // Override OL controls for globe functionality
  if (map.controls?.Zoom) {
    const zoomButtons = map.shadowRoot?.querySelector(".ol-zoom");
    if (zoomButtons) {
      zoomButtons.style.display = ""; // Let CSS handle visibility
    }
    const zoomInButton = map.shadowRoot?.querySelector(".ol-zoom-in");
    const zoomOutButton = map.shadowRoot?.querySelector(".ol-zoom-out");

    const animateZoom = (direction) => {
      const cam = map.globe.planet.camera;
      // Immediately stop any ongoing inertia from dragging or other movements.
      // This is the key to making the zoom responsive after a drag.
      cam.stopFlying();
      const duration = 250; // ms
      let startTime = null;

      const zoomFrame = (currentTime) => {
        if (!startTime) {
          startTime = currentTime;
        }
        const progress = (currentTime - startTime) / duration;

        if (progress < 1) {
          const height = cam.getHeight();
          if (height > 0) {
            // The zoom factor is divided by the number of frames to smooth it out
            const zoomFactor =
              (height > 2000000 ? 0.5 : 0.3) / (duration / 16.67);
            const move = height * zoomFactor * direction;
            cam.slide(0, 0, -move); // slide takes (right, up, forward)
            cam.update();
          }
          requestAnimationFrame(zoomFrame);
        }
      };

      requestAnimationFrame(zoomFrame);
    };

    const globeZoomInHandler = (e) => {
      e.stopImmediatePropagation();
      // Stop any ongoing flight animation before starting the new one
      map.globe.renderer.controls.navigation.stop();
      animateZoom(1); // Zoom In
    };
    const globeZoomOutHandler = (e) => {
      e.stopImmediatePropagation();
      // Stop any ongoing flight animation before starting the new one
      map.globe.renderer.controls.navigation.stop();
      animateZoom(-1); // Zoom Out
    };

    zoomInButton.addEventListener("click", globeZoomInHandler);
    zoomOutButton.addEventListener("click", globeZoomOutHandler);

    // Store handlers for later removal
    map.globe.zoomInHandler = globeZoomInHandler;
    map.globe.zoomOutHandler = globeZoomOutHandler;
  }

  if (map.controls?.Rotate) {
    const rotate = () => {
      const c = map.globe.planet.getCartesianFromPixelTerrain(
        map.globe.renderer.handler.getCenter(),
      );
      if (c) {
        map.globe.planet.flyCartesian(
          c.normal().scaleTo(map.globe.planet.camera.eye.length()),
          { completeCallback: () => map.globe.planet.camera.look(c) },
        );
      }
    };

    const rotateButton = map.shadowRoot.querySelector(".ol-rotate");
    rotateButton.addEventListener("click", rotate);
    rotateButton.classList.remove("ol-hidden");

    // Store handler for later removal
    map.globe.rotateHandler = rotate;
  }
  if (map.controls?.FullScreen) {
    const existingFullScreen = map.map
      .getControls()
      .getArray()
      .find((c) => c instanceof FullScreen);
    if (existingFullScreen) {
      existingFullScreen.source_ = map.shadowRoot.querySelector("#globe");
    }
  }
  return map.globe;
};

export const disableGlobe = (map) => {
  if (map.globe) {
    const globe = map.globe;
    const mapPool = /** @type {any} */ (globe)._mapPool;
    mapPool?.forEach((poolItem) => clearPoolQueue(poolItem));
    disposeGlobeSynchronization(globe);
    const planet = globe.planet;

    // 1. The view center on the ellipsoid, as the sync reads it
    let c = planet.getCartesianFromPixelEllipsoid(
      globe.renderer.handler.getCenter(),
    );

    // Fallback: If no terrain is found at the center, just use the current camera eye position
    const targetCartesian = c
      ? c.normal().scaleTo(c.length() + c.distance(planet.camera.eye))
      : planet.camera.eye;

    planet.flyCartesian(targetCartesian, {
      amplitude: 0,
      // The critical part: all final calculations and view settings
      // MUST happen inside the completeCallback.
      completeCallback: () => {
        // If a target (c) was found, make the camera look at it (straight down)
        if (c) {
          planet.camera.look(c);
        }

        // Recalculate the camera position AFTER the flight and 'look' adjustments are complete
        const finalCameraPosition = globe.planet.camera.getLonLat();

        // Calculate the OpenLayers zoom level using the camera's final height
        let zoomFactor = map.globeConfig?.useHighLOD ? 1 : 2;
        const zoomFromGlobe =
          Math.log2(21050000 / finalCameraPosition.height) + zoomFactor;

        // Calculate the OpenLayers center coordinates
        const centerFromGlobe = [
          finalCameraPosition.lon,
          finalCameraPosition.lat,
        ];
        // Transform from EPSG:4326 (globe's projection) to the OL map's current projection
        const newCenter = transform(
          centerFromGlobe,
          "EPSG:4326",
          map.OLprojection, // Use the internal OL projection here
        );

        // Apply the calculated center and zoom to the OpenLayers map view
        map.map.getView().setCenter(newCenter);
        map.map.getView().setZoom(zoomFromGlobe);
        map.map.getView().setRotation(0);
        map.map.getView().unset("pitch");
        // Restore OL controls back to the OL container
        const globeControls =
          map.shadowRoot.querySelector(".ol-globe-controls");
        if (globeControls) {
          Array.from(globeControls.childNodes).forEach((controlNode) => {
            const control = /** @type {HTMLElement} */ (controlNode);
            control.style.pointerEvents = "";
            map.shadowRoot
              .querySelector(".ol-overlaycontainer-stopevent")
              ?.appendChild(control);
          });
          globeControls.remove();
        }

        // Restore previously hidden incompatible controls
        const allControls = map.shadowRoot?.querySelectorAll(
          ".ol-control, .ol-mouse-position",
        );
        if (allControls) {
          allControls.forEach((controlNode) => {
            const control = /** @type {HTMLElement} */ (
              /** @type {any} */ (controlNode)
            );
            if (control.dataset.originalDisplay !== undefined) {
              control.style.display = control.dataset.originalDisplay;
              delete control.dataset.originalDisplay;
            }
          });
        }
        // Restore OL control functionality
        if (map.controls?.Zoom) {
          if (map.globe.zoomInHandler) {
            const zoomInButton = map.shadowRoot.querySelector(".ol-zoom-in");
            const zoomOutButton = map.shadowRoot.querySelector(".ol-zoom-out");
            zoomInButton.removeEventListener("click", map.globe.zoomInHandler);
            zoomOutButton.removeEventListener(
              "click",
              map.globe.zoomOutHandler,
            );
          }
          const olZoom = map.shadowRoot?.querySelector(".ol-zoom");
          if (olZoom) {
            olZoom.style.display = "";
          }
        }
        if (map.controls?.Rotate && map.globe.rotateHandler) {
          const rotateButton = map.shadowRoot.querySelector(".ol-rotate");
          rotateButton.removeEventListener("click", map.globe.rotateHandler);
          rotateButton.classList.add("ol-hidden");
        }
        if (map.controls?.FullScreen) {
          const existingFullScreen = map.map
            .getControls()
            .getArray()
            .find((c) => c instanceof FullScreen);
          if (existingFullScreen) {
            existingFullScreen.source_ = map.shadowRoot.querySelector("#map");
          }
        }
        // Sync cleanup
        planet.renderer.events.off("draw", globe._onGlobeMove);
        planet.renderer.events.off("ldown", globe._startMove);
        planet.renderer.events.off("rdown", globe._startMove);
        planet.renderer.events.off("mdown", globe._startMove);
        planet.renderer.events.off("touchstart", globe._startMove);
        planet.renderer.events.off("lup", globe._onMouseUp);
        planet.renderer.events.off("rup", globe._onMouseUp);
        planet.renderer.events.off("mup", globe._onMouseUp);
        planet.renderer.events.off("touchend", globe._onMouseUp);
        planet.renderer.events.off("mousewheel", globe._onMouseWheel);
        // Also ensure the moveend listener is cleaned up
        planet.camera.events.off("moveend", globe._endMove);
        globe._detachViewListeners(map.map.getView());
        map.map.un("change:view", globe._viewChangeHandler);
        unmountGlobeTooltip(map);
        disposeMapPool(mapPool);
        map.globe = null;

        // Hide the globe and show the map immediately after initiating the fly animation
        const globeElement = map.shadowRoot.querySelector("#globe");
        if (globeElement) {
          /** @type {HTMLElement} */ (globeElement).style.display = "none";
          globeElement.remove(); // Remove the element from the DOM
        }
        const mapElement = map.shadowRoot.querySelector("#map");
        if (mapElement) {
          /** @type {HTMLElement} */ (mapElement).style.display = ""; // Show the map
        }
        map.globeEnabled = false;
        // og is mid-frame here; destroy once that frame has finished.
        queueMicrotask(() => globe.destroy());
      },
    });
  }
};

/**
 * Creates a debounced function that delays invoking func until after wait milliseconds have elapsed
 * since the last time the debounced function was invoked.
 * @param {() => void} func The function to debounce.
 * @param {number} wait The number of milliseconds to delay.
 * @returns {(() => void) & { cancel: () => void }} The cancellable debounced function.
 */
function debounce(func, wait) {
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timeout;
  const executedFunction = () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      timeout = undefined;
      func();
    }, wait);
  };
  executedFunction.cancel = () => {
    clearTimeout(timeout);
    timeout = undefined;
  };
  return executedFunction;
}

/**
 * @param {ExtendedOLLayer} olLayer
 * @param {import("@openglobus/og").Globe} globe
 * @param {Array<any>} mapPool
 * @param {import("../../main").EOxMap} EOxMap - The map of the layer, for its select interactions.
 * @returns {() => void} Disposes layer listeners and cancels queued refreshes.
 */
export const setupLayerListeners = (olLayer, globe, mapPool, EOxMap) => {
  let disposed = false;
  /** @type {Map<CanvasTiles, ReturnType<typeof setTimeout>>} */
  const animationTimers = new Map();
  const debouncedRefresh = debounce(() => {
    if (disposed) return;
    globe.planet.layers.forEach((layer) => {
      if (!(layer instanceof CanvasTiles)) return;
      layer.abortLoading();
      layer.animated = true;
      clearTimeout(animationTimers.get(layer));
      animationTimers.set(
        layer,
        setTimeout(() => {
          animationTimers.delete(layer);
          if (!disposed) layer.animated = false;
        }, 200),
      );
    });
  }, 200);

  let lastStyleVarsJson = olLayer.styleVariables_
    ? JSON.stringify(olLayer.styleVariables_)
    : null;
  const initialSource = /** @type {any} */ (olLayer).getSource?.();
  let lastWmsKey =
    initialSource instanceof WMS_ol
      ? JSON.stringify(getGlobeWMSOptions(initialSource))
      : null;
  let lastUrlTileKey =
    initialSource instanceof UrlTile &&
    !(initialSource instanceof XYZ_ol) &&
    !(initialSource instanceof WMS_ol)
      ? initialSource.getKey()
      : null;

  const syncLayerState = () => {
    if (disposed) return;
    const layerId = olLayer.get("id");
    if (!layerId) return;

    let shouldRefreshCanvasTiles = false;

    if (isGeoZarrLayer(olLayer)) {
      let poolUpdated = false;
      mapPool.forEach((poolItem) => {
        const layerInTileMap = getLayerById(poolItem.tileMap, layerId);
        if (syncGeoZarrPoolLayer(olLayer, layerInTileMap)) {
          poolUpdated = true;
        }
      });
      if (poolUpdated) {
        mapPool.forEach((poolItem) => clearPoolQueue(poolItem));
        shouldRefreshCanvasTiles = true;
      }
    }

    if (olLayer.styleVariables_) {
      const newStyleVariables = /** @type {Record<string, number>} */ (
        olLayer.styleVariables_
      );
      const nextStyleJson = JSON.stringify(newStyleVariables);
      if (nextStyleJson !== lastStyleVarsJson) {
        lastStyleVarsJson = nextStyleJson;
        mapPool.forEach((poolItem) => {
          clearPoolQueue(poolItem);
          const layerInTileMap =
            /** @type {import("ol/layer/WebGLTile.js").default} */ (
              /** @type {unknown} */ (getLayerById(poolItem.tileMap, layerId))
            );
          if (layerInTileMap && layerInTileMap.updateStyleVariables) {
            layerInTileMap.updateStyleVariables({ ...newStyleVariables });
          }
        });

        const globusLayer = /** @type {any} */ (
          globe.planet.getLayerByName(layerId)
        );
        if (globusLayer && typeof globusLayer.setRenderOptions === "function") {
          globusLayer.setRenderOptions(
            getGeoTIFFRenderOptions(
              /** @type {import("ol/layer/WebGLTile.js").default} */ (
                /** @type {unknown} */ (olLayer)
              ),
              newStyleVariables,
            ),
          );
        }

        shouldRefreshCanvasTiles = true;
      }
    }

    const currentSource = /** @type {any} */ (olLayer).getSource?.();
    if (currentSource instanceof WMS_ol) {
      const nextWmsOpts = getGlobeWMSOptions(currentSource);
      const nextWmsKey = JSON.stringify(nextWmsOpts);
      if (nextWmsKey !== lastWmsKey) {
        lastWmsKey = nextWmsKey;
        const globusLayer = /** @type {any} */ (
          globe.planet.getLayerByName(layerId)
        );
        if (globusLayer && globusLayer instanceof WMS) {
          globusLayer.url = nextWmsOpts.url;
          globusLayer.layers = nextWmsOpts.layers;
          globusLayer.setVersion(nextWmsOpts.version);
          /** @type {any} */ (globusLayer)._extra = new URLSearchParams(
            nextWmsOpts.extra,
          ).toString();
          globusLayer.redraw();
        }
      }
    }

    if (currentSource instanceof XYZ_ol && !(currentSource instanceof OSM)) {
      const nextXyzUrl =
        /** @type {any} */ (currentSource)._updatedUrl ||
        currentSource.getUrls?.()?.[0] ||
        "";
      const globusLayer = globe.planet.getLayerByName(layerId);
      if (
        nextXyzUrl &&
        globusLayer &&
        globusLayer instanceof XYZ &&
        globusLayer.url !== nextXyzUrl
      ) {
        globusLayer.setUrl(nextXyzUrl);
        globusLayer.redraw();
      }
    }

    if (
      currentSource instanceof UrlTile &&
      !(currentSource instanceof XYZ_ol) &&
      !(currentSource instanceof WMS_ol)
    ) {
      const nextTileKey = currentSource.getKey();
      const tileUrlFn = currentSource.getTileUrlFunction();
      let poolUpdated = false;
      mapPool.forEach((poolItem) => {
        const poolLayer = /** @type {any} */ (
          getLayerById(poolItem.tileMap, layerId)
        );
        const poolSource = poolLayer?.getSource?.();
        if (
          poolSource instanceof UrlTile &&
          tileUrlFn &&
          (nextTileKey !== lastUrlTileKey ||
            poolSource.getTileUrlFunction() !== tileUrlFn)
        ) {
          clearPoolQueue(poolItem);
          poolSource.setTileUrlFunction(tileUrlFn, nextTileKey);
          poolUpdated = true;
        }
      });
      lastUrlTileKey = nextTileKey;
      if (poolUpdated) {
        shouldRefreshCanvasTiles = true;
      }
    }

    if (shouldRefreshCanvasTiles) {
      debouncedRefresh();
    }
  };

  const changeKey = olLayer.on("change", syncLayerState);

  const vectorLayer = /** @type {import("ol/layer/Vector").default} */ (
    /** @type {unknown} */ (olLayer)
  );
  let builtStyleFunction = vectorLayer.getStyleFunction?.();
  // Rebuild only for a new style function; `change` also fires on source edits.
  const styleKey = olLayer.on("change", () => {
    const styleFunction = vectorLayer.getStyleFunction?.();
    if (disposed || styleFunction === builtStyleFunction) return;
    // Also while loading, as the loaded GeoJSON is built with the current style.
    builtStyleFunction = styleFunction;
    const globusLayer = globe.planet.getLayerByName(olLayer.get("id"));
    if (!(globusLayer instanceof Vector)) return;
    const features = layerFeatures.get(globusLayer) ?? [];
    if (
      !restyleGlobeEntities(globusLayer.getEntities(), features, styleFunction)
    ) {
      globusLayer.setEntities(
        features.flatMap((feature) =>
          createGlobeEntities(feature, styleFunction),
        ),
      );
      highlightGlobeEntitiesById(EOxMap, olLayer);
    }
  });

  const extentVectorLoader = setupGlobeExtentVectorLoader(
    EOxMap,
    olLayer,
    globe,
  );

  const propertyKey = olLayer.on("propertychange", ({ key }) => {
    if (disposed) return;
    if (key === "source") {
      syncLayerState();
      extentVectorLoader.scheduleAfterSync();
      return;
    }
    const globusLayer = globe.planet.getLayerByName(olLayer.get("id"));
    if (!globusLayer) return;
    switch (key) {
      case "visible":
        globusLayer.setVisibility(olLayer.getVisible());
        extentVectorLoader.schedule();
        break;
      case "opacity":
        globusLayer.opacity = olLayer.getOpacity();
        break;
      case "minZoom":
      case "maxZoom": {
        const options = getZoomOptions(olLayer);
        const minZoomChanged = globusLayer.minZoom !== options.minZoom;
        Object.assign(globusLayer, options);
        // og keeps loaded and "no texture" tiles until their materials are cleared.
        if (minZoomChanged) globusLayer.redraw();
        extentVectorLoader.schedule();
        break;
      }
    }
  });

  // Reconcile any in-place edits made while the map element was disconnected.
  syncLayerState();
  extentVectorLoader.schedule();

  return () => {
    if (disposed) return;
    disposed = true;
    unByKey([changeKey, styleKey, propertyKey]);
    extentVectorLoader.dispose();
    debouncedRefresh.cancel();
    animationTimers.forEach((timeout, layer) => {
      clearTimeout(timeout);
      layer.animated = false;
    });
    animationTimers.clear();
  };
};

/**
 * Splits a lon/lat extent whose longitudes go beyond ±180 (antimeridian)
 * into one or two normalized [-180, 180] extents.
 *
 * @param {Array<number>} extent - [minLon, minLat, maxLon, maxLat].
 * @returns {Array<[number, number, number, number]>}
 */
function normalizeLonLatBoxes([minLon, minLat, maxLon, maxLat]) {
  if (maxLon - minLon >= 360) return [[-180, minLat, 180, maxLat]];
  if (minLon < -180) {
    return [
      [minLon + 360, minLat, 180, maxLat],
      [-180, minLat, maxLon, maxLat],
    ];
  }
  if (maxLon > 180) {
    return [
      [minLon, minLat, 180, maxLat],
      [-180, minLat, maxLon - 360, maxLat],
    ];
  }
  return [[minLon, minLat, maxLon, maxLat]];
}

/**
 * Checks whether every box in `boxes` is fully contained in at least one box of `referenceBoxes`.
 *
 * @param {Array<[number, number, number, number]>} boxes
 * @param {Array<[number, number, number, number]>} referenceBoxes
 * @returns {boolean}
 */
function areBoxesCovered(boxes, referenceBoxes) {
  return boxes.every(([minX, minY, maxX, maxY]) =>
    referenceBoxes.some(
      ([cMinX, cMinY, cMaxX, cMaxY]) =>
        minX >= cMinX && minY >= cMinY && maxX <= cMaxX && maxY <= cMaxY,
    ),
  );
}

/**
 * Checks whether the current 3D globe view zoom falls within the OL layer's zoom limits.
 *
 * @param {import("../../main").EOxMap} EOxMap
 * @param {import("@openglobus/og").Globe} globe
 * @param {ExtendedOLLayer} olLayer
 * @returns {boolean}
 */
function isGlobeLayerInZoomRange(EOxMap, globe, olLayer) {
  const { minZoom, maxZoom } = getZoomOptions(olLayer);
  if (minZoom === 0 && maxZoom === 50) return true;
  const { planet } = globe;
  const centerCartesian = planet.getCartesianFromPixelEllipsoid(
    planet.renderer.handler.getCenter(),
  );
  const distance = centerCartesian
    ? planet.camera.eye.distance(centerCartesian)
    : planet.camera.getHeight();
  const zoomFactor = EOxMap.globeConfig?.useHighLOD ? 1 : 2;
  const olZoom = Math.log2(21050000 / Math.max(distance, 1)) + zoomFactor;
  const cameraTileZoom = toTileZoom(olZoom);
  const frameMatchesEye =
    /** @type {any} */ (planet.camera)._peye?.equal(planet.camera.eye) &&
    /** @type {any} */ (planet.quadTreeStrategy)._renderedNodes?.length > 0;
  const tileZoom = frameMatchesEye
    ? Math.max(cameraTileZoom, planet.quadTreeStrategy.maxCurrZoom)
    : cameraTileZoom;
  return tileZoom >= minZoom && tileZoom <= maxZoom;
}

/**
 * Streams visible 3D viewport bbox patches for spatially indexed vector sources
 * (e.g. FlatGeoBuf), cancelling superseded downloads and skipping already-loaded features.
 *
 * @param {import("../../main").EOxMap} EOxMap
 * @param {ExtendedOLLayer} olLayer
 * @param {import("@openglobus/og").Globe} globe
 * @returns {{ schedule: () => void, scheduleAfterSync: () => void, dispose: () => void }}
 */
function setupGlobeExtentVectorLoader(EOxMap, olLayer, globe) {
  let disposed = false;
  /** @type {any} */
  let boundSource = null;
  /** @type {import("ol/events").EventsKey | null} */
  let sourceClearKey = null;
  /** @type {Set<string | number>} */
  const loadedIds = new Set();
  /** @type {Array<[number, number, number, number]>} */
  const completedBoxes = [];
  /** @type {AbortController | null} */
  let activeController = null;
  /** @type {Array<[number, number, number, number]> | null} */
  let inFlightBoxes = null;
  let microtaskQueued = false;

  const cancelInFlight = () => {
    activeController?.abort();
    activeController = null;
    inFlightBoxes = null;
  };

  const resetSourceState = () => {
    cancelInFlight();
    loadedIds.clear();
    completedBoxes.length = 0;
  };

  const syncBoundSource = () => {
    const current = /** @type {any} */ (olLayer).getSource?.();
    const hasExtentStreaming =
      current instanceof Vector_ol &&
      typeof (/** @type {any} */ (current).streamFeaturesInExtent) ===
        "function";
    const nextSource = hasExtentStreaming ? current : null;
    if (nextSource === boundSource) return;

    resetSourceState();
    if (sourceClearKey) {
      unByKey(sourceClearKey);
      sourceClearKey = null;
    }
    boundSource = nextSource;
    if (boundSource) {
      sourceClearKey = boundSource.on("clear", () => {
        if (disposed || !EOxMap.globeEnabled || boundSource.isReloading) return;
        resetSourceState();
        const globusLayer = globe.planet.getLayerByName(olLayer.get("id"));
        if (globusLayer instanceof Vector) {
          layerFeatures.set(globusLayer, []);
          globusLayer.setEntities([]);
        }
        schedule();
      });
    }
  };

  const loadVisiblePatch = () => {
    if (disposed || !EOxMap?.globeEnabled || EOxMap.globe !== globe) return;
    syncBoundSource();
    if (!boundSource) return;

    const globusLayer = globe.planet.getLayerByName(olLayer.get("id"));
    if (!(globusLayer instanceof Vector)) return;

    const { width, height } = globe.planet?.camera ?? {};
    if (!width || !height) return;

    if (
      !olLayer.getVisible() ||
      !isGlobeLayerInZoomRange(EOxMap, globe, olLayer)
    ) {
      cancelInFlight();
      return;
    }

    const lonLatExtent = getGlobeLonLatExtent(globe);
    const boxes = normalizeLonLatBoxes(lonLatExtent);
    if (areBoxesCovered(boxes, completedBoxes)) return;
    if (
      activeController &&
      inFlightBoxes &&
      areBoxesCovered(boxes, inFlightBoxes)
    ) {
      return;
    }

    cancelInFlight();
    const controller = new AbortController();
    activeController = controller;
    inFlightBoxes = boxes;
    const sourceAtStart = boundSource;

    (async () => {
      for await (const batch of sourceAtStart.streamFeaturesInExtent(
        lonLatExtent,
        "EPSG:4326",
        "EPSG:4326",
        { skipIds: loadedIds, signal: controller.signal },
      )) {
        if (
          controller.signal.aborted ||
          disposed ||
          !EOxMap.globeEnabled ||
          EOxMap.globe !== globe ||
          /** @type {any} */ (olLayer).getSource?.() !== sourceAtStart ||
          globe.planet.getLayerByName(olLayer.get("id")) !== globusLayer
        ) {
          controller.abort();
          return;
        }
        const newFeatures = batch.filter(
          (/** @type {import("ol/Feature").default} */ feature) => {
            const fid = feature.getId();
            if (
              !feature.getGeometry() ||
              (fid !== undefined && loadedIds.has(fid))
            ) {
              return false;
            }
            if (fid !== undefined) loadedIds.add(fid);
            return true;
          },
        );
        if (newFeatures.length > 0) {
          appendGlobeVectorFeatures(EOxMap, olLayer, globusLayer, newFeatures);
        }
      }
      if (!controller.signal.aborted && !disposed) {
        completedBoxes.push(...boxes);
      }
    })()
      .catch((error) => {
        if (error?.name !== "AbortError" && !controller.signal.aborted) {
          console.warn(error);
        }
      })
      .finally(() => {
        if (activeController === controller) {
          activeController = null;
          inFlightBoxes = null;
        }
      });
  };

  const debouncedLoad = debounce(loadVisiblePatch, 100);

  const schedule = () => {
    debouncedLoad.cancel();
    if (microtaskQueued || disposed) return;
    microtaskQueued = true;
    queueMicrotask(() => {
      microtaskQueued = false;
      loadVisiblePatch();
    });
  };

  const scheduleAfterSync = () => {
    queueMicrotask(() => {
      if (!disposed) schedule();
    });
  };

  const onViewChange = () => {
    if (disposed || !boundSource) return;
    if (activeController && inFlightBoxes) {
      const stillInFlight =
        olLayer.getVisible() &&
        isGlobeLayerInZoomRange(EOxMap, globe, olLayer) &&
        areBoxesCovered(
          normalizeLonLatBoxes(getGlobeLonLatExtent(globe)),
          inFlightBoxes,
        );
      if (!stillInFlight) cancelInFlight();
    }
    debouncedLoad();
  };

  const onMoveEnd = () => {
    if (disposed || !boundSource) return;
    schedule();
  };

  globe.planet?.camera?.events?.on("viewchange", onViewChange);
  globe.planet?.camera?.events?.on("moveend", onMoveEnd);

  let currentView = EOxMap?.map?.getView?.();
  currentView?.on("propertychange", onViewChange);
  const onMapViewSwap = () => {
    currentView?.un("propertychange", onViewChange);
    currentView = EOxMap?.map?.getView?.();
    currentView?.on("propertychange", onViewChange);
    onViewChange();
  };
  EOxMap?.map?.on?.("change:view", onMapViewSwap);

  return {
    schedule,
    scheduleAfterSync,
    dispose() {
      if (disposed) return;
      disposed = true;
      debouncedLoad.cancel();
      cancelInFlight();
      if (sourceClearKey) {
        unByKey(sourceClearKey);
        sourceClearKey = null;
      }
      currentView?.un("propertychange", onViewChange);
      EOxMap?.map?.un?.("change:view", onMapViewSwap);
      globe.planet?.camera?.events?.off("viewchange", onViewChange);
      globe.planet?.camera?.events?.off("moveend", onMoveEnd);
    },
  };
}

/**
 * Mirrors the OpenLayers rendering order onto the OpenGlobus layers by
 * assigning each globe layer a z-index equal to its position in the OL render
 * order (bottom = 0). The OL order is derived from the layer states array
 * (which respects nested groups) stably sorted by `zIndex`, exactly as the OL
 * map renderer does.
 *
 * Limitation: OpenGlobus always renders base layers (`isBaseLayer`) below all
 * other tile layers and renders vector layers in a separate pass above tile
 * layers, so the order is only reflected within those categories.
 *
 * @param {import("../../main").EOxMap} EOxMap - Instance of EOxMap class.
 * @param {import("@openglobus/og").Globe} globe - The OpenGlobus globe instance.
 */
export const syncGlobeLayerOrder = (EOxMap, globe) => {
  if (!globe?.planet || !EOxMap?.map) return;
  const states = EOxMap.map
    .getLayerGroup()
    .getLayerStatesArray()
    .map((state, index) => ({ state, index }))
    .sort(
      (a, b) =>
        (a.state.zIndex ?? 0) - (b.state.zIndex ?? 0) || a.index - b.index,
    );

  states.forEach(({ state }, i) => {
    const id = state.layer.get("id");
    if (id === undefined) return;
    const globusLayer = globe.planet.getLayerByName(id);
    if (globusLayer && globusLayer.getZIndex() !== i) {
      globusLayer.setZIndex(i);
    }
  });
};

/**
 * Listens for changes of the OL layer tree (adding, removing or reordering
 * layers in any nested collection, or `zIndex` changes) and re-syncs the
 * globe layer order. Calls are batched per animation frame so that e.g. a
 * `removeAt` + `insertAt` pair (as done by eox-layercontrol sorting) only
 * triggers a single sync.
 *
 * @param {import("../../main").EOxMap} EOxMap - Instance of EOxMap class.
 * @param {import("@openglobus/og").Globe} globe - The OpenGlobus globe instance.
 * @param {AbortSignal} [signal] Aborts the subscription and any queued animation frame.
 * @returns {import("ol/events").EventsKey} The listener key, to be removed via `unByKey`.
 */
export const watchGlobeLayerOrder = (EOxMap, globe, signal) => {
  /** @type {number | null} */
  let frame = null;
  let disposed = false;
  const key = EOxMap.map.getLayerGroup().on("change", () => {
    if (disposed || !EOxMap.globeEnabled || frame !== null) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      if (!disposed) syncGlobeLayerOrder(EOxMap, globe);
    });
  });
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    unByKey(key);
    if (frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  };
  if (signal?.aborted) dispose();
  else signal?.addEventListener("abort", dispose, { once: true });
  return key;
};

/**
 * Computes the camera orientation (as `look` point and `up` vector) that a
 * globe flight should end in, given a target `eye` position and optional `pitch` and `heading`.
 *
 * @param {import("@openglobus/og").Planet} planet - The OpenGlobus planet.
 * @param {Vec3} eye - Target camera position (cartesian).
 * @param {{pitch?: number, heading?: number}} options - Target pitch and heading in radians.
 * @param {number} [distance] - Distance of the returned look point from the eye.
 * @returns {{look: Vec3, up: Vec3}} Flight parameters for `camera.flyCartesian`.
 */
export const getGlobeTargetOrientation = (
  planet,
  eye,
  options,
  distance = 1,
) => {
  // default flight orientation: looking at the planet center, north up
  const forward = eye.getNormal().negateTo();
  const defaultUp = Vec3.proj_b_to_plane(Vec3.NORTH, forward).normalize();
  const defaultRotation = Quat.getLookRotation(forward, defaultUp).conjugate();

  // express it in the local planet frame (same as PlanetCamera.getPitch/getYaw)
  const frame = planet.getFrameRotation(eye);
  const local = frame.conjugate().inverse().mul(defaultRotation);

  // same as PlanetCamera.setPitch/setYaw
  const rotation = new Quat().setPitchYawRoll(
    options?.pitch ?? local.getPitch(),
    options?.heading ?? local.getYaw(),
    local.getRoll(),
    frame,
  );
  const up = rotation.mulVec3(new Vec3(0, 1, 0));
  const backward = rotation.mulVec3(new Vec3(0, 0, 1));
  return { look: eye.sub(backward.scaleTo(Math.max(1, distance))), up };
};

/**
 * Initiates a 3D globe camera flight based on the OpenLayers animateOptions.
 * Supports flying to center/zoom, or to an extent.
 * Supports `pitch` and `heading` (radians) in the animateOptions, which are
 * animated together with the flight.
 *
 * @param {import("../../main").EOxMap} EOxMap
 * @param {object} animateToOptions
 * @param {import("ol/extent").Extent} [extent] - Extent to fly to, in the view projection; otherwise center/zoom.
 */
export const flyGlobeToState = (EOxMap, animateToOptions, extent) => {
  if (!EOxMap.globe || !EOxMap.globeEnabled) return;

  const planet = EOxMap.globe.planet;
  const duration = animateToOptions?.duration || 800;
  const hasOrientation =
    animateToOptions?.pitch !== undefined ||
    animateToOptions?.heading !== undefined;

  /**
   * Flies to the given eye position, animating pitch/heading if provided.
   *
   * @param {Vec3} eye
   */
  const flyWithOrientation = (eye) =>
    planet.camera.flyCartesian(eye, {
      duration,
      ...getGlobeTargetOrientation(
        planet,
        eye,
        animateToOptions,
        planet.ellipsoid.cartesianToLonLat(eye).height,
      ),
    });

  if (extent) {
    // Transform OL extent to EPSG:4326
    const minLonLat = transform(
      [extent[0], extent[1]],
      EOxMap.map.getView().getProjection().getCode(),
      "EPSG:4326",
    );
    const maxLonLat = transform(
      [extent[2], extent[3]],
      EOxMap.map.getView().getProjection().getCode(),
      "EPSG:4326",
    );
    const ogExtent = new OgExtent(
      new LonLat(minLonLat[0], minLonLat[1]),
      new LonLat(maxLonLat[0], maxLonLat[1]),
    );

    if (hasOrientation) {
      flyWithOrientation(planet.camera.getExtentPosition(ogExtent));
    } else {
      planet.camera.flyExtent(ogExtent, null, { duration });
    }
    return;
  }

  // Otherwise fly to center/zoom
  const { center, zoom } = EOxMap;
  if (!center || zoom === undefined) return;

  let currZoom = zoom - 1;
  if (!EOxMap.globeConfig?.useHighLOD) {
    currZoom = currZoom - 1;
  }
  const height = 21050000 / Math.pow(2, currZoom);
  const lonLat = new LonLat(center[0], center[1], Math.max(0, height));

  if (hasOrientation) {
    flyWithOrientation(planet.ellipsoid.lonLatToCartesian(lonLat));
  } else {
    planet.camera.flyLonLat(lonLat, { duration });
  }
};

/**
 * The 2D view center and zoom at which the globe frames an extent, for animating the view.
 * The 2D map is hidden on the globe, so it has no size to fit an extent into.
 *
 * @param {import("../../main").EOxMap} EOxMap
 * @param {import("ol/extent").Extent} extent - Extent in the view projection.
 * @param {number[]} [padding] - Padding in pixels: top, right, bottom, left.
 * @returns {{ center: import("ol/coordinate").Coordinate, zoom: number }}
 */
export const getGlobeViewForExtent = (
  EOxMap,
  extent,
  padding = [0, 0, 0, 0],
) => {
  const { planet } = EOxMap.globe;
  const projection = EOxMap.map.getView().getProjection().getCode();
  const [west, south, east, north] = transformExtent(
    extent,
    projection,
    "EPSG:4326",
  );
  const eye = planet.camera.getExtentPosition(
    new OgExtent(new LonLat(west, south), new LonLat(east, north)),
  );
  const { lon, lat, height } = planet.ellipsoid.cartesianToLonLat(eye);
  // Moves the camera back until the extent fits between the paddings.
  const { clientWidth: width, clientHeight: canvasHeight } =
    planet.renderer.handler.canvas;
  const [top, right, bottom, left] = padding;
  const scale = Math.max(
    width / (width - left - right),
    canvasHeight / (canvasHeight - top - bottom),
  );
  return {
    center: transform([lon, lat], "EPSG:4326", projection),
    zoom:
      Math.log2(21050000 / Math.max(height * scale, 1)) +
      (EOxMap.globeConfig?.useHighLOD ? 1 : 2),
  };
};
/**
 * The features the globe loaded for a vector layer, in EPSG:4326.
 *
 * @param {import("../../main").EOxMap} EOxMap
 * @param {string} layerId
 * @returns {import("ol/Feature").default[]}
 */
export function getGlobeLayerFeatures(EOxMap, layerId) {
  const globusLayer = EOxMap.globe.planet.getLayerByName(layerId);
  return globusLayer instanceof Vector
    ? (layerFeatures.get(globusLayer) ?? [])
    : [];
}
