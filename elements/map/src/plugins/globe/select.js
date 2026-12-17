import { mercator, utils, Vector, Entity } from "@openglobus/og";
import { dispatchElementEvent } from "@eox/elements-utils";
import Feature from "ol/Feature";
import ImageWMS from "ol/source/ImageWMS.js";
import TileWMS from "ol/source/TileWMS.js";
import registerProj4 from "../../helpers/register-proj4";
import VectorSource from "ol/source/Vector.js";
import proj4 from "proj4";
import { transform } from "../../helpers/index.js";
import { flatStyleLikeToStyleFunction } from "ol/render/canvas/style.js";
import { translateOLStyleExpressions, entityFeatures } from "./openglobus.js";
import { pickGlobeLonLat } from "./controls.js";
import { GEOMETRY_STYLE_SETTERS } from "../../enums/index.js";

/**
 * @typedef {import("../../main").EOxMap} EOxMap
 * @typedef {import("../../helpers/select").EOxSelectInteraction} EOxSelectInteraction
 * @typedef {import("@openglobus/og").LonLat} LonLat
 */

/**
 * OpenGlobus layers which have globe select listeners attached.
 * Used to decide whether a globe click hit a selectable layer.
 * @type {WeakSet<object>}
 */
const selectableGlobusLayers = new WeakSet();

/**
 * Original styles of globe entities currently highlighted by a select interaction.
 * @type {WeakMap<object, Record<string, any>>}
 */
const highlightedEntities = new WeakMap();

/**
 * Applies the `style` of a select interaction to a globe vector entity,
 * mirroring the highlight style of the 2D select interaction.
 *
 * @param {any} entity - The OpenGlobus entity.
 * @param {import("../../types").SelectOptions["style"]} style - The OL flat style of the select interaction.
 */
export function highlightGlobeEntity(entity, style) {
  if (!entity || !style) return;
  const { geometry, billboard } = translateOLStyleExpressions(
    flatStyleLikeToStyleFunction(style),
    entityFeatures.get(entity) ?? new Feature(entity.properties),
  );
  const original = highlightedEntities.get(entity) || {};
  if (entity.geometry) {
    Object.entries(geometry || {}).forEach(([key, value]) => {
      const setter = GEOMETRY_STYLE_SETTERS[key];
      if (!setter || value === undefined) return;
      if (!(key in original)) {
        const current = entity.geometry._style[key];
        original[key] = current?.clone ? current.clone() : current;
      }
      entity.geometry[setter](
        typeof value === "number" ? value : utils.createColorRGBA(value),
      );
    });
    entity.geometry.bringToFront();
  }
  if (entity.billboard && billboard) {
    original.billboard ??= {
      src: entity.billboard.getSrc(),
      size: [entity.billboard.getWidth(), entity.billboard.getHeight()],
    };
    // Size 0 lets og take the image's own size.
    entity.billboard.setSize(...(billboard.size ?? [0, 0]));
    entity.billboard.setSrc(billboard.src);
  }
  original.style = style;
  highlightedEntities.set(entity, original);
}

/**
 * Restores the original style of a highlighted globe vector entity.
 *
 * @param {any} entity - The OpenGlobus entity.
 */
export function resetGlobeEntity(entity) {
  const original = highlightedEntities.get(entity);
  if (!original) return;
  const { billboard, style: _style, ...geometry } = original;
  Object.entries(geometry).forEach(([key, value]) =>
    entity.geometry[GEOMETRY_STYLE_SETTERS[key]](value),
  );
  if (billboard) {
    // og applies a cached image's size inside setSrc, so set the size first.
    entity.billboard.setSize(...billboard.size);
    entity.billboard.setSrc(billboard.src);
  }
  highlightedEntities.delete(entity);
}

/**
 * Highlights an entity again after its base style changed, so the highlight
 * stays on top and a later reset restores the new style.
 *
 * @param {any} entity - The OpenGlobus entity.
 */
export function reapplyGlobeHighlight(entity) {
  const original = highlightedEntities.get(entity);
  if (!original) return;
  highlightedEntities.delete(entity);
  highlightGlobeEntity(entity, original.style);
}

/**
 * Mirrors the features a layer's select interactions highlight by id (`highlightById`) on its globe entities.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {import("ol/layer/Base").default} olLayer - The OL layer of the globe entities.
 * @param {import("@openglobus/og").Entity[]} [entities] - Only these entities of the layer, e.g. newly added ones; all by default.
 */
export function highlightGlobeEntitiesById(EOxMap, olLayer, entities) {
  const ogLayer = EOxMap.globe?.planet.getLayerByName(olLayer.get("id"));
  if (!(ogLayer instanceof Vector)) return;
  (entities ?? ogLayer.getEntities()).forEach((entity) => {
    // Later interactions draw on top, as their select layers do in 2D.
    resetGlobeEntity(entity);
    getSelectionStyles(EOxMap, olLayer, entity).forEach((style) =>
      highlightGlobeEntity(entity, style),
    );
  });
}

/**
 * The styles of the select interactions that have this entity's feature selected, in interaction order.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {import("ol/layer/Base").default} olLayer - The OL layer of the entity.
 * @param {import("@openglobus/og").Entity} entity - The globe entity.
 * @returns {Array<import("../../types").SelectOptions["style"]>}
 */
function getSelectionStyles(EOxMap, olLayer, entity) {
  const feature = entityFeatures.get(entity);
  if (!feature) return [];
  return (
    Object.values(EOxMap.selectInteractions || {})
      .filter(
        (interaction) =>
          interaction.selectLayer?.get("id") === olLayer.get("id") &&
          interaction.selectedFids?.includes(interaction.getId(feature)),
      )
      // The 2D select layer holds `style` or the style of a custom select `layer`.
      .map(
        (interaction) =>
          interaction.selectStyleLayer?.get("_jsonDefinition")?.style,
      )
      .filter(Boolean)
  );
}

/**
 * Returns the active select interactions (with tooltip) registered for a given OL layer.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {import("ol/layer/Base").default} olLayer - The OL layer the globus layer was created from.
 * @returns {Array<EOxSelectInteraction>}
 */
export function getGlobeSelectInteractions(EOxMap, olLayer) {
  return Object.values(EOxMap.selectInteractions || {}).filter(
    (interaction) =>
      interaction.tooltip &&
      (interaction.selectLayer === olLayer ||
        interaction.selectLayer?.get("id") === olLayer.get("id")),
  );
}

/**
 * Reads the raw band values of an OpenGlobus `GeoTIFFLayer` at a given LonLat,
 * using the decoded rasters of the currently rendered tile.
 *
 * @param {import("@openglobus/og").Globe} globe - The OpenGlobus globe instance.
 * @param {any} geoTIFFLayer - The OpenGlobus `GeoTIFFLayer`.
 * @param {LonLat} lonLat - The picked location.
 * @returns {Array<number> | null} The band values, or `null` if no data is available.
 */
export function pickGeoTIFFValues(globe, geoTIFFLayer, lonLat) {
  if (!lonLat) return null;

  // Find the rendered quadtree leaf segment containing this LonLat
  const renderedNodes = /** @type {any} */ (globe.planet.quadTreeStrategy)
    ._renderedNodes;
  const segment = renderedNodes
    ?.map((node) => node.segment)
    .find((seg) => seg?._extentLonLat?.isInside(lonLat));
  if (!segment) return null;

  // Retrieve the decoded raster data from the GeoTIFFLayer cache
  const tileData = geoTIFFLayer._rasterCache?.get(
    `${segment.tileZoom}_${segment.tileX}_${segment.tileY}`,
  );
  if (!tileData?.rasters?.length) return null;

  // Compute relative pixel position within the tile
  let u, v;
  if (segment._projection?.code === "EPSG:3857") {
    const merc = mercator.forward(lonLat);
    const ext = segment._extent;
    u =
      (merc.lon - ext.southWest.lon) / (ext.northEast.lon - ext.southWest.lon);
    v =
      (ext.northEast.lat - merc.lat) / (ext.northEast.lat - ext.southWest.lat);
  } else {
    const ext = segment._extentLonLat;
    u =
      (lonLat.lon - ext.southWest.lon) /
      (ext.northEast.lon - ext.southWest.lon);
    v =
      (ext.northEast.lat - lonLat.lat) /
      (ext.northEast.lat - ext.southWest.lat);
  }

  const { width, height = width } = tileData;
  const px = Math.max(0, Math.min(width - 1, Math.floor(u * width)));
  const py = Math.max(0, Math.min(height - 1, Math.floor(v * height)));
  const pixelIndex = py * width + px;

  const values = tileData.rasters.map((raster) => raster[pixelIndex]);
  const nodata = geoTIFFLayer.nodata;
  if (
    values[0] === undefined ||
    Number.isNaN(values[0]) ||
    (nodata !== null && nodata !== undefined && values[0] === nodata)
  ) {
    return null;
  }
  return values;
}

/**
 * Converts band values into tooltip properties (`band1`, `band2`, ...).
 * Returns `null` if all values are zero, mirroring the 2D WebGLTile behaviour.
 *
 * @param {Array<number> | null} values - The band values.
 * @returns {Record<string, number> | null}
 */
export function bandValuesToProperties(values) {
  if (!values?.length || values.every((value) => value === 0)) return null;
  return Object.fromEntries(values.map((value, i) => [`band${i + 1}`, value]));
}

/**
 * Extracts the feature properties from a GetFeatureInfo JSON response.
 *
 * @param {string} responseText - The raw response of the GetFeatureInfo request.
 * @returns {Record<string, any> | null}
 */
export function parseFeatureInfoResponse(responseText) {
  if (!responseText) return null;
  let json;
  try {
    json = JSON.parse(responseText);
  } catch {
    return null;
  }
  if (json.type === "FeatureCollection" && json.features?.length > 0) {
    return json.features[0].properties || {};
  }
  if (json.type === "Feature") {
    return json.properties || {};
  }
  return null;
}

/**
 * Returns the picked coordinates of a LonLat, transformed to the projection
 * configured in the select options (defaults to EPSG:4326).
 *
 * @param {LonLat} lonLat - The picked location.
 * @param {import("../../types").SelectOptions} options - The select options.
 * @returns {{lon: string, lat: string}}
 */
function pickedCoordinate(lonLat, options) {
  if (options?.projection && !proj4.defs(options.projection.name)) {
    proj4.defs(options.projection.name, options.projection.proj4_string);
    registerProj4();
  }
  const coordinates = transform(
    [lonLat.lon, lonLat.lat],
    "EPSG:4326",
    options?.projection?.name || "EPSG:4326",
  );
  return {
    lon: coordinates[0].toFixed(options?.precision || 2),
    lat: coordinates[1].toFixed(options?.precision || 2),
  };
}

/**
 * Returns the globe tooltip wrapper element, if mounted.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @returns {HTMLElement | null}
 */
function getTooltipWrapper(EOxMap) {
  return EOxMap.shadowRoot?.querySelector(".eox-map-globe-tooltip") || null;
}

/**
 * Hides the globe tooltip.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 */
export function hideGlobeTooltip(EOxMap) {
  const wrapper = getTooltipWrapper(EOxMap);
  if (wrapper) wrapper.style.display = "none";
}

/**
 * Shows the tooltip of a select interaction for a feature at a pixel of the globe.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {EOxSelectInteraction} interaction - The select interaction.
 * @param {import("ol/Feature").FeatureLike} feature - The feature to show.
 * @param {number[]} pixel - Pixel in the map element.
 */
export function placeGlobeTooltip(EOxMap, interaction, feature, [x, y]) {
  const wrapper = getTooltipWrapper(EOxMap);
  if (!wrapper || !interaction.tooltipElement) return;
  // @ts-expect-error TODO
  interaction.tooltipElement.feature = feature;
  const xTranslate = x > EOxMap.offsetWidth / 2 ? "-100%" : "0";
  const yTranslate = y > EOxMap.offsetHeight / 2 ? "-100%" : "0";
  wrapper.style.transform = `translate(${x}px, ${y}px) translate(${xTranslate}, ${yTranslate})`;
  wrapper.style.display = "block";
}

/**
 * Shows the tooltip of a select interaction at the picked pixel in globe mode,
 * and dispatches the `select` event on the map.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {EOxSelectInteraction} interaction - The select interaction.
 * @param {Record<string, any> | null} properties - The properties to render; hides the tooltip if `null`.
 * @param {any} event - The OpenGlobus mouse state.
 * @param {LonLat} [lonLat] - The picked location.
 * @param {string | number} [id] - The id of the picked vector feature.
 */
export function showGlobeTooltip(
  EOxMap,
  interaction,
  properties,
  event,
  lonLat,
  id,
) {
  if (!properties) {
    hideGlobeTooltip(EOxMap);
    return;
  }
  const { options } = interaction;
  const feature = new Feature({
    ...properties,
    ...(options?.coordinates && lonLat
      ? pickedCoordinate(lonLat, options)
      : {}),
  });
  if (id !== undefined) feature.setId(id);
  placeGlobeTooltip(EOxMap, interaction, feature, [event.pos.x, event.pos.y]);

  const isHover = (options.condition || "click") === "pointermove";

  /**
   * Fired when a feature (or raster pixel) is selected in globe mode.
   */
  dispatchElementEvent(EOxMap, "select", {
    detail: {
      id: options.id,
      originalEvent: event,
      feature,
    },
    bubbles: false,
    composed: false,
    activity: !isHover,
    action: "select",
    originalEvent: event,
  });
}

/**
 * Picks the properties for a select interaction at the given event and shows the tooltip.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {EOxSelectInteraction} interaction - The select interaction.
 * @param {import("ol/layer/Base").default} olLayer - The OL layer.
 * @param {any} ogLayer - The OpenGlobus layer.
 * @param {any} event - The OpenGlobus mouse state.
 */
function pickAndShow(EOxMap, interaction, olLayer, ogLayer, event) {
  const globe = EOxMap.globe;
  if (!globe) return;
  const lonLat = pickGlobeLonLat(globe.planet, event.pos);

  // WMS: request GetFeatureInfo through the OL source
  const source = /** @type {any} */ (olLayer).getSource?.();
  if (source instanceof ImageWMS || source instanceof TileWMS) {
    if (!lonLat) return;
    const height = globe.planet.camera.getHeight();
    const zoom =
      Math.log2(21050000 / height) + (EOxMap.globeConfig?.useHighLOD ? 1 : 2);
    const resolution = 156543.03392804097 / Math.pow(2, zoom);
    const url = source.getFeatureInfoUrl(
      transform([lonLat.lon, lonLat.lat], "EPSG:4326", "EPSG:3857"),
      resolution,
      "EPSG:3857",
      { INFO_FORMAT: "application/json" },
    );
    if (url) {
      fetch(url)
        .then((response) => response.text())
        .then((text) =>
          showGlobeTooltip(
            EOxMap,
            interaction,
            parseFeatureInfoResponse(text),
            event,
            lonLat,
          ),
        );
    }
    return;
  }

  // GeoTIFF: read raw band values from the decoded tile rasters
  if (ogLayer._rasterCache) {
    showGlobeTooltip(
      EOxMap,
      interaction,
      bandValuesToProperties(pickGeoTIFFValues(globe, ogLayer, lonLat)),
      event,
      lonLat,
    );
  }
}

/**
 * Attaches the select (tooltip) listeners of an OL layer to its OpenGlobus counterpart.
 * Interactions are resolved at event time, so interactions added later are picked up too.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {import("ol/layer/Base").default} olLayer - The OL layer.
 * @param {any} ogLayer - The OpenGlobus layer (GeoTIFFLayer, WMS or Vector).
 */
export function attachGlobeSelect(EOxMap, olLayer, ogLayer) {
  if (!EOxMap || !ogLayer?.events) return;
  selectableGlobusLayers.add(ogLayer);
  // Vectors select through the globe-wide pointer events, as in 2D.
  if (ogLayer instanceof Vector) return;

  /**
   * @param {"click" | "pointermove"} condition
   * @returns {(event: any) => void}
   */
  const handler = (condition) => (event) => {
    const interactions = getGlobeSelectInteractions(EOxMap, olLayer).filter(
      (interaction) =>
        interaction.active &&
        (interaction.options.condition || "click") === condition,
    );
    const source = /** @type {any} */ (olLayer).getSource?.();
    const isWMS = source instanceof ImageWMS || source instanceof TileWMS;
    interactions
      // WMS GetFeatureInfo is only requested on click, as in 2D
      .filter(() => !(isWMS && condition === "pointermove"))
      .forEach((interaction) =>
        pickAndShow(EOxMap, interaction, olLayer, ogLayer, event),
      );
  };

  ogLayer.events.on("lclick", handler("click"));
  ogLayer.events.on("mousemove", handler("pointermove"));
  ogLayer.events.on("mouseleave", () => {
    if (
      getGlobeSelectInteractions(EOxMap, olLayer).some(
        (interaction) => interaction.options.condition === "pointermove",
      )
    ) {
      hideGlobeTooltip(EOxMap);
    }
  });
}

/**
 * Runs the select interactions of vector layers on globe clicks and pointer moves,
 * as OL runs them on map events: each gets the feature under the pointer, or none.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {HTMLElement} globeDiv - The globe container element.
 */
export function mountGlobeSelection(EOxMap, globeDiv) {
  const { renderer } = EOxMap.globe;
  renderer.events.on("lclick", (/** @type {any} */ event) =>
    selectAtGlobePointer(EOxMap, "click", event),
  );
  renderer.events.on("mousemove", (/** @type {any} */ event) => {
    // og does not update the picked object while dragging.
    if (event.leftButtonHold) return;
    selectAtGlobePointer(EOxMap, "pointermove", event);
    renderer.handler.canvas.style.cursor = getGlobeCursor(
      EOxMap,
      event.pickingObject,
    );
  });
  globeDiv.addEventListener("pointerleave", () => {
    getVectorSelectInteractions(EOxMap, "pointermove").forEach((interaction) =>
      interaction.pointerLeaveListener(),
    );
    renderer.handler.canvas.style.cursor = "auto";
  });
}

/**
 * Runs the vector select interactions of a condition for a globe pointer event.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {"click" | "pointermove"} condition - The interaction condition.
 * @param {any} event - The OpenGlobus mouse state.
 */
function selectAtGlobePointer(EOxMap, condition, event) {
  const interactions = getVectorSelectInteractions(EOxMap, condition);
  if (!interactions.length) return;
  const entity =
    event.pickingObject instanceof Entity ? event.pickingObject : undefined;
  const pointer = getGlobePointer(EOxMap, event, entity);
  interactions.forEach((interaction) =>
    interaction.selectFeature(
      entity?.layer?.name === interaction.selectLayer.get("id")
        ? getSourceFeature(interaction, entity)
        : undefined,
      pointer,
    ),
  );
}

/**
 * The select interactions of a condition that select vector features.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {"click" | "pointermove"} condition - The interaction condition.
 * @returns {Array<EOxSelectInteraction>}
 */
function getVectorSelectInteractions(EOxMap, condition) {
  return Object.values(EOxMap.selectInteractions || {}).filter(
    (interaction) =>
      interaction.selectFeature &&
      (interaction.options.condition || "click") === condition,
  );
}

/**
 * Where a globe pointer event happened, as a select interaction expects it.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {any} event - The OpenGlobus mouse state.
 * @param {Entity | undefined} entity - The entity under the pointer.
 * @returns {import("../../types").SelectPointer}
 */
function getGlobePointer(EOxMap, event, entity) {
  // Picking reads the depth buffer, so only pick over an entity.
  const lonLat =
    entity && EOxMap.globe.planet.getLonLatFromPixelTerrain(event.pos);
  return {
    pixel: [event.pos.x, event.pos.y],
    coordinate: lonLat
      ? transform(
          [lonLat.lon, lonLat.lat],
          "EPSG:4326",
          EOxMap.map.getView().getProjection().getCode(),
        )
      : undefined,
    originalEvent: event,
  };
}

/**
 * The layer's own feature behind a globe entity; the globe draws a copy of it.
 * Falls back to the copy while the layer has not loaded its features.
 *
 * @param {EOxSelectInteraction} interaction - The select interaction.
 * @param {Entity} entity - The globe entity.
 * @returns {import("ol/Feature").default | undefined}
 */
function getSourceFeature(interaction, entity) {
  const copy = entityFeatures.get(entity);
  if (!copy) return undefined;
  const id = interaction.getId(copy);
  const source = interaction.selectLayer.getSource();
  const features = source instanceof VectorSource ? source.getFeatures() : [];
  const sourceFeature = features.find(
    (feature) => interaction.getId(feature) === id,
  );
  return sourceFeature ?? getMapFeature(interaction.eoxMap, copy);
}

/**
 * The map's version of a globe feature: a clone moved from EPSG:4326 into the view projection.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {import("ol/Feature").default} globeFeature - The globe's copy of a feature.
 * @returns {import("ol/Feature").default}
 */
export function getMapFeature(EOxMap, globeFeature) {
  const feature = globeFeature.clone();
  feature.setId(globeFeature.getId());
  feature
    .getGeometry()
    ?.transform("EPSG:4326", EOxMap.map.getView().getProjection());
  return feature;
}

/**
 * The cursor over a globe entity: as in 2D, a pointer over clickable features.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {unknown} picked - The object under the pointer.
 * @returns {string}
 */
function getGlobeCursor(EOxMap, picked) {
  if (!(picked instanceof Entity)) return "auto";
  const clickable = getVectorSelectInteractions(EOxMap, "click").find(
    (interaction) =>
      interaction.active &&
      interaction.selectLayer.get("id") === picked.layer?.name,
  );
  return clickable ? clickable.options.cursor || "pointer" : "auto";
}

/**
 * Moves the shared tooltip element from the OL overlay into the globe container,
 * and hides it when clicking outside a selectable layer or leaving the globe.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {HTMLElement} globeDiv - The globe container element.
 */
export function mountGlobeTooltip(EOxMap, globeDiv) {
  const overlay = EOxMap.map.getOverlayById("eox-map-tooltip");
  const tooltipElement = overlay?.getElement();
  if (!tooltipElement || getTooltipWrapper(EOxMap)) return;

  const wrapper = document.createElement("div");
  wrapper.className = "eox-map-tooltip eox-map-globe-tooltip";
  Object.assign(wrapper.style, {
    position: "absolute",
    top: "0",
    left: "0",
    display: "none",
    pointerEvents: "none",
    zIndex: "1",
  });
  wrapper.appendChild(tooltipElement);
  globeDiv.appendChild(wrapper);

  EOxMap.globe?.renderer.events.on("lclick", (/** @type {any} */ event) => {
    const picked = event.pickingObject?._layer || event.pickingObject;
    if (!picked || !selectableGlobusLayers.has(picked)) {
      hideGlobeTooltip(EOxMap);
    }
  });
  globeDiv.addEventListener("pointerleave", () => hideGlobeTooltip(EOxMap));
}

/**
 * Hands the tooltip element back to the OL overlay when leaving globe mode.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 */
export function unmountGlobeTooltip(EOxMap) {
  const wrapper = getTooltipWrapper(EOxMap);
  const overlay = EOxMap.map.getOverlayById("eox-map-tooltip");
  if (!wrapper || !overlay) return;
  const tooltipElement = overlay.getElement();
  overlay.setPosition(undefined);
  // Re-setting the element re-appends it into the overlay container
  overlay.setElement(null);
  overlay.setElement(tooltipElement);
  wrapper.remove();
}
