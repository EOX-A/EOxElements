import { unByKey } from "ol/Observable.js";
import { toFeature } from "ol/render/Feature";

/**
 * Resolves and selects features on the configured selection layer from scalar
 * property values or serialized feature objects.
 *
 * @param {import("../../main").EOxDrawTools} EoxDrawTool - The drawing tool instance.
 * @param {unknown} values - Feature value or array of feature values to select.
 * @param {{ featureProperty?: string }} [options] - Selection lookup options.
 */
export default function selectFeaturesMethod(
  EoxDrawTool,
  values,
  options = {},
) {
  EoxDrawTool.cancelPendingSelection?.();

  if (values === undefined || values === null || values === "") {
    if (EoxDrawTool.drawLayer) {
      EoxDrawTool.drawLayer.getSource().clear();
    }
    EoxDrawTool.drawnFeatures = [];
    return;
  }

  const rawTargets = Array.isArray(values) ? values : [values];
  const targets = rawTargets.filter(
    (val) =>
      val !== undefined &&
      val !== null &&
      val !== "" &&
      !(
        typeof val === "object" &&
        !Array.isArray(val) &&
        Object.keys(val).length === 0
      ),
  );
  if (!targets.length || !EoxDrawTool.layerId || !EoxDrawTool.eoxMap) {
    return;
  }

  const featureProperty = options.featureProperty;
  const eoxMap = EoxDrawTool.eoxMap;
  const olLayer =
    /** @type {import("ol/layer/Layer").default<import("ol/source/Source").default> | undefined} */ (
      eoxMap.getLayerById(EoxDrawTool.layerId)
    );
  if (!olLayer) {
    return;
  }

  /**
   * @param {import("ol/Feature").default | import("ol/render/Feature").default} candidate
   * @param {unknown} target
   */
  const matchesTarget = (candidate, target) => {
    if (target && typeof target === "object" && !Array.isArray(target)) {
      const targetRecord = /** @type {Record<string, unknown>} */ (target);
      const targetProps =
        (targetRecord.properties && typeof targetRecord.properties === "object"
          ? /** @type {Record<string, unknown>} */ (targetRecord.properties)
          : null) ||
        (targetRecord.values_ && typeof targetRecord.values_ === "object"
          ? /** @type {Record<string, unknown>} */ (targetRecord.values_)
          : null);

      if (
        featureProperty &&
        targetProps &&
        targetProps[featureProperty] !== undefined
      ) {
        return (
          String(candidate.get(featureProperty)) ===
          String(targetProps[featureProperty])
        );
      }
      if (featureProperty && targetRecord[featureProperty] !== undefined) {
        return (
          String(candidate.get(featureProperty)) ===
          String(targetRecord[featureProperty])
        );
      }
      const targetId =
        targetRecord.id ??
        targetRecord.id_ ??
        targetProps?.id ??
        targetProps?.ID;
      if (targetId !== undefined && targetId !== null) {
        const candidateId =
          candidate.getId?.() ?? candidate.get("id") ?? candidate.get("ID");
        if (
          candidateId !== undefined &&
          String(candidateId) === String(targetId)
        ) {
          return true;
        }
      }
      if (targetProps) {
        const entries = Object.entries(targetProps).filter(
          ([key, val]) =>
            key !== "geometry" &&
            val !== null &&
            (typeof val === "string" ||
              typeof val === "number" ||
              typeof val === "boolean"),
        );
        if (
          entries.length > 0 &&
          entries.every(([key, val]) => candidate.get(key) === val)
        ) {
          return true;
        }
      }
      return false;
    }

    if (featureProperty) {
      const propVal = candidate.get(featureProperty);
      if (propVal !== undefined && String(propVal) === String(target)) {
        return true;
      }
    }
    const candidateId =
      candidate.getId?.() ?? candidate.get("id") ?? candidate.get("ID");
    return candidateId !== undefined && String(candidateId) === String(target);
  };

  /**
   * @param {import("ol/Feature").default | import("ol/render/Feature").default} candidate
   * @returns {import("ol/Feature").default}
   */
  const normalizeFeature = (candidate) => {
    const geom = candidate.getGeometry();
    if (
      geom &&
      typeof (/** @type {any} */ (geom).getCoordinates) !== "function"
    ) {
      return toFeature(
        /** @type {import("ol/render/Feature").default} */ (candidate),
      );
    }
    return /** @type {import("ol/Feature").default} */ (candidate).clone();
  };

  /** @returns {Array<import("ol/Feature").default | import("ol/render/Feature").default>} */
  const collectLayerCandidates = () => {
    const layerSource = "getSource" in olLayer ? olLayer.getSource?.() : null;
    if (
      layerSource &&
      "getFeatures" in layerSource &&
      typeof layerSource.getFeatures === "function"
    ) {
      return layerSource.getFeatures();
    }
    if (
      "getFeaturesInExtent" in olLayer &&
      typeof olLayer.getFeaturesInExtent === "function" &&
      eoxMap.map
    ) {
      const size = eoxMap.map.getSize();
      if (!size || size[0] === 0 || size[1] === 0) {
        return [];
      }
      const extent = eoxMap.map.getView().calculateExtent(size);
      return olLayer.getFeaturesInExtent(extent) || [];
    }
    return [];
  };

  /** @type {(import("ol/Feature").default | null)[]} */
  const resolved = new Array(targets.length).fill(null);

  const applyResolved = () => {
    const matched = /** @type {import("ol/Feature").default[]} */ (
      resolved.filter(Boolean)
    );
    if (!matched.length || !EoxDrawTool.drawLayer) {
      return false;
    }
    const drawSource = EoxDrawTool.drawLayer.getSource();
    drawSource.clear();
    drawSource.addFeatures(matched);
    const event = new CustomEvent("addfeatures", {
      detail: { features: matched },
    });
    /** @type {CustomEvent & { isUser?: boolean }} */ (event).isUser = false;
    eoxMap.dispatchEvent(event);
    return resolved.every(Boolean);
  };

  const tryResolve = () => {
    const candidates = collectLayerCandidates();
    if (!candidates.length) {
      return false;
    }
    let newlyFound = false;
    for (let i = 0; i < targets.length; i++) {
      if (resolved[i]) continue;
      const match = candidates.find((c) => matchesTarget(c, targets[i]));
      if (match) {
        resolved[i] = normalizeFeature(match);
        newlyFound = true;
      }
    }
    if (newlyFound) {
      return applyResolved();
    }
    return resolved.every(Boolean);
  };

  if (tryResolve()) {
    return;
  }

  /** @type {import("ol/events").EventsKey[]} */
  const keys = [];
  const cleanup = () => {
    unByKey(keys);
    keys.length = 0;
    if (EoxDrawTool.cancelPendingSelection === cleanup) {
      EoxDrawTool.cancelPendingSelection = null;
    }
  };
  EoxDrawTool.cancelPendingSelection = cleanup;

  const onReadyCheck = () => {
    if (!EoxDrawTool.isConnected) {
      cleanup();
      return;
    }
    if (tryResolve()) {
      cleanup();
    }
  };

  const source = "getSource" in olLayer ? olLayer.getSource?.() : null;
  if (source && "getFeatures" in source) {
    const vectorSource = /** @type {import("ol/source/Vector").default} */ (
      source
    );
    keys.push(vectorSource.on("featuresloadend", onReadyCheck));
    keys.push(vectorSource.on("addfeature", onReadyCheck));
  } else if (eoxMap.map) {
    keys.push(eoxMap.map.on("rendercomplete", onReadyCheck));
    keys.push(olLayer.on("change", onReadyCheck));
    eoxMap.map.render();
  }
}
