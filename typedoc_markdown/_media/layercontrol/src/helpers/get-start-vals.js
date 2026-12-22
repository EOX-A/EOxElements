/**
 * Retrieves startVals from source params, tile query params, or style variables.
 *
 * @param {import("ol/layer").Layer} layer - The layer object.
 * @param {import("../components/layer-config").EOxLayerControlLayerConfig['layerConfig']} layerConfig - Configuration object for the layer.
 * @returns {object | null} - Object containing the startVals or null if not found.
 */
export function getStartVals(layer, layerConfig) {
  // Check for layer configuration and tile URL function availability
  if (!layerConfig) return null;

  /** @type {Record<string,unknown>}*/
  let nestedValues = {};
  let fromSourceParams = false;
  // extract style variables from layer
  let styleVars =
    "updateStyleVariables" in layer
      ? /** @type {any} */ (layer).styleVariables_ ||
        /** @type {any} */ (layer)["style_"]?.variables ||
        layer.get?.("style")?.variables
      : layerConfig.style?.variables;
  if ((layerConfig.type === "style" || layerConfig.style) && styleVars) {
    nestedValues = { ...styleVars };
  } else if (/** @type {any} */ (layer.getSource())?.getParams?.()) {
    nestedValues = { .../** @type {any} */ (layer.getSource()).getParams() };
    fromSourceParams = true;
  } else if (
    /** @type {import("ol/source").Source & { getTileUrlFunction: Function }} */ (
      layer.getSource()
    )?.getTileUrlFunction?.()
  ) {
    // Extract query parameters from tile URL
    try {
      const tileUrl =
        /** @type {import("ol/source").Source & { getTileUrlFunction: Function }} */ (
          layer.getSource()
        ).getTileUrlFunction()([0, 0, 0]);
      if (tileUrl) {
        const url = new URL(tileUrl, window.location.href);
        fromSourceParams = true;
        // Retrieve startVals based on schema and query parameters
        nestedValues = {};
        for (const [key, value] of url.searchParams.entries()) {
          const allValues = url.searchParams.getAll(key);
          nestedValues[key] = allValues.length > 1 ? allValues : value;
        }
      }
    } catch (e) {
      console.error("Error parsing start values from tile URL", e);
    }
  } else return null;

  const cfg = /** @type {any} */ (layerConfig);
  if (
    nestedValues.min === undefined &&
    typeof cfg.min === "number" &&
    Number.isFinite(cfg.min)
  ) {
    nestedValues.min = cfg.min;
  }
  if (
    nestedValues.max === undefined &&
    typeof cfg.max === "number" &&
    Number.isFinite(cfg.max)
  ) {
    nestedValues.max = cfg.max;
  }
  if (nestedValues.bands === undefined && cfg.bands !== undefined) {
    nestedValues.bands = cfg.bands;
  }
  if (nestedValues.band === undefined && cfg.band !== undefined) {
    nestedValues.band = cfg.band;
  }
  if (nestedValues.variable === undefined) {
    nestedValues.variable =
      cfg.variable ??
      cfg.band ??
      (Array.isArray(cfg.bands) && cfg.bands.length > 0
        ? cfg.bands[0]
        : undefined) ??
      layer.get?.("_lastVariable");
  }

  // fall back for schemas passed as a bare map of field definitions
  const fields = collectFieldSchemas(layerConfig.schema);
  const fieldSchemas = Object.keys(fields).length ? fields : layerConfig.schema;
  const startVals = getNestedStartVals(
    fieldSchemas,
    fromSourceParams
      ? unpackMinMaxTemplates(fieldSchemas, nestedValues)
      : nestedValues,
    layerConfig.schema,
    layer,
  );

  return Object.keys(startVals).length ? startVals : null;
}

/**
 * Restore watched minmax values from a source parameter, including composite styles.
 * Repeated parameters or non-numeric pairs are not single slider values.
 * @param {ReturnType<typeof collectFieldSchemas>} fields
 * @param {Record<string, unknown>} values
 */
function unpackMinMaxTemplates(fields, values) {
  const unpacked = new Map(Object.entries(values));
  for (const [parameter, field] of Object.entries(fields ?? {})) {
    const raw = values[parameter];
    if (typeof raw !== "string" || typeof field.template !== "string") continue;
    const template =
      /\{\{([^.{}]+)\.([^.{}]+)\}\}[,/][ \t]*\{\{\1\.([^.{}]+)\}\}/.exec(
        field.template,
      );
    if (!template) continue;
    const [, watched, minKey, maxKey] = template;
    const sliderKey = field.watch?.[watched];
    const slider = fields[sliderKey];
    if (
      slider?.format !== "minmax" ||
      minKey === maxKey ||
      slider.properties?.[minKey]?.type !== "number" ||
      slider.properties?.[maxKey]?.type !== "number"
    )
      continue;
    const parts = field.template.split(/\{\{([^{}]+)\}\}/);
    const placeholders = parts.filter((_, index) => index % 2 === 1);
    const rangeIndex = [
      ...field.template.slice(0, template.index).matchAll(/\{\{[^{}]+\}\}/g),
    ].length;
    const escape = (/** @type {string} */ literal) =>
      literal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = parts
      .map((part, index) => (index % 2 === 0 ? escape(part) : "(.+?)"))
      .join("");
    const matches = new RegExp(`^${pattern}$`).exec(raw)?.slice(1);
    if (!matches) continue;
    const [lower, upper] = matches.slice(rangeIndex, rangeIndex + 2);
    if (!lower.trim() || !upper.trim()) continue;
    const [min, max] = [Number(lower), Number(upper)];
    if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) continue;
    unpacked.set(sliderKey, { [minKey]: min, [maxKey]: max });

    // Restore enum selections (e.g. the colormap) from the same style, unless
    // the source already supplies that field separately.
    placeholders.forEach((name, index) => {
      const key = field.watch?.[name];
      const value = matches[index];
      if (!unpacked.has(key) && fields[key]?.enum?.includes(value)) {
        unpacked.set(key, value);
      }
    });
  }
  return Object.fromEntries(unpacked);
}

/**
 * Collects a schema's field definitions from `properties` and from `anyOf`/`oneOf`/`allOf`
 * branches, resolving `$ref` branches against the root schema. json-editor uses those
 * combinators for "pick one variant" forms, where `properties` alone is empty.
 *
 * @param {{[key: string]: any}} schema - The schema object to collect fields from.
 * @param {{[key: string]: any}} [rootSchema] - The root schema `$ref`s resolve against.
 * @param {Set<string>} [seenRefs] - Already-resolved refs, guards against circular `$ref`s.
 * @returns {{[key: string]: any}} - Field definitions keyed by property name.
 */
function collectFieldSchemas(
  schema,
  rootSchema = schema,
  seenRefs = new Set(),
) {
  if (!schema || typeof schema !== "object") return {};

  const fields = {};
  if (typeof schema.$ref === "string" && !seenRefs.has(schema.$ref)) {
    seenRefs.add(schema.$ref);
    Object.assign(
      fields,
      collectFieldSchemas(
        resolveLocalRef(schema.$ref, rootSchema),
        rootSchema,
        seenRefs,
      ),
    );
  }
  for (const key of ["anyOf", "oneOf", "allOf"]) {
    if (Array.isArray(schema[key])) {
      for (const branch of schema[key]) {
        Object.assign(
          fields,
          collectFieldSchemas(branch, rootSchema, seenRefs),
        );
      }
    }
  }
  // `properties` overlays last so constraint-only branch entries can't shadow real fields
  return Object.assign(fields, schema.properties);
}

/**
 * Recursively traverses the schema object to extract startVals based on values of nested properties.
 *
 * @param {{[key: string]: any}} schema - The schema object to traverse.
 * @param {{[key: string]: any}} nestedValues - values of nested properties to extract startVals.
 * @param {{[key: string]: any}} [rootSchema] - The root schema `$ref`s resolve against.
 * @param {import("ol/layer/Base").default | any} [layer] - The layer object.
 * @returns {object} - Object containing the startVals.
 */
export function getNestedStartVals(
  schema,
  nestedValues,
  rootSchema = schema,
  layer = null,
) {
  let startVals = {};

  for (const key in schema) {
    const type = schema[key]?.type;
    // Extract startVal based on type
    if (type && type !== "object" && nestedValues[key] !== undefined) {
      const value = ["number", "integer"].includes(type)
        ? Number(nestedValues[key])
        : nestedValues[key];
      // keep the raw URL value instead of NaN (e.g. "auto" on a number field)
      startVals[key] = Number.isNaN(value) ? nestedValues[key] : value;
    } else if (key === "variable" && type && type !== "object" && layer) {
      const source = /** @type {any} */ (
        layer.getSource ? layer.getSource() : null
      );
      const bands =
        layer.get?.("_lastVariable") ||
        (typeof source?.getBands === "function" ? source.getBands() : null) ||
        source?.bands_ ||
        layer.get?.("_jsonDefinition")?.source?.bands ||
        layer.get?.("source")?.bands;
      const bandVal =
        Array.isArray(bands) && bands.length > 0
          ? bands[0]
          : typeof bands === "string"
            ? bands
            : undefined;
      if (
        bandVal &&
        (!Array.isArray(schema[key]?.enum) ||
          schema[key].enum.includes(bandVal))
      ) {
        startVals[key] = bandVal;
      } else if (schema[key]?.default !== undefined) {
        startVals[key] = schema[key].default;
      } else if (
        Array.isArray(schema[key]?.enum) &&
        schema[key].enum.length > 0
      ) {
        startVals[key] = schema[key].enum[0];
      }
    } else if (
      type &&
      type !== "object" &&
      schema[key]?.default !== undefined
    ) {
      startVals[key] = schema[key].default;
    } else if (
      type &&
      type !== "object" &&
      Array.isArray(schema[key]?.enum) &&
      schema[key].enum.length > 0
    ) {
      startVals[key] = schema[key].enum[0];
    } else {
      // Recursively traverse nested properties. A decoded range belongs only to its own field.
      const minmaxValues =
        schema[key]?.format === "minmax" && nestedValues[key];
      const nestedStartVals = getNestedStartVals(
        collectFieldSchemas(schema[key], rootSchema),
        minmaxValues &&
          typeof minmaxValues === "object" &&
          !Array.isArray(minmaxValues)
          ? minmaxValues
          : nestedValues,
        rootSchema,
        layer,
      );
      if (Object.keys(nestedStartVals).length > 0) {
        startVals[key] = nestedStartVals;
      }
    }
  }
  return startVals;
}

/**
 * Resolves a local `$ref` pointer (e.g. `#/definitions/foo`) against the root schema.
 *
 * @param {string} ref - The `$ref` value.
 * @param {{[key: string]: any}} rootSchema - The schema holding `definitions`/`$defs`.
 * @returns {{[key: string]: any} | undefined} - The referenced schema, or undefined for external/unresolvable refs.
 */
function resolveLocalRef(ref, rootSchema) {
  if (!ref.startsWith("#/")) return undefined;
  return ref
    .slice(2)
    .split("/")
    .reduce(
      (node, part) => node?.[part.replace(/~1/g, "/").replace(/~0/g, "~")],
      rootSchema,
    );
}
