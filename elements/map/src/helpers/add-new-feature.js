// Import necessary OpenLayers formats
import GeoJSON from "ol/format/GeoJSON";
import { dispatchElementEvent } from "@eox/elements-utils";
import LineString from "ol/geom/LineString.js";
import Polygon from "ol/geom/Polygon.js";
import { getArea, getLength } from "ol/sphere";
import { getUid } from "ol/util.js";
import { READ_FEATURES_OPTIONS } from "../enums";

/**
 * Adds new features to a specified vector layer from drawing/upload/input change events.
 * This function supports handling both single and multiple features.
 *
 * @param {import("ol/interaction/Draw").DrawEvent | import("ol/interaction/DragAndDrop").DragAndDropEvent | { features: Array<import("ol/Feature").default> }} e - The event object from drawing or drag-and-drop actions, containing the features.
 * @param {import("ol/layer").Vector} vectorLayer - The vector layer to which features will be added.
 * @param {import("../main").EOxMap} EOxMap - The EOxMap instance for dispatching custom events and adjusting the view.
 * @param {boolean} isDraw - Optional. If true, indicates the features come from a drawing event.
 * @param {boolean} replaceFeatures - Optional. If true, existing features in the layer are cleared before adding new ones.
 * @param {boolean} animate - Optional. If true, the map will animate to the new features.
 * @param {boolean} isUser - Whether the feature addition was user-initiated.
 * @param {boolean} fitView - Whether to fit the view after adding non-drawn features.
 */
export default function addNewFeature(
  e,
  vectorLayer,
  EOxMap,
  isDraw = false,
  replaceFeatures = false,
  animate = true,
  isUser = isDraw,
  fitView = true,
) {
  // Determine the source of the features based on the event type and isDraw flag.
  // @ts-expect-error - Property 'feature' does not exist on type 'DrawEvent | DragAndDropEvent
  const features = /** @type {Array} **/ (isDraw ? [e.feature] : e.features);

  if (replaceFeatures) vectorLayer.getSource().clear(); // Clear the layer's existing features if the replace flag is true.

  // Check for multiple features when not permitted by the layer configuration.
  const currFeatures = vectorLayer.getSource().getFeatures();
  if (
    !vectorLayer.get("multipleFeatures") &&
    (currFeatures.length || features.length > 1)
  )
    return console.error("Multiple features detected!");

  // Process each feature: calculate measurements for lines and polygons, assign unique IDs.
  features.forEach((feature) => {
    const geom = feature.getGeometry();

    // Calculate and set the measure based on geometry type.
    if (geom instanceof LineString) {
      const length = getLength(geom, {
        radius: 6378137,
        projection: EOxMap.projection,
      });
      feature.set("measure", length);
    } else if (geom instanceof Polygon) {
      const area = getArea(geom, {
        radius: 6378137,
        projection: EOxMap.projection,
      });
      feature.set("measure", area);
    }

    // Assign a unique ID to each feature for identification.
    const uid = getUid(feature);
    feature.set("id", uid);
    feature.setId(uid);
  });

  // Draw events add features themselves. Other callers can add without fitting.
  if (!isDraw && features.length) {
    vectorLayer.getSource().addFeatures(features);
    if (fitView) {
      EOxMap.map.getView().fit(
        vectorLayer.getSource().getExtent(),
        EOxMap.animationOptions || {
          duration: animate ? 750 : 0,
        },
      );
    }
  }

  // Convert features to GeoJSON and dispatch custom events for drawing end or feature addition.
  const format = new GeoJSON();
  const geoJsonObject = JSON.parse(
    format.writeFeatures(features, READ_FEATURES_OPTIONS),
  );

  if (isDraw || replaceFeatures)
    dispatchEvt(
      EOxMap,
      "drawend",
      e,
      geoJsonObject,
      Boolean(isDraw),
      Boolean(isUser),
    );
  dispatchEvt(
    EOxMap,
    "addfeatures",
    e,
    geoJsonObject,
    Boolean(!isDraw && isUser),
    Boolean(isUser),
  );
}

/**
 * Dispatches a custom event on the provided EOxMap instance with specified details.
 *
 * @param {import("../main").EOxMap} EOxMap - The EOxMap instance on which the custom event will be dispatched.
 * @param {string} type - A string specifying the type of the event to be dispatched.
 * @param {import("ol/interaction/Draw").DrawEvent | import("ol/interaction/DragAndDrop").DragAndDropEvent | { features: any }} e - An event object which can be of type DrawEvent, DragAndDropEvent, or an object with a features property.
 * @param {{ [p: string]: any }} geoJSON - An object representing GeoJSON data associated with the event.
 * @param {boolean} [activity=false] - Whether the feature addition was user activity.
 * @param {boolean} [isUser=activity] - Whether the feature addition was initiated by a user.
 */
function dispatchEvt(
  EOxMap,
  type,
  e,
  geoJSON,
  activity = false,
  isUser = activity,
) {
  const originalEvent =
    "originalEvent" in e
      ? e.originalEvent
      : typeof Event !== "undefined" && e instanceof Event
        ? e
        : undefined;
  const event = dispatchElementEvent(EOxMap, type, {
    detail: {
      originalEvent: e,
      geoJSON,
    },
    activity,
    action: type,
    originalEvent,
  });
  event.isUser = isUser;
}
