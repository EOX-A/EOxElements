/**
 * Deep-clones a value in a CSP-safe way without using `eval`, `new Function`,
 * or JSON serialization. Preserves functions, Date, RegExp, Map, Set,
 * ArrayBuffer, TypedArrays, circular references, objects with `.clone()`,
 * and non-plain class instances.
 *
 * @template T
 * @param {T} val - The value to clone.
 * @param {WeakMap<object, unknown>} [seen] - Internal map for circular reference tracking.
 * @returns {T} The cloned value.
 */
export default function deepClone(val, seen = new WeakMap()) {
  if (val === null || typeof val !== "object") {
    return val;
  }

  if (seen.has(val)) {
    return /** @type {T} */ (seen.get(val));
  }

  if (val instanceof Date) {
    return /** @type {T} */ (new Date(val.getTime()));
  }

  if (val instanceof RegExp) {
    return /** @type {T} */ (new RegExp(val.source, val.flags));
  }

  if (val instanceof ArrayBuffer) {
    return /** @type {T} */ (val.slice(0));
  }

  if (ArrayBuffer.isView(val)) {
    if (val instanceof DataView) {
      return /** @type {T} */ (
        new DataView(
          val.buffer.slice(val.byteOffset, val.byteOffset + val.byteLength),
        )
      );
    }
    return /** @type {T} */ (
      /** @type {Uint8Array} */ (/** @type {unknown} */ (val)).slice()
    );
  }

  if (val instanceof Map) {
    const clonedMap = new Map();
    seen.set(val, clonedMap);
    val.forEach((v, k) => {
      clonedMap.set(deepClone(k, seen), deepClone(v, seen));
    });
    return /** @type {T} */ (clonedMap);
  }

  if (val instanceof Set) {
    const clonedSet = new Set();
    seen.set(val, clonedSet);
    val.forEach((v) => {
      clonedSet.add(deepClone(v, seen));
    });
    return /** @type {T} */ (clonedSet);
  }

  if (Array.isArray(val)) {
    const clonedArr = new Array(val.length);
    seen.set(val, clonedArr);
    for (let i = 0; i < val.length; i++) {
      if (i in val) {
        clonedArr[i] = deepClone(val[i], seen);
      }
    }
    return /** @type {T} */ (clonedArr);
  }

  const proto = Object.getPrototypeOf(val);
  if (proto !== Object.prototype && proto !== null) {
    if (
      "clone" in val &&
      typeof (/** @type {{ clone?: unknown }} */ (val).clone) === "function"
    ) {
      try {
        const cloned = /** @type {{ clone: () => unknown }} */ (val).clone();
        seen.set(val, cloned);
        return /** @type {T} */ (cloned);
      } catch {
        return val;
      }
    }
    return val;
  }

  const clonedObj =
    proto === null
      ? /** @type {Record<string | symbol, unknown>} */ (Object.create(null))
      : /** @type {Record<string | symbol, unknown>} */ ({});
  seen.set(val, clonedObj);

  for (const key of Object.keys(val)) {
    clonedObj[key] = deepClone(
      /** @type {Record<string, unknown>} */ (val)[key],
      seen,
    );
  }

  for (const sym of Object.getOwnPropertySymbols(val)) {
    if (Object.prototype.propertyIsEnumerable.call(val, sym)) {
      clonedObj[sym] = deepClone(
        /** @type {Record<symbol, unknown>} */ (val)[sym],
        seen,
      );
    }
  }

  return /** @type {T} */ (clonedObj);
}
