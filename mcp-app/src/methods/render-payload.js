import { MCP_APP_MODES } from "../enums/index.js";
import { applyHostThemeContext } from "../helpers/bridge.js";
import {
  detectPayloadMode,
  extractStructuredContent,
  normalizeA2uiStream,
  normalizeChartPayload,
  normalizeMapPayload,
  normalizeStacPayload,
} from "../helpers/payload.js";
import {
  enhanceMapCompareMethod,
  enhanceMapWorkspaceMethod,
} from "./workspace-responsive.js";

/**
 * Safely assign a property on a custom element, deferring a re-assignment if
 * the custom element is not defined yet so prototype setters are not shadowed.
 *
 * @param {HTMLElement} element
 * @param {string} prop
 * @param {unknown} value
 * @param {() => boolean} isCurrent
 */
function assignElementProp(element, prop, value, isCurrent) {
  if (!element || value === undefined) return;
  const tagName = element.tagName?.toLowerCase();
  const isDefined =
    typeof customElements !== "undefined" &&
    tagName &&
    Boolean(customElements.get(tagName));

  /** @type {any} */ (element)[prop] = value;

  if (
    !isDefined &&
    tagName?.includes("-") &&
    typeof customElements !== "undefined"
  ) {
    customElements.whenDefined(tagName).then(() => {
      if (!isCurrent()) return;
      const proto = Object.getPrototypeOf(element);
      const desc = proto
        ? Object.getOwnPropertyDescriptor(proto, prop)
        : undefined;
      if (desc?.set) {
        delete (/** @type {any} */ (element)[prop]);
        /** @type {any} */ (element)[prop] = value;
      }
    });
  }
}

/** @type {WeakSet<HTMLElement>} */
const patchedA2uiWrappers = new WeakSet();

/** @type {WeakMap<HTMLElement, number>} */
const appliedCompareGenerations = new WeakMap();

/**
 * Resolve a map target inside an A2UI surface for `<eox-layercontrol>` `for` selectors
 * such as `"#map_a"` or `"eox-map#map_b"`, binding the direct element reference so
 * resolution succeeds across Shadow DOM boundaries.
 *
 * @param {HTMLElement} lcEl
 */
function bindA2uiLayerControlTarget(lcEl) {
  const anyLc = /** @type {any} */ (lcEl);
  if (typeof anyLc.for !== "string") return;
  const rawFor = anyLc.for.trim();
  if (!rawFor || rawFor === "eox-map") return;

  const scope = /** @type {ParentNode | null} */ (
    lcEl.closest("a2ui-surface, eox-a2ui-wrapper")
  );
  if (!scope) return;

  /** @type {HTMLElement | null} */
  let matchedMap = null;
  try {
    const found = scope.querySelector(rawFor);
    if (found && found.tagName?.toLowerCase() === "eox-map") {
      matchedMap = /** @type {HTMLElement} */ (found);
    }
  } catch {
    // Ignore invalid selector syntax
  }

  if (!matchedMap) {
    const cleanId = rawFor.replace(/^eox-map/i, "").replace(/^#/, "");
    if (cleanId) {
      for (const mapNode of scope.querySelectorAll("eox-map")) {
        if (mapNode.id === cleanId) {
          matchedMap = /** @type {HTMLElement} */ (mapNode);
          break;
        }
      }
    }
  }

  if (matchedMap && anyLc.for !== matchedMap) {
    assignElementProp(lcEl, "for", matchedMap, () => true);
  }
}

/**
 * Guard against exponential O(2^depth) `injectStyles` recursion in `@eox/elements-a2ui` <= 1.4.0
 * by replacing `wrapper.updated` with an iterative O(N) shadow-root style pass.
 *
 * @param {HTMLElement} wrapper
 */
function guardA2uiWrapperUpdated(wrapper) {
  if (!wrapper || patchedA2uiWrappers.has(wrapper)) return;
  const anyWrapper = /** @type {any} */ (wrapper);
  if (typeof anyWrapper.updated !== "function") return;
  patchedA2uiWrappers.add(wrapper);

  const styleId = "custom-a2ui-style";
  const css = `
    :host(a2ui-surface), a2ui-surface {
      display: block !important;
      width: 100% !important;
      height: 100% !important;
    }
    a2ui-basic-column {
      position: relative !important;
      z-index: 1 !important;
      pointer-events: auto !important;
    }
    a2ui-card, a2ui-basic-card {
      pointer-events: auto !important;
      height: auto !important;
      margin: 0 !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
      overflow-wrap: break-word !important;
      word-break: break-word !important;
    }
    eox-a2ui-element:has(eox-map-workspace), eox-map-workspace,
    eox-a2ui-element:has(eox-map-compare), eox-map-compare {
      width: 100% !important;
      height: 100% !important;
      flex: 1 1 100% !important;
      display: block !important;
    }
    eox-map-compare > eox-a2ui-element,
    eox-map-compare eox-map {
      width: 100% !important;
      height: 100% !important;
      display: block !important;
    }
    eox-a2ui-element {
      pointer-events: auto !important;
    }
  `;

  /** @type {WeakSet<Node>} */
  const observedRoots = new WeakSet();

  /**
   * @param {HTMLElement} root
   */
  const traverseAndEnhance = (root) => {
    // Linear O(N) iterative traversal: each element and shadowRoot is visited at most once
    /** @type {Array<Node>} */
    const stack = [root];
    const visited = new Set();
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || visited.has(node)) continue;
      visited.add(node);

      const el = /** @type {Element} */ (node);
      const tag = el.tagName?.toLowerCase();
      if (tag === "eox-map-workspace") {
        const ws = /** @type {HTMLElement} */ (el);
        if (ws.shadowRoot) {
          enhanceMapWorkspaceMethod(ws);
        } else if (typeof customElements !== "undefined") {
          customElements.whenDefined("eox-map-workspace").then(() => {
            enhanceMapWorkspaceMethod(ws);
          });
        }
      } else if (tag === "eox-map-compare") {
        enhanceMapCompareMethod(/** @type {HTMLElement} */ (el));
      } else if (tag === "eox-layercontrol") {
        bindA2uiLayerControlTarget(/** @type {HTMLElement} */ (el));
      }

      if (el.shadowRoot && !visited.has(el.shadowRoot)) {
        if (
          typeof document !== "undefined" &&
          !el.shadowRoot.querySelector("#" + styleId)
        ) {
          const style = document.createElement("style");
          style.id = styleId;
          style.textContent = css;
          el.shadowRoot.appendChild(style);
        }
        if (
          typeof document !== "undefined" &&
          tag === "eox-layercontrol" &&
          el.closest("eox-map-workspace") &&
          !el.shadowRoot.querySelector("#eox-mcp-lc-hide-title")
        ) {
          const lcStyle = document.createElement("style");
          lcStyle.id = "eox-mcp-lc-hide-title";
          lcStyle.textContent = ".layerstitle { display: none !important; }";
          el.shadowRoot.appendChild(lcStyle);
        }
        if (
          typeof document !== "undefined" &&
          (tag === "a2ui-card" || tag === "a2ui-basic-card") &&
          el.closest("eox-map-workspace") &&
          !el.shadowRoot.querySelector("#eox-mcp-card-flat")
        ) {
          const cardStyle = document.createElement("style");
          cardStyle.id = "eox-mcp-card-flat";
          cardStyle.textContent =
            ":host, section, .card, .a2ui-card, [part='card'] { background: transparent !important; border: none !important; box-shadow: none !important; }";
          el.shadowRoot.appendChild(cardStyle);
        }
        if (
          typeof MutationObserver === "function" &&
          !observedRoots.has(el.shadowRoot)
        ) {
          observedRoots.add(el.shadowRoot);
          const srObserver = new MutationObserver(() => {
            traverseAndEnhance(root);
          });
          srObserver.observe(el.shadowRoot, { childList: true, subtree: true });
        }
        stack.push(el.shadowRoot);
      }

      if (node instanceof Element || node instanceof DocumentFragment) {
        const children = node.children;
        for (let i = children.length - 1; i >= 0; i--) {
          stack.push(children[i]);
        }
      }
    }
  };

  if (typeof MutationObserver === "function" && !observedRoots.has(wrapper)) {
    observedRoots.add(wrapper);
    const rootObserver = new MutationObserver(() => {
      traverseAndEnhance(wrapper);
    });
    rootObserver.observe(wrapper, { childList: true, subtree: true });
  }

  anyWrapper.updated = function (
    /** @type {Map<string, unknown>} */ changedProperties,
  ) {
    const proto = Object.getPrototypeOf(Object.getPrototypeOf(this));
    if (typeof proto?.updated === "function") {
      proto.updated.call(this, changedProperties);
    }
    this.style.pointerEvents = "none";
    traverseAndEnhance(this);
  };
}

/**
 * Resolve a slotted child matching `selector` first, falling back to the
 * component's own rendered element.
 *
 * @param {import("../eox-mcp-app.js").EOxMcpApp} eoxMcpApp
 * @param {string} selector
 * @returns {HTMLElement | null}
 */
export function resolveTargetElementMethod(eoxMcpApp, selector) {
  const slotted = eoxMcpApp.querySelector(selector);
  if (slotted) return /** @type {HTMLElement} */ (slotted);
  const rendered = eoxMcpApp.renderRoot?.querySelector(selector);
  return rendered ? /** @type {HTMLElement} */ (rendered) : null;
}

/** @type {WeakSet<object>} */
const watchedMapTileErrors = new WeakSet();

/**
 * Attach a lightweight `tileloaderror` listener to OpenLayers tile sources on `<eox-map>`
 * so `<eox-mcp-app>` can surface a non-intrusive banner when tiles fail to load.
 *
 * @param {HTMLElement} mapEl
 * @param {import("../eox-mcp-app.js").EOxMcpApp} eoxMcpApp
 */
function attachMapTileErrorListener(mapEl, eoxMcpApp) {
  const anyMapEl = /** @type {any} */ (mapEl);
  const olMap = anyMapEl?.map;
  if (!olMap || typeof olMap.getLayers !== "function") return;
  const attachToLayers = (layers) => {
    if (!layers || typeof layers.forEach !== "function") return;
    layers.forEach((layer) => {
      if (!layer) return;
      if (typeof layer.getLayers === "function") {
        attachToLayers(layer.getLayers());
        return;
      }
      const source =
        typeof layer.getSource === "function" ? layer.getSource() : null;
      if (
        source &&
        typeof source.on === "function" &&
        !watchedMapTileErrors.has(source)
      ) {
        watchedMapTileErrors.add(source);
        source.on("tileloaderror", () => {
          if (!eoxMcpApp.bannerMessage) {
            eoxMcpApp.bannerMessage =
              "Some map tiles failed to load (possible CSP or network error).";
          }
        });
      }
    });
  };
  attachToLayers(olMap.getLayers());
}

/**
 * Apply the normalized payload state onto the active slotted or auto-instantiated EOxElements.
 *
 * @param {import("../eox-mcp-app.js").EOxMcpApp} eoxMcpApp
 */
export function syncRenderedElementsMethod(eoxMcpApp) {
  const generation = eoxMcpApp._payloadGeneration;
  const isCurrent = () => eoxMcpApp._payloadGeneration === generation;

  if (eoxMcpApp.mode === MCP_APP_MODES.A2UI && eoxMcpApp._normalizedA2ui) {
    const wrapper = resolveTargetElementMethod(eoxMcpApp, "eox-a2ui-wrapper");
    if (wrapper) {
      guardA2uiWrapperUpdated(wrapper);
      assignElementProp(
        wrapper,
        "stream",
        eoxMcpApp._normalizedA2ui,
        isCurrent,
      );
    }
    return;
  }

  /**
   * @param {HTMLElement} stacEl
   * @param {import("../types.ts").NormalizedStacPayload} stacCfg
   */
  const syncStacElement = (stacEl, stacCfg) => {
    const anyEl = /** @type {any} */ (stacEl);
    const elementHasCustomSections =
      (Array.isArray(anyEl.header) && anyEl.header.length > 0) ||
      (Array.isArray(anyEl.tags) && anyEl.tags.length > 0) ||
      (Array.isArray(anyEl.body) && anyEl.body.length > 0) ||
      (Array.isArray(anyEl.featured) && anyEl.featured.length > 0) ||
      (Array.isArray(anyEl.footer) && anyEl.footer.length > 0);

    assignElementProp(stacEl, "allowHtml", stacCfg.allowHtml, isCurrent);

    if (!stacCfg.useDefaultSections || !elementHasCustomSections) {
      if (stacCfg.header !== undefined) {
        assignElementProp(stacEl, "header", stacCfg.header, isCurrent);
      }
      if (stacCfg.tags !== undefined) {
        assignElementProp(stacEl, "tags", stacCfg.tags, isCurrent);
      }
      if (stacCfg.body !== undefined) {
        assignElementProp(stacEl, "body", stacCfg.body, isCurrent);
      }
      if (stacCfg.featured !== undefined) {
        assignElementProp(stacEl, "featured", stacCfg.featured, isCurrent);
      }
      if (stacCfg.footer !== undefined) {
        assignElementProp(stacEl, "footer", stacCfg.footer, isCurrent);
      }
    }

    assignElementProp(stacEl, "data", stacCfg.data, isCurrent);
  };

  if (eoxMcpApp.mode === MCP_APP_MODES.STACINFO && eoxMcpApp._normalizedStac) {
    const stacEl = resolveTargetElementMethod(eoxMcpApp, "eox-stacinfo");
    if (stacEl) {
      syncStacElement(stacEl, eoxMcpApp._normalizedStac);
    }
    return;
  }

  if (eoxMcpApp.mode === MCP_APP_MODES.CHART && eoxMcpApp._normalizedChart) {
    const chartEl = resolveTargetElementMethod(eoxMcpApp, "eox-chart");
    if (chartEl) {
      const { spec, dataValues, opt } = eoxMcpApp._normalizedChart;
      if (opt !== undefined) {
        assignElementProp(chartEl, "opt", opt, isCurrent);
      }
      if (dataValues !== undefined) {
        assignElementProp(chartEl, "dataValues", dataValues, isCurrent);
      }
      assignElementProp(chartEl, "spec", spec, isCurrent);
    }
    return;
  }

  if (eoxMcpApp.mode === MCP_APP_MODES.MAP && eoxMcpApp._normalizedMap) {
    const mapCfg = eoxMcpApp._normalizedMap;

    /**
     * @param {HTMLElement} targetMapEl
     * @param {Record<string, unknown>[]} layers
     */
    const syncSingleMapElement = (targetMapEl, layers) => {
      if (mapCfg.config) {
        assignElementProp(targetMapEl, "config", mapCfg.config, isCurrent);
      }
      if (mapCfg.projection) {
        assignElementProp(
          targetMapEl,
          "projection",
          mapCfg.projection,
          isCurrent,
        );
      }
      if (mapCfg.controls) {
        assignElementProp(targetMapEl, "controls", mapCfg.controls, isCurrent);
      }
      assignElementProp(targetMapEl, "layers", layers, isCurrent);
      if (mapCfg.center) {
        assignElementProp(targetMapEl, "center", mapCfg.center, isCurrent);
      }
      if (mapCfg.zoom !== undefined) {
        assignElementProp(targetMapEl, "zoom", mapCfg.zoom, isCurrent);
      }
      if (mapCfg.zoomExtent) {
        assignElementProp(
          targetMapEl,
          "zoomExtent",
          mapCfg.zoomExtent,
          isCurrent,
        );
      }
      attachMapTileErrorListener(targetMapEl, eoxMcpApp);
    };

    /**
     * @param {HTMLElement} lcEl
     * @param {HTMLElement | null} targetMapEl
     * @param {boolean} preserveExplicitForAttr
     */
    const syncLayerControlElement = (
      lcEl,
      targetMapEl,
      preserveExplicitForAttr = false,
    ) => {
      if (
        targetMapEl &&
        (!preserveExplicitForAttr || !lcEl.getAttribute("for"))
      ) {
        assignElementProp(lcEl, "for", targetMapEl, isCurrent);
      }
      if (mapCfg.layerControlProps) {
        for (const [key, val] of Object.entries(mapCfg.layerControlProps)) {
          assignElementProp(lcEl, key, val, isCurrent);
        }
      }
    };

    if (mapCfg.compare) {
      const compareEl = resolveTargetElementMethod(
        eoxMcpApp,
        "eox-map-compare",
      );
      if (compareEl) {
        if (appliedCompareGenerations.get(compareEl) !== generation) {
          appliedCompareGenerations.set(compareEl, generation);
          assignElementProp(
            compareEl,
            "value",
            mapCfg.compare.value,
            isCurrent,
          );
          assignElementProp(
            compareEl,
            "enabled",
            mapCfg.compare.enabled,
            isCurrent,
          );
        }

        const compareMaps = /** @type {HTMLElement[]} */ (
          Array.from(compareEl.querySelectorAll("eox-map"))
        );
        const firstMapEl =
          /** @type {HTMLElement | null} */ (
            compareEl.querySelector('eox-map[slot="first"]')
          ) ||
          compareMaps[0] ||
          null;
        const secondMapEl =
          /** @type {HTMLElement | null} */ (
            compareEl.querySelector('eox-map[slot="second"]')
          ) ||
          compareMaps.find((m) => m !== firstMapEl) ||
          null;

        if (firstMapEl) {
          if (!firstMapEl.getAttribute("slot")) {
            firstMapEl.setAttribute("slot", "first");
          }
          syncSingleMapElement(firstMapEl, mapCfg.compare.first.layers);
        }
        if (secondMapEl) {
          if (!secondMapEl.getAttribute("slot")) {
            secondMapEl.setAttribute("slot", "second");
          }
          syncSingleMapElement(secondMapEl, mapCfg.compare.second.layers);
          if (
            firstMapEl &&
            /** @type {any} */ (secondMapEl).sync !== firstMapEl
          ) {
            assignElementProp(secondMapEl, "sync", firstMapEl, isCurrent);
          }
        }

        const autoLcFirst = /** @type {HTMLElement | null} */ (
          eoxMcpApp.renderRoot?.querySelector(".eox-mcp-layercontrol-first") ||
            null
        );
        const autoLcSecond = /** @type {HTMLElement | null} */ (
          eoxMcpApp.renderRoot?.querySelector(".eox-mcp-layercontrol-second") ||
            null
        );

        if (autoLcFirst || autoLcSecond) {
          if (autoLcFirst) {
            syncLayerControlElement(autoLcFirst, firstMapEl);
          }
          if (autoLcSecond) {
            syncLayerControlElement(autoLcSecond, secondMapEl);
          }
        } else {
          const slottedLcs = /** @type {HTMLElement[]} */ (
            Array.from(eoxMcpApp.querySelectorAll("eox-layercontrol"))
          );
          if (slottedLcs[0]) {
            syncLayerControlElement(slottedLcs[0], firstMapEl, true);
          }
          if (slottedLcs[1]) {
            syncLayerControlElement(slottedLcs[1], secondMapEl, true);
          }
        }

        if (mapCfg.stacInfo) {
          const stacEl = resolveTargetElementMethod(eoxMcpApp, "eox-stacinfo");
          if (stacEl) {
            syncStacElement(stacEl, mapCfg.stacInfo);
          }
        }
        return;
      }
    }

    const mapEl = resolveTargetElementMethod(eoxMcpApp, "eox-map");
    if (mapEl) {
      syncSingleMapElement(mapEl, mapCfg.layers);

      const lcEl = resolveTargetElementMethod(eoxMcpApp, "eox-layercontrol");
      if (lcEl) {
        syncLayerControlElement(lcEl, mapEl);
      }

      if (mapCfg.stacInfo) {
        const stacEl = resolveTargetElementMethod(eoxMcpApp, "eox-stacinfo");
        if (stacEl) {
          syncStacElement(stacEl, mapCfg.stacInfo);
        }
      }
    }
  }
}

/**
 * Parse and apply an incoming payload or MCP `toolresult` to `<eox-mcp-app>`.
 *
 * @param {unknown} rawPayload
 * @param {import("../eox-mcp-app.js").EOxMcpApp} eoxMcpApp
 */
export function applyPayloadMethod(rawPayload, eoxMcpApp) {
  eoxMcpApp._payloadGeneration = (eoxMcpApp._payloadGeneration || 0) + 1;
  eoxMcpApp.bannerMessage = "";

  const structured = extractStructuredContent(rawPayload);
  const mode = detectPayloadMode(structured);

  eoxMcpApp._normalizedA2ui = null;
  eoxMcpApp._normalizedMap = null;
  eoxMcpApp._normalizedChart = null;
  eoxMcpApp._normalizedStac = null;

  eoxMcpApp._payloadTheme = null;
  if (
    structured &&
    typeof structured === "object" &&
    !Array.isArray(structured)
  ) {
    const obj = /** @type {Record<string, unknown>} */ (structured);
    const requestedTheme =
      obj.theme === "dark" || obj.theme === "light"
        ? obj.theme
        : obj.darkMode === true
          ? "dark"
          : obj.darkMode === false
            ? "light"
            : undefined;
    if (requestedTheme) {
      eoxMcpApp._payloadTheme = requestedTheme;
      if (eoxMcpApp.applyHostTheme) {
        applyHostThemeContext({ theme: requestedTheme });
      }
    }
  }

  try {
    if (mode === MCP_APP_MODES.A2UI) {
      eoxMcpApp._normalizedA2ui = normalizeA2uiStream(structured);
    } else if (
      mode === MCP_APP_MODES.STACINFO &&
      structured &&
      typeof structured === "object"
    ) {
      eoxMcpApp._normalizedStac = normalizeStacPayload(
        /** @type {Record<string, unknown>} */ (structured),
      );
    } else if (
      mode === MCP_APP_MODES.CHART &&
      structured &&
      typeof structured === "object"
    ) {
      eoxMcpApp._normalizedChart = normalizeChartPayload(
        /** @type {Record<string, unknown>} */ (structured),
      );
    } else if (
      mode === MCP_APP_MODES.MAP &&
      structured &&
      typeof structured === "object"
    ) {
      eoxMcpApp._normalizedMap = normalizeMapPayload(
        /** @type {Record<string, unknown>} */ (structured),
      );
    } else if (
      rawPayload !== null &&
      rawPayload !== undefined &&
      mode === MCP_APP_MODES.EMPTY
    ) {
      eoxMcpApp.bannerMessage =
        "Could not render payload: no supported map, chart, STAC, or A2UI fields found.";
    }
  } catch (err) {
    eoxMcpApp.bannerMessage =
      err instanceof Error ? err.message : "Failed to render payload.";
  }

  eoxMcpApp.mode = mode;
  eoxMcpApp.requestUpdate();
}
