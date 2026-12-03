/**
 * Return decimal places for a finite number, including scientific notation.
 * @param {number} value
 */
function decimalPlaces(value) {
  const [coefficient, exponent = "0"] = String(value).split("e");
  return Math.max(
    0,
    (coefficient.split(".")[1]?.length ?? 0) - Number(exponent),
  );
}

const MAX_POSITIONS = 1000;

/**
 * Use direct coordinates for small, well-conditioned grids. Large or delicate
 * ranges use integer coordinates so ToolCool never interpolates raw values.
 * @param {number} min
 * @param {number} max
 * @param {number | undefined} step
 */
export function createMinMaxRange(min, max, step) {
  const span = max - min;
  const precision = step === undefined ? undefined : decimalPlaces(step);
  const count = step === undefined ? MAX_POSITIONS : span / step;
  const magnitude = Math.max(Math.abs(min), Math.abs(max));
  const project =
    Number.isFinite(span) &&
    span > 0 &&
    (count > MAX_POSITIONS ||
      magnitude >= 1e12 ||
      magnitude < 1e-8 ||
      (precision !== undefined && decimalPlaces(min) > precision) ||
      (step === undefined ? span < 1 : step < magnitude * 1e-12));

  if (!project) {
    const clamp = (/** @type {number} */ value) =>
      Math.min(max, Math.max(min, value));
    return {
      min,
      max,
      step,
      round: precision,
      displayStep: step ?? 0.01,
      toPosition: clamp,
      toValue: clamp,
    };
  }

  // Coarsen overly dense grids by whole steps; always make both edges reachable.
  const stride = Math.max(1, Math.ceil(count / MAX_POSITIONS));
  const interval = Math.max(
    Number.MIN_VALUE,
    step === undefined || !Number.isFinite(stride)
      ? span / MAX_POSITIONS
      : step * stride,
  );
  const intervals = span / interval;
  const last = Math.max(
    1,
    Math.min(MAX_POSITIONS, Math.ceil(intervals * (1 - Number.EPSILON))),
  );
  const decimals = Math.max(decimalPlaces(min), decimalPlaces(interval));

  return {
    min: 0,
    max: last,
    step: 1,
    round: 0,
    displayStep: interval,
    toPosition: (/** @type {number} */ value) => {
      if (value >= max) return last;
      if (value <= min) return 0;
      return Math.min(last, Math.round((value - min) / interval));
    },
    toValue: (/** @type {number} */ position) => {
      if (position <= 0) return min;
      if (position >= last) return max;
      const value = min + position * interval;
      return Math.min(
        max,
        decimals <= 100 ? Number(value.toFixed(decimals)) : value,
      );
    },
  };
}

/**
 * Format only what the user sees, with enough precision to distinguish steps
 * and off-grid defaults. The underlying numeric value is never rounded here.
 * @param {number} value
 * @param {number} step
 * @param {number} multiplier
 */
export function formatMinMaxValue(value, step, multiplier) {
  const displayed = value * multiplier;
  if (!Number.isFinite(displayed)) return String(value);
  const magnitude = Math.abs(displayed);
  const displayedStep = step * multiplier;
  if (magnitude > 0 && (magnitude >= 1e7 || magnitude < 1e-4)) {
    const digits =
      Math.ceil(Math.log10(magnitude) - Math.log10(displayedStep)) + 1;
    return Number(
      displayed.toPrecision(Math.max(4, Math.min(17, digits))),
    ).toExponential();
  }
  const decimals = Math.min(
    20,
    Math.max(0, Math.ceil(-Math.log10(displayedStep))),
  );
  // Retain meaningful off-grid digits without displaying floating-point artifacts.
  return String(
    Number(
      displayed.toFixed(
        Math.max(
          decimals,
          Math.min(20, decimalPlaces(Number(displayed.toPrecision(15)))),
        ),
      ),
    ),
  );
}
