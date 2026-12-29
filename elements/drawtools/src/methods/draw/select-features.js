import { unByKey } from "ol/Observable.js";
import { toFeature } from "ol/render/Feature";
import VectorTileLayer from "ol/layer/VectorTile.js";
import VectorSource from "ol/source/Vector.js";
import onDrawEndMethod from "./on-draw-end";

/**
 * Resolves and selects features on the configured selection layer from scalar
 * property values or serialized GeoJSON feature objects.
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

  const targets = [values]
    .flat()
    .filter(
      (v) =>
        v !== undefined &&
        v !== null &&
        v !== "" &&
        !(typeof v === "object" && !Object.keys(v).length),
    );
  if (!targets.length) {
    if (EoxDrawTool.drawLayer) {
      EoxDrawTool.drawLayer.getSource().clear();
      onDrawEndMethod(EoxDrawTool, false);
    } else {
      EoxDrawTool.drawnFeatures = [];
    }
    return;
  }
  const eoxMap = EoxDrawTool.eoxMap;
  const olLayer = EoxDrawTool.layerId
    ? /** @type {import("ol/layer/Layer").default<import("ol/source/Source").default> | undefined} */ (
        eoxMap?.getLayerById(EoxDrawTool.layerId)
      )
    : undefined;
  if (!olLayer || !eoxMap) return;

  const { featureProperty } = options;
  const clickSelect = eoxMap.selectInteractions?.SelectLayerClickInteraction;
  /** @param {import("ol/Feature").default | import("ol/render/Feature").default} f */
  const getKey = (f) =>
    featureProperty
      ? f.get(featureProperty)
      : (clickSelect?.getId?.(f) ?? f.getId?.() ?? f.get("id"));

  /**
   * @param {import("ol/Feature").default | import("ol/render/Feature").default} candidate
   * @param {unknown} target
   */
  const matchesTarget = (candidate, target) => {
    if (typeof target !== "object" || target === null) {
      const key = getKey(candidate);
      return key !== undefined && String(key) === String(target);
    }
    const record = /** @type {Record<string, any>} */ (target);
    const props =
      typeof record.getProperties === "function"
        ? record.getProperties()
        : record.properties;
    const targetKey = featureProperty
      ? (props?.[featureProperty] ?? record[featureProperty])
      : (record.id ?? props?.id);
    if (targetKey !== undefined && targetKey !== null) {
      const key = getKey(candidate);
      if (key !== undefined && String(key) === String(targetKey)) return true;
    }
    const entries = Object.entries(props ?? {}).filter(
      ([k, v]) =>
        k !== "geometry" &&
        (typeof v === "string" ||
          typeof v === "number" ||
          typeof v === "boolean"),
    );
    return (
      entries.length > 0 && entries.every(([k, v]) => candidate.get(k) === v)
    );
  };

  /** @returns {Array<import("ol/Feature").default | import("ol/render/Feature").default>} */
  const collectCandidates = () => {
    const source = "getSource" in olLayer ? olLayer.getSource?.() : null;
    if (source instanceof VectorSource) return source.getFeatures();
    if (olLayer instanceof VectorTileLayer && eoxMap.map) {
      const size = eoxMap.map.getSize();
      return size?.[0] && size?.[1]
        ? olLayer.getFeaturesInExtent(
            eoxMap.map.getView().calculateExtent(size),
          ) || []
        : [];
    }
    return [];
  };

  /** @type {(import("ol/Feature").default | null)[]} */
  const resolved = new Array(targets.length).fill(null);

  const tryResolve = () => {
    const candidates = collectCandidates();
    if (!candidates.length) return false;
    let newlyFound = false;
    targets.forEach((target, i) => {
      if (resolved[i]) return;
      const match = candidates.find((c) => matchesTarget(c, target));
      if (match) {
        resolved[i] =
          "clone" in match && typeof match.clone === "function"
            ? /** @type {import("ol/Feature").default} */ (match).clone()
            : toFeature(
                /** @type {import("ol/render/Feature").default} */ (match),
              );
        newlyFound = true;
      }
    });
    if (newlyFound && EoxDrawTool.drawLayer) {
      const drawSource = EoxDrawTool.drawLayer.getSource();
      drawSource.clear();
      drawSource.addFeatures(
        /** @type {import("ol/Feature").default[]} */ (
          resolved.filter(Boolean)
        ),
      );
      onDrawEndMethod(EoxDrawTool, false);
    }
    return resolved.every(Boolean);
  };

  if (tryResolve()) return;

  const source = "getSource" in olLayer ? olLayer.getSource?.() : null;
  const key =
    source instanceof VectorSource
      ? source.on("featuresloadend", () => {
          if (!EoxDrawTool.isConnected || tryResolve()) cleanup();
        })
      : eoxMap.map?.on("rendercomplete", () => {
          if (EoxDrawTool.isConnected) tryResolve();
          cleanup();
        });
  const cleanup = () => {
    if (key) unByKey(key);
    if (EoxDrawTool.cancelPendingSelection === cleanup) {
      EoxDrawTool.cancelPendingSelection = null;
    }
  };
  EoxDrawTool.cancelPendingSelection = cleanup;
  if (!(source instanceof VectorSource)) eoxMap.map?.render();
}
