import { flattenObject } from "../methods/layer-config";
import { computeLegendTickFormat } from "@eox/elements-utils";
import { projectLegendValues } from "./project-legend-values.js";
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

        const { domainProperties, ...legend } = activeLegend;
        const dynamic =
          Array.isArray(domainProperties) && !("domain" in legend);
        if (dynamic) {
          legend.domain = /** @type {typeof legend.domain} */ (
            domainProperties.map((key) => flatData[key])
          );
        }
        const displayed = projectLegendValues(
          /** @type {import("../components/layer-legend").LegendConfig & {displayUnitMultiplier?: number}} */ (
            legend
          ),
        );
        if (
          dynamic &&
          displayed.tickFormat === undefined &&
          Array.isArray(displayed.domain) &&
          displayed.domain.length === 2 &&
          displayed.domain.every(
            (value) => typeof value === "number" && Number.isFinite(value),
          )
        ) {
          displayed.tickFormat = computeLegendTickFormat([
            displayed.domain[0],
            displayed.domain[1],
          ]);
        }
        return displayed;
      })
      .filter(Boolean)
  );
};

export default getLegendConfig;
