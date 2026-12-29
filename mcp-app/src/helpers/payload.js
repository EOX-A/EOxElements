import {
  DEFAULT_EOX_BASEMAP_LAYER,
  DEFAULT_EOX_STACINFO_SECTIONS,
  EOX_A2UI_CATALOG_URL,
  MCP_APP_MODES,
} from "../enums/index.js";

const MERCATOR_RADIUS = 6378137;
const MAX_MERCATOR_LAT = 85.05112878;

/**
 * Clone plain JSON-compatible values safely.
 *
 * @template T
 * @param {T} val
 * @returns {T}
 */
function cloneValue(val) {
  if (val === null || typeof val !== "object") return val;
  try {
    return JSON.parse(JSON.stringify(val));
  } catch {
    return val;
  }
}

/**
 * Convert `[lon, lat]` in EPSG:4326 to Web Mercator `[x, y]` (EPSG:3857).
 *
 * @param {number} lon
 * @param {number} lat
 * @returns {[number, number]}
 */
function lonLatToMercator(lon, lat) {
  const clampedLat = Math.max(
    -MAX_MERCATOR_LAT,
    Math.min(MAX_MERCATOR_LAT, lat),
  );
  const x = (lon * MERCATOR_RADIUS * Math.PI) / 180;
  const y =
    MERCATOR_RADIUS *
    Math.log(Math.tan(Math.PI / 4 + (clampedLat * Math.PI) / 360));
  return [x, y];
}

/**
 * Check whether a 4-element extent looks like EPSG:4326 `[minLon, minLat, maxLon, maxLat]`.
 *
 * @param {number[]} extent
 * @returns {boolean}
 */
function isLonLatExtent(extent) {
  return (
    Array.isArray(extent) &&
    extent.length === 4 &&
    extent.every((n) => typeof n === "number" && Number.isFinite(n)) &&
    extent[0] >= -180 &&
    extent[0] <= 180 &&
    extent[2] >= -180 &&
    extent[2] <= 180 &&
    extent[1] >= -90 &&
    extent[1] <= 90 &&
    extent[3] >= -90 &&
    extent[3] <= 90
  );
}

/**
 * Convert an EPSG:4326 extent `[minLon, minLat, maxLon, maxLat]` to EPSG:3857.
 *
 * @param {number[]} extent
 * @returns {number[]}
 */
export function lonLatExtentToMercator(extent) {
  if (!Array.isArray(extent) || extent.length !== 4) return extent;
  const [minX, minY] = lonLatToMercator(extent[0], extent[1]);
  const [maxX, maxY] = lonLatToMercator(extent[2], extent[3]);
  return [minX, minY, maxX, maxY];
}

/**
 * Extract structured payload data from an MCP tool result notification or raw payload.
 *
 * @param {unknown} input
 * @returns {unknown}
 */
export function extractStructuredContent(input) {
  if (!input || typeof input !== "object") return input;
  const obj = /** @type {Record<string, unknown>} */ (input);

  if (obj.structuredContent !== undefined && obj.structuredContent !== null) {
    return obj.structuredContent;
  }

  if (Array.isArray(obj.content)) {
    for (const block of obj.content) {
      if (
        block &&
        typeof block === "object" &&
        block.type === "text" &&
        typeof block.text === "string"
      ) {
        const trimmed = block.text.trim();
        if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
          try {
            return JSON.parse(trimmed);
          } catch {
            // Non-JSON text content; continue searching
          }
        }
      }
    }
    return undefined;
  }

  return input;
}

/**
 * Check if an object looks like an A2UI v0.9 stream message.
 *
 * @param {unknown} item
 * @returns {boolean}
 */
function isA2uiStreamMessage(item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return false;
  return (
    "createSurface" in item ||
    "updateComponents" in item ||
    "updateDataModel" in item ||
    "deleteSurface" in item
  );
}

/**
 * Check if an object looks like a standalone Vega-Lite specification.
 *
 * @param {Record<string, unknown>} obj
 * @returns {boolean}
 */
function isDirectVegaLiteSpec(obj) {
  if (typeof obj.$schema === "string" && obj.$schema.includes("vega")) {
    return true;
  }
  if ("mark" in obj && ("encoding" in obj || "data" in obj)) {
    return true;
  }
  return false;
}

/**
 * Check whether an object (or its nested `mapConfig`) carries split-screen map comparison fields.
 *
 * @param {Record<string, unknown>} rawObj
 * @returns {boolean}
 */
function hasCompareMapInput(rawObj) {
  const check = (/** @type {Record<string, unknown>} */ target) => {
    if (
      target.compare &&
      typeof target.compare === "object" &&
      (!Array.isArray(target.compare) || target.compare.length > 0)
    ) {
      return true;
    }
    if (
      target.compareLayers &&
      typeof target.compareLayers === "object" &&
      (!Array.isArray(target.compareLayers) || target.compareLayers.length > 0)
    ) {
      return true;
    }
    return (
      target.leftLayers !== undefined ||
      target.rightLayers !== undefined ||
      target.firstLayers !== undefined ||
      target.secondLayers !== undefined ||
      target.beforeLayers !== undefined ||
      target.afterLayers !== undefined
    );
  };

  if (check(rawObj)) return true;
  if (
    rawObj.mapConfig &&
    typeof rawObj.mapConfig === "object" &&
    !Array.isArray(rawObj.mapConfig)
  ) {
    return check(/** @type {Record<string, unknown>} */ (rawObj.mapConfig));
  }
  return false;
}

/**
 * Clamp and normalize a comparison slider split percentage (`0` to `100`, default `50`).
 *
 * @param {unknown} rawValue
 * @returns {number}
 */
function normalizeCompareSliderValue(rawValue) {
  const parsed =
    typeof rawValue === "number"
      ? rawValue
      : typeof rawValue === "string" && rawValue.trim() !== ""
        ? Number(rawValue)
        : NaN;
  if (!Number.isFinite(parsed)) return 50;
  return Math.min(100, Math.max(0, parsed));
}

/**
 * Normalize comparison `enabled` mode to `"true" | "first" | "second"`.
 *
 * @param {unknown} rawEnabled
 * @returns {import("../types.ts").NormalizedMapCompareEnabled}
 */
function normalizeCompareEnabled(rawEnabled) {
  if (
    rawEnabled === "first" ||
    rawEnabled === "left" ||
    rawEnabled === "before" ||
    rawEnabled === "a" ||
    rawEnabled === false ||
    rawEnabled === "false"
  ) {
    return "first";
  }
  if (
    rawEnabled === "second" ||
    rawEnabled === "right" ||
    rawEnabled === "after" ||
    rawEnabled === "b"
  ) {
    return "second";
  }
  return "true";
}

/**
 * Determine which EOxElements rendering mode matches a `structuredContent` payload.
 *
 * @param {unknown} payload
 * @returns {import("../types.ts").EoxMcpAppMode}
 */
export function detectPayloadMode(payload) {
  if (!payload || typeof payload !== "object") {
    return MCP_APP_MODES.EMPTY;
  }

  if (Array.isArray(payload)) {
    return payload.length > 0 ? MCP_APP_MODES.A2UI : MCP_APP_MODES.EMPTY;
  }

  const obj = /** @type {Record<string, unknown>} */ (payload);

  if (
    Array.isArray(obj.stream) ||
    Array.isArray(obj.messages) ||
    Array.isArray(obj.components) ||
    (obj.a2ui && typeof obj.a2ui === "object")
  ) {
    return MCP_APP_MODES.A2UI;
  }

  const configObj =
    obj.config && typeof obj.config === "object"
      ? /** @type {Record<string, unknown>} */ (obj.config)
      : undefined;

  const hasExplicitMapRenderKeys =
    Array.isArray(obj.layers) ||
    obj.tile_url !== undefined ||
    obj.tileUrl !== undefined ||
    obj.zoomExtent !== undefined ||
    Array.isArray(obj.extent) ||
    obj.center !== undefined ||
    obj.zoom !== undefined ||
    obj.geojson !== undefined ||
    obj.mapConfig !== undefined ||
    hasCompareMapInput(obj) ||
    Boolean(configObj && Array.isArray(configObj.layers));

  const hasChartPayload =
    obj.vega_lite_spec !== undefined ||
    obj.vegaLiteSpec !== undefined ||
    obj.spec !== undefined ||
    isDirectVegaLiteSpec(obj);

  // When both map and chart payloads are supplied together without A2UI `components`,
  // auto-compose them into an A2UI EOxMapWorkspace layout.
  if (hasChartPayload && (hasExplicitMapRenderKeys || obj.bbox !== undefined)) {
    return MCP_APP_MODES.A2UI;
  }

  if (hasChartPayload) {
    return MCP_APP_MODES.CHART;
  }

  const hasStacPayload =
    obj.stac !== undefined ||
    obj.stacData !== undefined ||
    obj.stac_data !== undefined ||
    typeof obj.stac_version === "string";

  if (hasStacPayload && !hasExplicitMapRenderKeys) {
    return MCP_APP_MODES.STACINFO;
  }

  if (hasExplicitMapRenderKeys || obj.bbox !== undefined) {
    return MCP_APP_MODES.MAP;
  }

  return MCP_APP_MODES.EMPTY;
}

const COMPONENT_NAME_ALIASES = Object.freeze({
  EOxLayerControl: "EOxLayercontrol",
  EOxTimeControl: "EOxTimecontrol",
  EOxDrawTools: "EOxDrawtools",
  EOxGeoSearch: "EOxGeosearch",
  EOxItemFilter: "EOxItemfilter",
  EOxJsonForm: "EOxJsonform",
  EOxStacInfo: "EOxStacinfo",
  EOxMapcompare: "EOxMapCompare",
  EoxMapCompare: "EOxMapCompare",
  EOxMapworkspace: "EOxMapWorkspace",
  EoxMapWorkspace: "EOxMapWorkspace",
});

const STRICT_BASIC_CATALOG_COMPONENTS = new Set([
  "AudioPlayer",
  "Button",
  "Card",
  "CheckBox",
  "ChoicePicker",
  "Column",
  "DateTimeInput",
  "Divider",
  "Icon",
  "Image",
  "List",
  "Modal",
  "Row",
  "Slider",
  "Tabs",
  "Text",
  "TextField",
  "Video",
]);

const VALID_TEXT_VARIANTS = new Set([
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "caption",
  "body",
]);

/**
 * Sanitize and normalize A2UI component definitions for strict v0.9 basicCatalog + EOxCatalog schemas.
 *
 * @param {Array<Record<string, unknown>>} rawComponents
 * @returns {Array<Record<string, unknown>>}
 */
export function normalizeA2uiComponents(rawComponents) {
  if (!Array.isArray(rawComponents)) return [];

  /** @type {Array<Record<string, unknown>>} */
  const components = [];
  /** @type {Set<string>} */
  const rightSidebarIds = new Set();

  for (const raw of rawComponents) {
    if (!raw || typeof raw !== "object") continue;
    const comp = /** @type {Record<string, unknown>} */ (cloneValue(raw));

    if (!comp.component && typeof comp.type === "string") {
      comp.component = comp.type;
      delete comp.type;
    }

    if (
      typeof comp.component === "string" &&
      COMPONENT_NAME_ALIASES[comp.component]
    ) {
      comp.component = COMPONENT_NAME_ALIASES[comp.component];
    }

    const type = typeof comp.component === "string" ? comp.component : "";
    const id = typeof comp.id === "string" ? comp.id : "";

    if ((comp.slot === "sidebar-right" || comp.slot === "right") && id) {
      rightSidebarIds.add(id);
    }

    if (STRICT_BASIC_CATALOG_COMPONENTS.has(type)) {
      delete comp.slot;
    }

    if (type === "Card") {
      if (Array.isArray(comp.children) && typeof comp.child !== "string") {
        if (comp.children.length === 1) {
          comp.child = comp.children[0];
        } else if (comp.children.length > 1 && id) {
          const colId = `${id}_col`;
          components.push({
            id: colId,
            component: "Column",
            children: [...comp.children],
          });
          comp.child = colId;
        }
        delete comp.children;
      }
    } else if (type === "Button") {
      if (
        typeof comp.text === "string" &&
        typeof comp.child !== "string" &&
        id
      ) {
        const labelId = `${id}_label`;
        components.push({
          id: labelId,
          component: "Text",
          text: comp.text,
        });
        comp.child = labelId;
        delete comp.text;
      }
    } else if (type === "Text") {
      if (
        typeof comp.usageHint === "string" &&
        typeof comp.variant !== "string" &&
        VALID_TEXT_VARIANTS.has(comp.usageHint)
      ) {
        comp.variant = comp.usageHint;
      }
      delete comp.usageHint;
    } else if (type === "EOxChart") {
      if (
        comp.spec === undefined &&
        (comp.vega_lite_spec !== undefined || comp.vegaLiteSpec !== undefined)
      ) {
        comp.spec = comp.vega_lite_spec ?? comp.vegaLiteSpec;
        delete comp.vega_lite_spec;
        delete comp.vegaLiteSpec;
      }
    }

    components.push(comp);
  }

  // Ensure EOxMapWorkspace right-sidebar children with stripped `slot` map to `id: "right_col"`
  const usedIds = new Set(
    components.map((c) => (typeof c.id === "string" ? c.id : "")),
  );
  for (const comp of components) {
    if (comp.component === "EOxMapWorkspace" && Array.isArray(comp.children)) {
      comp.children = comp.children.map((childId) => {
        if (
          typeof childId === "string" &&
          rightSidebarIds.has(childId) &&
          childId !== "right_col" &&
          !usedIds.has("right_col")
        ) {
          usedIds.add("right_col");
          components.push({
            id: "right_col",
            component: "Column",
            children: [childId],
          });
          return "right_col";
        }
        return childId;
      });
    }
  }

  // Ensure a component with id="root" exists when a top-level EOxMapWorkspace, EOxMapCompare, or root-like element was given another id
  const hasRoot = components.some((c) => c.id === "root");
  if (!hasRoot && components.length > 0) {
    const workspace = components.find((c) => c.component === "EOxMapWorkspace");
    const compareRoot = components.find((c) => c.component === "EOxMapCompare");
    const candidate = workspace || compareRoot || components[0];
    if (candidate && typeof candidate.id === "string") {
      const oldId = candidate.id;
      const isReferenced = components.some(
        (c) =>
          c !== candidate &&
          ((Array.isArray(c.children) && c.children.includes(oldId)) ||
            c.child === oldId),
      );
      if (!isReferenced) {
        candidate.id = "root";
      } else {
        components.unshift({
          id: "root",
          component: "Column",
          children: [oldId],
        });
      }
    }
  }

  // Enhance EOxMapCompare nodes: full-area layout, slot="map" inside EOxMapWorkspace,
  // auto slot="first"/"second" on child EOxMap nodes, and automatic view sync.
  /** @type {Map<string, Record<string, unknown>>} */
  const compById = new Map();
  /** @type {Set<string>} */
  const workspaceChildIds = new Set();
  for (const comp of components) {
    if (typeof comp.id === "string" && comp.id) {
      compById.set(comp.id, comp);
    }
    if (comp.component === "EOxMapWorkspace" && Array.isArray(comp.children)) {
      for (const cid of comp.children) {
        if (typeof cid === "string") workspaceChildIds.add(cid);
      }
    }
  }

  for (const comp of components) {
    if (comp.component !== "EOxMapCompare") continue;

    if (
      typeof comp.id === "string" &&
      workspaceChildIds.has(comp.id) &&
      comp.slot === undefined
    ) {
      comp.slot = "map";
    }

    if (typeof comp.style !== "string" || !comp.style.trim()) {
      comp.style = "width: 100%; height: 100%;";
    }

    if (comp.value !== undefined) {
      comp.value = normalizeCompareSliderValue(comp.value);
    }
    if (comp.enabled !== undefined) {
      comp.enabled = normalizeCompareEnabled(comp.enabled);
    }

    if (!Array.isArray(comp.children)) continue;
    const childComps = comp.children
      .map((cid) => (typeof cid === "string" ? compById.get(cid) : undefined))
      .filter((c) => Boolean(c));
    const mapChildren =
      childComps.filter((c) => c?.component === "EOxMap").length > 0
        ? /** @type {Array<Record<string, unknown>>} */ (
            childComps.filter((c) => c?.component === "EOxMap")
          )
        : /** @type {Array<Record<string, unknown>>} */ (childComps);

    for (const child of mapChildren) {
      if (child.slot === "left") child.slot = "first";
      else if (child.slot === "right") child.slot = "second";
    }

    let hasFirst = mapChildren.some((c) => c.slot === "first");
    let hasSecond = mapChildren.some((c) => c.slot === "second");
    for (const child of mapChildren.slice(0, 2)) {
      if (typeof child.slot === "string" && child.slot) continue;
      if (!hasFirst) {
        child.slot = "first";
        hasFirst = true;
      } else if (!hasSecond) {
        child.slot = "second";
        hasSecond = true;
      }
    }

    const firstMap =
      mapChildren.find((c) => c.slot === "first") || mapChildren[0];
    const secondMap =
      mapChildren.find((c) => c.slot === "second" && c !== firstMap) ||
      mapChildren.find((c) => c !== firstMap);

    if (firstMap && secondMap) {
      if (
        secondMap.sync === undefined &&
        firstMap.sync === undefined &&
        typeof firstMap.id === "string" &&
        firstMap.id
      ) {
        secondMap.sync = `#${firstMap.id}`;
      }

      for (const viewKey of ["center", "zoom", "zoomExtent", "projection"]) {
        if (
          firstMap[viewKey] !== undefined &&
          secondMap[viewKey] === undefined
        ) {
          secondMap[viewKey] = cloneValue(firstMap[viewKey]);
        } else if (
          secondMap[viewKey] !== undefined &&
          firstMap[viewKey] === undefined
        ) {
          firstMap[viewKey] = cloneValue(secondMap[viewKey]);
        }
      }
    }
  }

  return components;
}

/**
 * Make a Vega-Lite spec fit cleanly inside a narrow `<eox-map-workspace>` sidebar card
 * without clipping long titles or colliding X-axis labels.
 *
 * @param {unknown} rawSpec
 * @returns {unknown}
 */
function makeSidebarChartSpec(rawSpec) {
  if (!rawSpec || typeof rawSpec !== "object" || Array.isArray(rawSpec)) {
    return rawSpec;
  }
  const spec = cloneValue(/** @type {Record<string, unknown>} */ (rawSpec));
  spec.width = "container";
  if (spec.height === undefined) {
    spec.height = 180;
  }
  if (!spec.autosize) {
    spec.autosize = { type: "fit", contains: "padding" };
  }
  if (typeof spec.title === "string") {
    spec.title = {
      text: spec.title,
      anchor: "start",
      fontSize: 12,
      limit: 220,
    };
  } else if (
    spec.title &&
    typeof spec.title === "object" &&
    !Array.isArray(spec.title)
  ) {
    const titleObj = /** @type {Record<string, unknown>} */ (spec.title);
    spec.title = {
      anchor: "start",
      fontSize: 12,
      subtitleFontSize: 10,
      limit: 220,
      subtitleLimit: 220,
      ...titleObj,
    };
  }
  if (
    spec.encoding &&
    typeof spec.encoding === "object" &&
    !Array.isArray(spec.encoding)
  ) {
    const encoding = /** @type {Record<string, unknown>} */ (spec.encoding);
    if (
      encoding.x &&
      typeof encoding.x === "object" &&
      !Array.isArray(encoding.x)
    ) {
      const xEnc = /** @type {Record<string, unknown>} */ (encoding.x);
      if (xEnc.axis !== null) {
        const axisObj =
          xEnc.axis &&
          typeof xEnc.axis === "object" &&
          !Array.isArray(xEnc.axis)
            ? /** @type {Record<string, unknown>} */ (xEnc.axis)
            : {};
        const isCategorical =
          xEnc.type === "nominal" || xEnc.type === "ordinal";
        xEnc.axis = {
          labelOverlap: true,
          ...(isCategorical && axisObj.labelAngle === undefined
            ? { labelAngle: -45 }
            : {}),
          ...axisObj,
        };
      }
    }
  }
  return spec;
}

/**
 * Normalize an A2UI stream, messages array, or shorthand `components` payload
 * into a standard A2UI v0.9 message stream array.
 *
 * @param {unknown} payload
 * @returns {Array<Record<string, unknown>>}
 */
export function normalizeA2uiStream(payload) {
  if (!payload) return [];

  if (Array.isArray(payload)) {
    if (payload.length === 0) return [];
    if (payload.some(isA2uiStreamMessage)) {
      return cloneValue(payload).map((msg) => {
        if (
          msg &&
          typeof msg === "object" &&
          msg.updateComponents &&
          typeof msg.updateComponents === "object" &&
          Array.isArray(msg.updateComponents.components)
        ) {
          return {
            ...msg,
            updateComponents: {
              ...msg.updateComponents,
              components: normalizeA2uiComponents(
                msg.updateComponents.components,
              ),
            },
          };
        }
        return msg;
      });
    }
    const surfaceId = "mcp_app_surface";
    return [
      {
        createSurface: {
          surfaceId,
          catalogId: EOX_A2UI_CATALOG_URL,
          sendDataModel: true,
        },
      },
      {
        updateComponents: {
          surfaceId,
          components: normalizeA2uiComponents(
            /** @type {Array<Record<string, unknown>>} */ (payload),
          ),
        },
      },
    ];
  }

  if (typeof payload !== "object") return [];
  const obj = /** @type {Record<string, unknown>} */ (payload);

  if (obj.a2ui && typeof obj.a2ui === "object") {
    return normalizeA2uiStream(obj.a2ui);
  }
  if (Array.isArray(obj.stream)) {
    return normalizeA2uiStream(obj.stream);
  }
  if (Array.isArray(obj.messages)) {
    return normalizeA2uiStream(obj.messages);
  }
  if (Array.isArray(obj.components)) {
    const surfaceId =
      typeof obj.surfaceId === "string" && obj.surfaceId
        ? obj.surfaceId
        : "mcp_app_surface";
    const catalogId =
      typeof obj.catalogId === "string" && obj.catalogId
        ? obj.catalogId
        : EOX_A2UI_CATALOG_URL;
    const sendDataModel =
      typeof obj.sendDataModel === "boolean" ? obj.sendDataModel : true;

    const normalizedComponents = normalizeA2uiComponents(
      /** @type {Array<Record<string, unknown>>} */ (obj.components),
    );

    // If top-level map properties (`layers`, `compare`, `center`, `zoom`, `bbox`, `extent`, `tile_url`, `geojson`, `projection`)
    // were provided alongside `components` while `EOxMap` nodes omit them, hydrate them.
    const hasTopLevelMap =
      Array.isArray(obj.layers) ||
      obj.tile_url !== undefined ||
      obj.tileUrl !== undefined ||
      obj.geojson !== undefined ||
      obj.bbox !== undefined ||
      obj.extent !== undefined ||
      obj.center !== undefined ||
      obj.zoom !== undefined ||
      obj.zoomExtent !== undefined ||
      obj.projection !== undefined ||
      obj.mapConfig !== undefined ||
      hasCompareMapInput(obj);

    if (hasTopLevelMap) {
      const topMap = normalizeMapPayload(obj);
      for (const comp of normalizedComponents) {
        if (comp.component === "EOxMap") {
          if (!Array.isArray(comp.layers)) {
            if (
              topMap.compare &&
              comp.slot === "second" &&
              topMap.compare.second.layers.length > 0
            ) {
              comp.layers = cloneValue(topMap.compare.second.layers);
            } else if (
              topMap.compare &&
              topMap.compare.first.layers.length > 0
            ) {
              comp.layers = cloneValue(topMap.compare.first.layers);
            } else if (topMap.layers.length > 0) {
              comp.layers = cloneValue(topMap.layers);
            }
          }
          if (comp.center === undefined && topMap.center !== undefined) {
            comp.center = cloneValue(topMap.center);
          }
          if (comp.zoom === undefined && topMap.zoom !== undefined) {
            comp.zoom = topMap.zoom;
          }
          if (
            comp.zoomExtent === undefined &&
            topMap.zoomExtent !== undefined
          ) {
            comp.zoomExtent = cloneValue(topMap.zoomExtent);
          }
          if (
            comp.projection === undefined &&
            topMap.projection !== undefined
          ) {
            comp.projection = topMap.projection;
          }
          if (comp.controls === undefined && topMap.controls !== undefined) {
            comp.controls = cloneValue(topMap.controls);
          }
        }
      }
    }

    const hasWorkspace = normalizedComponents.some(
      (c) => c.component === "EOxMapWorkspace",
    );
    if (hasWorkspace) {
      for (const comp of normalizedComponents) {
        if (comp.component === "EOxChart" && comp.spec !== undefined) {
          comp.spec = makeSidebarChartSpec(comp.spec);
        }
      }
    }

    /** @type {Array<Record<string, unknown>>} */
    const stream = [
      {
        createSurface: {
          surfaceId,
          catalogId,
          sendDataModel,
        },
      },
      {
        updateComponents: {
          surfaceId,
          components: normalizedComponents,
        },
      },
    ];

    if (obj.dataModel && typeof obj.dataModel === "object") {
      stream.push({
        updateDataModel: {
          surfaceId,
          value: cloneValue(obj.dataModel),
        },
      });
    }

    return stream;
  }

  // Auto-compose combined map + chart payloads into an EOxMapWorkspace A2UI stream
  const hasTopChart =
    obj.vega_lite_spec !== undefined ||
    obj.vegaLiteSpec !== undefined ||
    obj.spec !== undefined;
  const hasTopMap =
    Array.isArray(obj.layers) ||
    obj.tile_url !== undefined ||
    obj.tileUrl !== undefined ||
    obj.geojson !== undefined ||
    obj.bbox !== undefined ||
    obj.extent !== undefined ||
    obj.center !== undefined ||
    obj.zoom !== undefined ||
    obj.zoomExtent !== undefined ||
    obj.mapConfig !== undefined ||
    hasCompareMapInput(obj);

  if (hasTopChart && hasTopMap) {
    const mapCfg = normalizeMapPayload(obj);
    const chartCfg = normalizeChartPayload(obj);
    const lcProps =
      mapCfg.layerControlProps && typeof mapCfg.layerControlProps === "object"
        ? mapCfg.layerControlProps
        : {};
    const wantsLc = !mapCfg.hideLayerControl;
    const sharedViewProps = {
      ...(mapCfg.center ? { center: mapCfg.center } : {}),
      ...(mapCfg.zoom !== undefined ? { zoom: mapCfg.zoom } : {}),
      ...(mapCfg.zoomExtent ? { zoomExtent: mapCfg.zoomExtent } : {}),
      ...(mapCfg.projection ? { projection: mapCfg.projection } : {}),
      ...(mapCfg.controls ? { controls: mapCfg.controls } : {}),
    };

    if (mapCfg.compare) {
      const wsChildren = wantsLc
        ? ["auto_compare", "left_col", "right_col"]
        : ["auto_compare", "right_col"];
      /** @type {Array<Record<string, unknown>>} */
      const compareComponents = [
        {
          id: "root",
          component: "EOxMapWorkspace",
          children: wsChildren,
        },
        {
          id: "auto_compare",
          component: "EOxMapCompare",
          slot: "map",
          value: mapCfg.compare.value,
          enabled: mapCfg.compare.enabled,
          style: "width: 100%; height: 100%;",
          children: ["auto_map_first", "auto_map_second"],
        },
        {
          id: "auto_map_first",
          component: "EOxMap",
          slot: "first",
          layers: mapCfg.compare.first.layers,
          ...sharedViewProps,
        },
        {
          id: "auto_map_second",
          component: "EOxMap",
          slot: "second",
          sync: "#auto_map_first",
          layers: mapCfg.compare.second.layers,
          ...sharedViewProps,
        },
        ...(wantsLc
          ? [
              {
                id: "left_col",
                component: "Column",
                children: [
                  ...(mapCfg.compare.first.title ? ["auto_lc_first_hdr"] : []),
                  "auto_lc_first",
                  ...(mapCfg.compare.second.title
                    ? ["auto_lc_second_hdr"]
                    : []),
                  "auto_lc_second",
                ],
              },
              ...(mapCfg.compare.first.title
                ? [
                    {
                      id: "auto_lc_first_hdr",
                      component: "Text",
                      variant: "caption",
                      text: mapCfg.compare.first.title,
                    },
                  ]
                : []),
              {
                id: "auto_lc_first",
                component: "EOxLayercontrol",
                for: "#auto_map_first",
                ...lcProps,
              },
              ...(mapCfg.compare.second.title
                ? [
                    {
                      id: "auto_lc_second_hdr",
                      component: "Text",
                      variant: "caption",
                      text: mapCfg.compare.second.title,
                    },
                  ]
                : []),
              {
                id: "auto_lc_second",
                component: "EOxLayercontrol",
                for: "#auto_map_second",
                ...lcProps,
              },
            ]
          : []),
        {
          id: "right_col",
          component: "Column",
          children: ["auto_chart_card"],
        },
        {
          id: "auto_chart_card",
          component: "Card",
          child: "auto_chart",
        },
        {
          id: "auto_chart",
          component: "EOxChart",
          spec: makeSidebarChartSpec(chartCfg.spec),
          ...(chartCfg.dataValues !== undefined
            ? { dataValues: chartCfg.dataValues }
            : {}),
          ...(chartCfg.opt ? { opt: chartCfg.opt } : {}),
        },
      ];
      return normalizeA2uiStream({ components: compareComponents });
    }

    const wsChildren = wantsLc
      ? ["auto_map", "auto_lc", "right_col"]
      : ["auto_map", "right_col"];
    /** @type {Array<Record<string, unknown>>} */
    const autoComponents = [
      {
        id: "root",
        component: "EOxMapWorkspace",
        children: wsChildren,
      },
      {
        id: "auto_map",
        component: "EOxMap",
        slot: "map",
        layers: mapCfg.layers,
        ...sharedViewProps,
      },
      ...(wantsLc
        ? [
            {
              id: "auto_lc",
              component: "EOxLayercontrol",
              slot: "sidebar",
              for: "eox-map",
              ...lcProps,
            },
          ]
        : []),
      {
        id: "right_col",
        component: "Column",
        children: ["auto_chart_card"],
      },
      {
        id: "auto_chart_card",
        component: "Card",
        child: "auto_chart",
      },
      {
        id: "auto_chart",
        component: "EOxChart",
        spec: makeSidebarChartSpec(chartCfg.spec),
        ...(chartCfg.dataValues !== undefined
          ? { dataValues: chartCfg.dataValues }
          : {}),
        ...(chartCfg.opt ? { opt: chartCfg.opt } : {}),
      },
    ];
    return normalizeA2uiStream({ components: autoComponents });
  }

  return [];
}

/**
 * Normalize a Vega-Lite chart payload into `{ spec, dataValues, opt }` for `<eox-chart>`.
 *
 * @param {Record<string, unknown>} payload
 * @returns {import("../types.ts").NormalizedChartPayload}
 */
export function normalizeChartPayload(payload) {
  const rawSpec =
    payload.vega_lite_spec ??
    payload.vegaLiteSpec ??
    payload.spec ??
    (isDirectVegaLiteSpec(payload) ? payload : {});

  const spec =
    typeof rawSpec === "string"
      ? rawSpec
      : cloneValue(/** @type {Record<string, unknown>} */ (rawSpec));

  const dataValues =
    payload.dataValues !== undefined
      ? payload.dataValues
      : payload.data_values !== undefined
        ? payload.data_values
        : undefined;

  const opt =
    payload.opt && typeof payload.opt === "object"
      ? cloneValue(/** @type {Record<string, unknown>} */ (payload.opt))
      : undefined;

  return {
    spec,
    ...(dataValues !== undefined
      ? {
          dataValues:
            typeof dataValues === "string"
              ? dataValues
              : cloneValue(/** @type {Record<string, unknown>} */ (dataValues)),
        }
      : {}),
    ...(opt ? { opt } : {}),
  };
}

/**
 * Normalize a direct STAC record payload into `<eox-stacinfo>` properties.
 *
 * Keeps `allowHtml` set to `false` unless explicitly enabled (`allowHtml: true`).
 *
 * @param {Record<string, unknown>} payload
 * @returns {import("../types.ts").NormalizedStacPayload}
 */
export function normalizeStacPayload(payload) {
  const stacInfoCfg =
    payload.stacInfo && typeof payload.stacInfo === "object"
      ? /** @type {Record<string, unknown>} */ (payload.stacInfo)
      : undefined;

  const rawData =
    payload.stac ??
    payload.stacData ??
    payload.stac_data ??
    stacInfoCfg?.data ??
    (typeof payload.stac_version === "string" ? payload : (payload.data ?? {}));

  const data =
    typeof rawData === "string"
      ? rawData
      : cloneValue(/** @type {Record<string, unknown>} */ (rawData));

  const source = stacInfoCfg ? { ...payload, ...stacInfoCfg } : payload;

  const hasExplicitSections =
    Array.isArray(source.header) ||
    Array.isArray(source.tags) ||
    Array.isArray(source.body) ||
    Array.isArray(source.featured) ||
    Array.isArray(source.footer);

  const allowHtml = source.allowHtml === true;

  return {
    data,
    ...(Array.isArray(source.header)
      ? { header: cloneValue(source.header) }
      : {}),
    ...(Array.isArray(source.tags) ? { tags: cloneValue(source.tags) } : {}),
    ...(Array.isArray(source.body) ? { body: cloneValue(source.body) } : {}),
    ...(Array.isArray(source.featured)
      ? { featured: cloneValue(source.featured) }
      : {}),
    ...(Array.isArray(source.footer)
      ? { footer: cloneValue(source.footer) }
      : {}),
    allowHtml,
    useDefaultSections: !hasExplicitSections,
    ...(!hasExplicitSections
      ? {
          header: [...DEFAULT_EOX_STACINFO_SECTIONS.header],
          tags: [...DEFAULT_EOX_STACINFO_SECTIONS.tags],
          body: [...DEFAULT_EOX_STACINFO_SECTIONS.body],
          featured: [...DEFAULT_EOX_STACINFO_SECTIONS.featured],
          footer: [...DEFAULT_EOX_STACINFO_SECTIONS.footer],
        }
      : {}),
  };
}

/**
 * Normalize a GeoJSON object or feature array into a FeatureCollection or Feature.
 *
 * @param {unknown} geojson
 * @returns {Record<string, unknown>}
 */
function normalizeGeoJsonInput(geojson) {
  if (Array.isArray(geojson)) {
    return {
      type: "FeatureCollection",
      features: cloneValue(geojson),
    };
  }
  const obj = /** @type {Record<string, unknown>} */ (cloneValue(geojson));
  if (
    obj &&
    typeof obj.type === "string" &&
    obj.type !== "FeatureCollection" &&
    obj.type !== "Feature"
  ) {
    return {
      type: "Feature",
      geometry: obj,
      properties: {},
    };
  }
  return obj;
}

/**
 * Build a tile layer definition from a `tile_url` entry.
 *
 * @param {string | Record<string, unknown>} entry
 * @param {number} index
 * @param {Record<string, unknown>} payload
 * @returns {Record<string, unknown>}
 */
function buildTileLayer(entry, index, payload) {
  if (entry && typeof entry === "object" && !Array.isArray(entry)) {
    const obj = /** @type {Record<string, unknown>} */ (entry);
    if (obj.type && obj.source) {
      return cloneValue(obj);
    }
    const url = typeof obj.url === "string" ? obj.url : "";
    const id = typeof obj.id === "string" ? obj.id : `tile-layer-${index + 1}`;
    const title =
      typeof obj.title === "string" ? obj.title : `Tile Layer ${index + 1}`;
    return {
      type: "Tile",
      properties: { id, title },
      source: {
        type: "XYZ",
        url,
      },
    };
  }

  const url = String(entry);
  const customId =
    typeof payload.layer_id === "string"
      ? payload.layer_id
      : typeof payload.layerId === "string"
        ? payload.layerId
        : undefined;
  const customTitle =
    typeof payload.title === "string"
      ? payload.title
      : typeof payload.layer_title === "string"
        ? payload.layer_title
        : undefined;

  return {
    type: "Tile",
    properties: {
      id:
        index === 0 && customId
          ? customId
          : index === 0
            ? "tile-layer"
            : `tile-layer-${index + 1}`,
      title:
        index === 0 && customTitle
          ? customTitle
          : index === 0
            ? "Tile Layer"
            : `Tile Layer ${index + 1}`,
    },
    source: {
      type: "XYZ",
      url,
    },
  };
}

/**
 * Build normalized `<eox-map>` layers from a payload or comparison side object.
 *
 * @param {Record<string, unknown>} sidePayload
 * @param {boolean | undefined} inheritedBasemap
 * @param {Record<string, unknown> | undefined} [configObj]
 * @param {unknown} [inheritedGeoJson]
 * @param {string | undefined} [inheritedGeoJsonTitle]
 * @returns {Record<string, unknown>[]}
 */
function buildNormalizedMapLayers(
  sidePayload,
  inheritedBasemap,
  configObj,
  inheritedGeoJson,
  inheritedGeoJsonTitle,
) {
  const hasExplicitLayers =
    Array.isArray(sidePayload.layers) ||
    Boolean(configObj && Array.isArray(configObj.layers));

  /** @type {Record<string, unknown>[]} */
  const layers = hasExplicitLayers
    ? cloneValue(
        /** @type {Record<string, unknown>[]} */ (
          sidePayload.layers || configObj?.layers
        ),
      )
    : [];

  const tileUrlInput = sidePayload.tile_url ?? sidePayload.tileUrl;
  if (tileUrlInput) {
    const entries = Array.isArray(tileUrlInput) ? tileUrlInput : [tileUrlInput];
    entries.forEach((entry, idx) => {
      layers.push(buildTileLayer(entry, idx, sidePayload));
    });
  }

  const geojsonInput =
    sidePayload.geojson !== undefined ? sidePayload.geojson : inheritedGeoJson;
  if (geojsonInput) {
    const geojsonTitle =
      typeof sidePayload.geojsonTitle === "string"
        ? sidePayload.geojsonTitle
        : sidePayload.geojson !== undefined &&
            typeof sidePayload.title === "string" &&
            !tileUrlInput
          ? sidePayload.title
          : inheritedGeoJsonTitle || "GeoJSON Layer";

    if (typeof geojsonInput === "string") {
      layers.push({
        type: "Vector",
        properties: {
          id: "geojson-layer",
          title: geojsonTitle,
        },
        source: {
          type: "Vector",
          url: geojsonInput,
          format: "GeoJSON",
        },
      });
    } else if (typeof geojsonInput === "object") {
      layers.push({
        type: "Vector",
        properties: {
          id: "geojson-layer",
          title: geojsonTitle,
        },
        source: {
          type: "Vector",
          features: normalizeGeoJsonInput(geojsonInput),
        },
      });
    }
  }

  const hasRasterOrGroupLayer = layers.some(
    (l) =>
      l &&
      typeof l === "object" &&
      (l.type === "Tile" ||
        l.type === "WebGLTile" ||
        l.type === "Image" ||
        l.type === "Group"),
  );

  const alreadyHasDefaultBasemap = layers.some(
    (l) =>
      l &&
      typeof l === "object" &&
      /** @type {Record<string, any>} */ (l).properties?.id ===
        DEFAULT_EOX_BASEMAP_LAYER.properties.id,
  );

  const effectiveBasemap =
    typeof sidePayload.basemap === "boolean"
      ? sidePayload.basemap
      : inheritedBasemap;

  const shouldAddDefaultBasemap =
    !alreadyHasDefaultBasemap &&
    (effectiveBasemap === true ||
      (effectiveBasemap !== false &&
        (!hasExplicitLayers || !hasRasterOrGroupLayer)));

  if (shouldAddDefaultBasemap) {
    layers.unshift(cloneValue(DEFAULT_EOX_BASEMAP_LAYER));
  }

  return layers;
}

/**
 * Coerce a comparison side input (`Layer[]`, tile URL string, single layer object,
 * or `{ layers, tile_url, geojson, title, basemap }` descriptor) into a plain object.
 *
 * @param {unknown} sideRaw
 * @returns {Record<string, unknown>}
 */
function coerceCompareSideObject(sideRaw) {
  if (!sideRaw) return {};
  if (typeof sideRaw === "string") {
    return { tile_url: sideRaw };
  }
  if (Array.isArray(sideRaw)) {
    return { layers: sideRaw };
  }
  if (typeof sideRaw === "object") {
    const obj = /** @type {Record<string, unknown>} */ (sideRaw);
    const isSingleMapLayer =
      typeof obj.type === "string" &&
      (obj.source !== undefined ||
        (obj.type === "Group" && Array.isArray(obj.layers))) &&
      obj.tile_url === undefined &&
      obj.tileUrl === undefined &&
      obj.geojson === undefined;
    if (isSingleMapLayer) {
      return { layers: [obj] };
    }
    return obj;
  }
  return {};
}

/**
 * Pick the first non-empty trimmed string from candidate label values.
 *
 * @param {...unknown} candidates
 * @returns {string | undefined}
 */
function pickCompareLabel(...candidates) {
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate.trim();
    }
  }
  return undefined;
}

/**
 * Build a canonical `{ first, second, value, enabled }` comparison descriptor
 * when split-screen compare fields are present on `payload`.
 *
 * @param {Record<string, unknown>} payload
 * @returns {import("../types.ts").NormalizedMapCompare | undefined}
 */
function normalizeMapCompareDescriptor(payload) {
  if (!hasCompareMapInput(payload)) return undefined;

  const compareObj =
    payload.compare &&
    typeof payload.compare === "object" &&
    !Array.isArray(payload.compare)
      ? /** @type {Record<string, unknown>} */ (payload.compare)
      : undefined;

  const compareArr = Array.isArray(payload.compare)
    ? payload.compare
    : undefined;

  const compareLayersObj =
    payload.compareLayers &&
    typeof payload.compareLayers === "object" &&
    !Array.isArray(payload.compareLayers)
      ? /** @type {Record<string, unknown>} */ (payload.compareLayers)
      : undefined;

  const compareLayersArr = Array.isArray(payload.compareLayers)
    ? payload.compareLayers
    : undefined;

  const firstRaw =
    compareObj?.first ??
    compareObj?.left ??
    compareObj?.before ??
    compareObj?.a ??
    compareArr?.[0] ??
    compareLayersObj?.first ??
    compareLayersObj?.left ??
    compareLayersObj?.before ??
    compareLayersObj?.a ??
    compareLayersArr?.[0] ??
    payload.leftLayers ??
    payload.firstLayers ??
    payload.beforeLayers;

  const secondRaw =
    compareObj?.second ??
    compareObj?.right ??
    compareObj?.after ??
    compareObj?.b ??
    compareArr?.[1] ??
    compareLayersObj?.second ??
    compareLayersObj?.right ??
    compareLayersObj?.after ??
    compareLayersObj?.b ??
    compareLayersArr?.[1] ??
    payload.rightLayers ??
    payload.secondLayers ??
    payload.afterLayers;

  const firstSideObj = coerceCompareSideObject(firstRaw);
  const secondSideObj = coerceCompareSideObject(secondRaw);

  const inheritedBasemap =
    typeof payload.basemap === "boolean" ? payload.basemap : undefined;
  const inheritedGeoJsonTitle =
    typeof payload.geojsonTitle === "string"
      ? payload.geojsonTitle
      : typeof payload.title === "string" &&
          !(payload.tile_url ?? payload.tileUrl)
        ? payload.title
        : undefined;

  const firstLayers = buildNormalizedMapLayers(
    firstSideObj,
    inheritedBasemap,
    undefined,
    payload.geojson,
    inheritedGeoJsonTitle,
  );
  const secondLayers = buildNormalizedMapLayers(
    secondSideObj,
    inheritedBasemap,
    undefined,
    payload.geojson,
    inheritedGeoJsonTitle,
  );

  const firstTitle = pickCompareLabel(
    firstSideObj.title,
    firstSideObj.label,
    compareObj?.firstTitle,
    compareObj?.leftTitle,
    compareObj?.beforeTitle,
    compareObj?.firstLabel,
    compareObj?.leftLabel,
    compareObj?.beforeLabel,
    payload.firstTitle,
    payload.leftTitle,
    payload.firstLabel,
    payload.leftLabel,
    payload.beforeLabel,
  );

  const secondTitle = pickCompareLabel(
    secondSideObj.title,
    secondSideObj.label,
    compareObj?.secondTitle,
    compareObj?.rightTitle,
    compareObj?.afterTitle,
    compareObj?.secondLabel,
    compareObj?.rightLabel,
    compareObj?.afterLabel,
    payload.secondTitle,
    payload.rightTitle,
    payload.secondLabel,
    payload.rightLabel,
    payload.afterLabel,
  );

  const value = normalizeCompareSliderValue(
    compareObj?.value ??
      compareObj?.split ??
      compareObj?.position ??
      payload.compareValue,
  );

  const enabled = normalizeCompareEnabled(
    compareObj?.enabled ?? payload.compareEnabled,
  );

  return {
    first: {
      layers: firstLayers,
      ...(firstTitle ? { title: firstTitle } : {}),
    },
    second: {
      layers: secondLayers,
      ...(secondTitle ? { title: secondTitle } : {}),
    },
    value,
    enabled,
  };
}

/**
 * Normalize geospatial payload options into `<eox-map>`, `<eox-map-compare>`, and `<eox-layercontrol>` properties.
 *
 * Supports `layers`, `compare` (and aliases `compareLayers`, `leftLayers`/`rightLayers`), `center`, `zoom`,
 * `tile_url` / `tileUrl`, `bbox`, `extent`, `zoomExtent`, `geojson`, `projection`, `controls`, `config`, and `layerControl`.
 *
 * @param {Record<string, unknown>} rawPayload
 * @returns {import("../types.ts").NormalizedMapPayload}
 */
export function normalizeMapPayload(rawPayload) {
  const payload =
    rawPayload.mapConfig && typeof rawPayload.mapConfig === "object"
      ? /** @type {Record<string, unknown>} */ ({
          ...rawPayload,
          .../** @type {Record<string, unknown>} */ (rawPayload.mapConfig),
        })
      : rawPayload;

  const configObj =
    payload.config && typeof payload.config === "object"
      ? cloneValue(/** @type {Record<string, unknown>} */ (payload.config))
      : undefined;

  const compare = normalizeMapCompareDescriptor(payload);

  const hasDirectTopLayers =
    Array.isArray(payload.layers) ||
    Boolean(configObj && Array.isArray(configObj.layers)) ||
    payload.tile_url !== undefined ||
    payload.tileUrl !== undefined;

  const layers =
    compare && !hasDirectTopLayers
      ? cloneValue(compare.first.layers)
      : buildNormalizedMapLayers(
          payload,
          typeof payload.basemap === "boolean" ? payload.basemap : undefined,
          configObj,
        );

  const projection =
    typeof payload.projection === "string"
      ? payload.projection
      : configObj?.view &&
          typeof configObj.view === "object" &&
          typeof (
            /** @type {Record<string, unknown>} */ (configObj.view).projection
          ) === "string"
        ? String(
            /** @type {Record<string, unknown>} */ (configObj.view).projection,
          )
        : undefined;

  const viewObj =
    configObj?.view && typeof configObj.view === "object"
      ? /** @type {Record<string, unknown>} */ (configObj.view)
      : undefined;

  const center = Array.isArray(payload.center)
    ? [...payload.center]
    : Array.isArray(viewObj?.center)
      ? [...viewObj.center]
      : undefined;

  const zoom =
    typeof payload.zoom === "number"
      ? payload.zoom
      : typeof viewObj?.zoom === "number"
        ? viewObj.zoom
        : undefined;

  const rawBbox = Array.isArray(payload.bbox)
    ? [...payload.bbox]
    : Array.isArray(payload.extent)
      ? [...payload.extent]
      : undefined;

  let zoomExtent = Array.isArray(payload.zoomExtent)
    ? [...payload.zoomExtent]
    : Array.isArray(viewObj?.zoomExtent)
      ? [...viewObj.zoomExtent]
      : undefined;

  if (!zoomExtent && rawBbox && rawBbox.length === 4) {
    zoomExtent =
      projection === "EPSG:4326" || !isLonLatExtent(rawBbox)
        ? rawBbox
        : lonLatExtentToMercator(rawBbox);
  }

  const controls =
    payload.controls && typeof payload.controls === "object"
      ? cloneValue(/** @type {Record<string, unknown>} */ (payload.controls))
      : undefined;

  const layerControlRaw = payload.layerControl ?? payload.showLayerControl;
  const hideLayerControl = layerControlRaw === false;
  const showLayerControl =
    layerControlRaw === true ||
    (Boolean(layerControlRaw) && typeof layerControlRaw === "object");

  const layerControlProps =
    layerControlRaw && typeof layerControlRaw === "object"
      ? cloneValue(/** @type {Record<string, unknown>} */ (layerControlRaw))
      : {};

  const hasEmbeddedStac =
    payload.stac !== undefined ||
    payload.stacData !== undefined ||
    payload.stac_data !== undefined ||
    (payload.stacInfo &&
      typeof payload.stacInfo === "object" &&
      /** @type {Record<string, unknown>} */ (payload.stacInfo).data !==
        undefined);

  const stacInfoRaw = payload.stacInfo ?? payload.showStacInfo;
  const showStacInfo =
    stacInfoRaw === true ||
    (Boolean(stacInfoRaw) && typeof stacInfoRaw === "object") ||
    Boolean(hasEmbeddedStac && payload.showStacInfo !== false);

  const stacInfo = hasEmbeddedStac ? normalizeStacPayload(payload) : undefined;

  return {
    layers,
    ...(compare ? { compare } : {}),
    ...(center ? { center } : {}),
    ...(zoom !== undefined ? { zoom } : {}),
    ...(rawBbox ? { bbox: rawBbox } : {}),
    ...(zoomExtent ? { zoomExtent } : {}),
    ...(projection ? { projection } : {}),
    ...(controls ? { controls } : {}),
    ...(configObj ? { config: configObj } : {}),
    showLayerControl,
    hideLayerControl,
    layerControlProps,
    showStacInfo,
    ...(stacInfo ? { stacInfo } : {}),
  };
}

/**
 * Compute `[minLon, minLat, maxLon, maxLat]` bounding box from a GeoJSON object.
 *
 * @param {unknown} geojson
 * @returns {[number, number, number, number] | null}
 */
export function computeGeoJsonBbox(geojson) {
  if (!geojson || typeof geojson !== "object") return null;

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  /**
   * @param {unknown} coords
   */
  function visitCoords(coords) {
    if (!Array.isArray(coords) || coords.length === 0) return;
    if (typeof coords[0] === "number" && typeof coords[1] === "number") {
      const x = coords[0];
      const y = coords[1];
      if (Number.isFinite(x) && Number.isFinite(y)) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
      return;
    }
    for (const child of coords) {
      visitCoords(child);
    }
  }

  /**
   * @param {unknown} node
   */
  function visitNode(node) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      for (const item of node) visitNode(item);
      return;
    }
    const obj = /** @type {Record<string, unknown>} */ (node);
    if (obj.coordinates !== undefined) visitCoords(obj.coordinates);
    if (obj.geometry !== undefined) visitNode(obj.geometry);
    if (Array.isArray(obj.geometries)) visitNode(obj.geometries);
    if (Array.isArray(obj.features)) visitNode(obj.features);
  }

  visitNode(geojson);

  if (!Number.isFinite(minX)) return null;
  return [minX, minY, maxX, maxY];
}
