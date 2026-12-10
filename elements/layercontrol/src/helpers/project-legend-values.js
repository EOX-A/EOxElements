import { computeLegendTickFormat } from "@eox/elements-utils";

/**
 * Project only legend presentation values; the source configuration and layer data stay raw.
 * @param {import("../components/layer-legend").LegendConfig & {displayUnitMultiplier?: number}} config
 * @returns {import("../components/layer-legend").LegendConfig}
 */
export function projectLegendValues(config) {
  const { displayUnitMultiplier, ...legend } = config;
  const domain = legend.domain;
  if (
    !Number.isFinite(displayUnitMultiplier) ||
    displayUnitMultiplier <= 0 ||
    displayUnitMultiplier === 1 ||
    !Array.isArray(domain) ||
    !domain.every(
      (value) => typeof value === "number" && Number.isFinite(value),
    )
  ) {
    return legend;
  }

  const projected = domain.map((value) => value * displayUnitMultiplier);
  if (!projected.every(Number.isFinite)) return legend;
  legend.domain = projected;
  if (
    Array.isArray(legend.tickValues) &&
    legend.tickValues.every((value) => typeof value === "number")
  ) {
    const ticks = legend.tickValues.map(
      (value) => value * displayUnitMultiplier,
    );
    if (ticks.every(Number.isFinite)) legend.tickValues = ticks;
  }
  if (legend.tickFormat === undefined && projected.length === 2) {
    legend.tickFormat = computeLegendTickFormat([projected[0], projected[1]]);
  }
  return legend;
}
