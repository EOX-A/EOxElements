import { flattenObject } from "../methods/layer-config";
import { computeLegendTickFormat } from "@eox/elements-utils";
/**
 * extracts legend configurations from `LayerConfig`
 *
 * @param {import("../components/layer-config").EOxLayerControlLayerConfig["layerConfig"]["legend"]} legendConfig
 * @param {Record<string,unknown>} data
 * @param {Record<string,string[]>} [colormapRegistry]
 */
const getLegendConfig = (legendConfig, data, colormapRegistry) => {
  if (!legendConfig) {
    return undefined;
  }

  const flatData = flattenObject(data);

  /**
   * legends config that will be shown
   * @type {import("../components/layer-config").layerConfigLegend[]} */
  let activeLegends;
  /**
   * legends config that are available
   * @type {import("../components/layer-config").layerConfigLegend[]} */
  let availableLegends;

  if (Array.isArray(legendConfig)) {
    availableLegends = structuredClone(legendConfig);
  } else {
    availableLegends = [structuredClone(legendConfig)];
  }

  activeLegends = availableLegends.filter((legend) => {
    // if the legend is not bound to a property, it will be shown
    if (!("boundTo" in legend)) {
      return true;
    }

    const propName = legend.boundTo.key;
    const expectedToMatch = legend.boundTo.value;

    // only show the legend if the property exists and matches the expected value
    return propName in flatData && flatData[propName] == expectedToMatch;
  });

  // If no legends are active, return null
  if (!activeLegends.length) {
    activeLegends = null;
  }

  return /** @type {import("../components/layer-legend").LegendConfig[] | null} */ (
    activeLegends
      ?.map((activeLegend) => {
        delete activeLegend.boundTo;

        // Dynamic colormap range lookup
        if (activeLegend.rangeProperty && colormapRegistry) {
          const colormapName = flatData[activeLegend.rangeProperty];
          const lowercaseName =
            typeof colormapName === "string" ? colormapName.toLowerCase() : "";
          const range =
            colormapName &&
            (colormapRegistry[colormapName] ??
              colormapRegistry[lowercaseName] ??
              colormapRegistry[lowercaseName.toUpperCase()]);
          if (range) {
            activeLegend.range = range;
            delete activeLegend.rangeProperty;
          } else if (colormapName) {
            // fallback in case colormap not in registry
            activeLegend.range = ["#ffffff", "#000000"];
          }
        }

        if (!("domainProperties" in activeLegend) || "domain" in activeLegend) {
          return activeLegend;
        }
        return Object.keys(activeLegend)?.reduce((legend, key) => {
          if (key === "domainProperties") {
            const domain = activeLegend[key].map((k) => flatData[k]);
            legend["domain"] = domain;
            if (
              activeLegend.tickFormat === undefined &&
              domain.length === 2 &&
              typeof domain[0] === "number" &&
              typeof domain[1] === "number" &&
              Number.isFinite(domain[0]) &&
              Number.isFinite(domain[1])
            ) {
              legend["tickFormat"] = computeLegendTickFormat([
                domain[0],
                domain[1],
              ]);
            }
          } else {
            legend[key] = activeLegend[key];
          }
          return legend;
        }, /** @type {import("../components/layer-legend").LegendConfig} */ ({}));
      })
      .filter(Boolean)
  );
};

export default getLegendConfig;
