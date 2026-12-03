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

        const { domainProperties, displayUnitMultiplier, ...legend } =
          activeLegend;
        const dynamic =
          Array.isArray(domainProperties) && !("domain" in legend);
        const domain = dynamic
          ? domainProperties.map((key) => flatData[key])
          : legend.domain;
        if (dynamic)
          legend.domain = /** @type {typeof legend.domain} */ (domain);
        if (
          !Array.isArray(domain) ||
          !domain.every(
            (value) => typeof value === "number" && Number.isFinite(value),
          )
        ) {
          return legend;
        }

        let displayed = domain;
        if (
          Number.isFinite(displayUnitMultiplier) &&
          displayUnitMultiplier > 0 &&
          displayUnitMultiplier !== 1
        ) {
          const projected = domain.map(
            (value) => value * displayUnitMultiplier,
          );
          if (projected.every(Number.isFinite)) {
            displayed = projected;
            legend.domain = displayed;
            if (
              Array.isArray(legend.tickValues) &&
              legend.tickValues.every((value) => typeof value === "number")
            ) {
              legend.tickValues = legend.tickValues.map(
                (value) => value * displayUnitMultiplier,
              );
            }
          }
        }
        if (
          (dynamic || displayed !== domain) &&
          legend.tickFormat === undefined &&
          displayed.length === 2
        ) {
          legend.tickFormat = computeLegendTickFormat([
            displayed[0],
            displayed[1],
          ]);
        }
        return legend;
      })
      .filter(Boolean)
  );
};

export default getLegendConfig;
