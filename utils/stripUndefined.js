/**
 * Recursively strips `undefined` keys from plain objects while leaving arrays,
 * primitives, and class instances intact. Useful when comparing definitions
 * against clones created via `JSON.parse(JSON.stringify(...))`.
 *
 * @template T
 * @param {T} val
 * @returns {T}
 */
export const stripUndefined = (val) => {
  if (Array.isArray(val)) {
    return /** @type {any} */ (val.map(stripUndefined));
  }
  if (
    val &&
    typeof val === "object" &&
    Object.getPrototypeOf(val) === Object.prototype
  ) {
    /** @type {Record<string, unknown>} */
    const out = {};
    for (const [key, value] of Object.entries(val)) {
      if (value !== undefined) {
        out[key] = stripUndefined(value);
      }
    }
    return /** @type {T} */ (out);
  }
  return val;
};
