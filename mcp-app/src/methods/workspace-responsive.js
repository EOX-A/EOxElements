/** @type {WeakSet<HTMLElement>} */
const enhancedWorkspaces = new WeakSet();

/** @type {WeakSet<HTMLElement>} */
const observedMapCompares = new WeakSet();

const WORKSPACE_STYLE_ID = "eox-mcp-workspace-responsive";

const WORKSPACE_RESPONSIVE_CSS = `
  .sidebar-left,
  .sidebar-right {
    gap: 0 !important;
    padding: 0 !important;
    border-radius: 10px;
    color: var(--on-surface, var(--color-text-primary, #0f172a));
    background: color-mix(
      in srgb,
      var(
        --surface-container-lowest,
        var(--surface, var(--color-background-primary, #ffffff))
      ) 88%,
      transparent
    );
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--outline-variant, rgba(148, 163, 184, 0.35));
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
    box-sizing: border-box;
  }
  .sidebar-left.is-collapsed,
  .sidebar-right.is-collapsed {
    width: auto !important;
    max-height: none !important;
    overflow: visible !important;
    background: transparent !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    border: none !important;
    box-shadow: none !important;
  }
  .eox-mcp-ws-toggle {
    pointer-events: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    width: 100%;
    padding: 5px 8px;
    border: none;
    border-bottom: 1px solid var(--outline-variant, rgba(148, 163, 184, 0.25));
    border-radius: 0;
    font-size: 11px;
    font-weight: 600;
    font-family: inherit;
    line-height: 1.2;
    cursor: pointer;
    color: var(--on-surface, var(--color-text-primary, #0f172a));
    background: transparent;
    box-sizing: border-box;
    flex-shrink: 0;
  }
  .eox-mcp-ws-toggle:hover {
    background: rgba(148, 163, 184, 0.12);
  }
  .is-collapsed .eox-mcp-ws-toggle {
    width: auto;
    border-radius: 8px;
    background: color-mix(
      in srgb,
      var(
        --surface-container-lowest,
        var(--surface, var(--color-background-primary, #ffffff))
      ) 88%,
      transparent
    );
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--outline-variant, rgba(148, 163, 184, 0.35));
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18);
  }
  .sidebar-right.is-collapsed .eox-mcp-ws-toggle {
    align-self: flex-end;
  }
  .eox-mcp-ws-toggle-main {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .eox-mcp-ws-chevron {
    opacity: 0.75;
    flex-shrink: 0;
    transition: transform 0.15s ease;
  }
  .eox-mcp-ws-toggle[aria-expanded="true"] .eox-mcp-ws-chevron {
    transform: rotate(180deg);
  }
  .sidebar-left.is-collapsed slot,
  .sidebar-right.is-collapsed slot {
    display: none !important;
  }
  .eox-mcp-ws-toggle[hidden] {
    display: none !important;
  }
  @container (max-width: 640px) {
    :host {
      display: flex !important;
      flex-direction: column !important;
      gap: 10px !important;
      height: auto !important;
      min-height: 340px !important;
      overflow: visible !important;
    }
    ::slotted([slot="map"]) {
      position: relative !important;
      top: auto !important;
      left: auto !important;
      width: 100% !important;
      height: 340px !important;
      min-height: 320px !important;
      flex: 0 0 auto !important;
      border-radius: 8px;
      overflow: hidden;
    }
    .sidebar,
    .sidebar-left,
    .sidebar-right {
      position: relative !important;
      top: auto !important;
      bottom: auto !important;
      left: auto !important;
      right: auto !important;
      width: 100% !important;
      max-width: 100% !important;
      max-height: none !important;
      overflow: visible !important;
      pointer-events: auto !important;
    }
    .sidebar-left.is-collapsed,
    .sidebar-right.is-collapsed {
      width: 100% !important;
    }
    .is-collapsed .eox-mcp-ws-toggle,
    .sidebar-right.is-collapsed .eox-mcp-ws-toggle {
      width: 100%;
      align-self: stretch;
    }
  }
`;

/**
 * Determine whether a workspace element is currently in a narrow viewport (`<= 600px`).
 *
 * @param {HTMLElement} el
 * @returns {boolean}
 */
function isNarrowWorkspace(el) {
  const rectWidth = el?.getBoundingClientRect?.().width ?? 0;
  if (rectWidth > 0) return rectWidth <= 600;
  if (typeof window !== "undefined" && typeof window.innerWidth === "number") {
    return window.innerWidth <= 600;
  }
  return false;
}

/**
 * Build a strict-CSP-safe inline SVG icon element.
 *
 * @param {string} className
 * @param {Array<{ tag: "polygon" | "polyline" | "rect" | "line"; attrs: Record<string, string> }>} shapes
 * @returns {SVGSVGElement}
 */
function createSvgIcon(className, shapes) {
  const svgNs = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNs, "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "15");
  svg.setAttribute("height", "15");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  for (const shape of shapes) {
    const node = document.createElementNS(svgNs, shape.tag);
    for (const [k, v] of Object.entries(shape.attrs)) {
      node.setAttribute(k, v);
    }
    svg.appendChild(node);
  }
  return svg;
}

/**
 * Create a collapsible toggle button for a workspace sidebar.
 *
 * @param {string} label
 * @param {string} extraClass
 * @param {"layers" | "panel"} iconKind
 * @returns {HTMLButtonElement}
 */
function createSidebarToggleButton(label, extraClass, iconKind) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `eox-mcp-ws-toggle ${extraClass}`;
  btn.setAttribute("aria-expanded", "true");
  btn.setAttribute("aria-label", `Hide ${label.toLowerCase()}`);

  const main = document.createElement("span");
  main.className = "eox-mcp-ws-toggle-main";

  const icon =
    iconKind === "layers"
      ? createSvgIcon("eox-mcp-ws-icon", [
          { tag: "polygon", attrs: { points: "12 2 2 7 12 12 22 7 12 2" } },
          { tag: "polyline", attrs: { points: "2 17 12 22 22 17" } },
          { tag: "polyline", attrs: { points: "2 12 12 17 22 12" } },
        ])
      : createSvgIcon("eox-mcp-ws-icon", [
          {
            tag: "rect",
            attrs: { x: "3", y: "3", width: "18", height: "18", rx: "2" },
          },
          { tag: "line", attrs: { x1: "15", y1: "3", x2: "15", y2: "21" } },
        ]);

  const text = document.createElement("span");
  text.textContent = label;
  main.appendChild(icon);
  main.appendChild(text);

  const chevron = createSvgIcon("eox-mcp-ws-chevron", [
    { tag: "polyline", attrs: { points: "6 9 12 15 18 9" } },
  ]);

  btn.appendChild(main);
  btn.appendChild(chevron);
  return btn;
}

/**
 * Check whether any `<slot>` inside a sidebar container has assigned elements.
 *
 * @param {Element} sidebarEl
 * @returns {boolean}
 */
function sidebarHasContent(sidebarEl) {
  const slots = sidebarEl.querySelectorAll("slot");
  for (const slot of slots) {
    if (
      typeof slot.assignedElements === "function" &&
      slot.assignedElements({ flatten: true }).length > 0
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Apply responsive stacked mobile layout and collapsible sidebar toggles
 * to an `<eox-map-workspace>` instance inside `<eox-mcp-app>`.
 *
 * @param {HTMLElement} workspace
 */
export function enhanceMapWorkspaceMethod(workspace) {
  if (!workspace || enhancedWorkspaces.has(workspace)) return;
  const sr = workspace.shadowRoot;
  if (!sr || typeof document === "undefined") return;

  enhancedWorkspaces.add(workspace);

  if (!sr.querySelector(`#${WORKSPACE_STYLE_ID}`)) {
    const style = document.createElement("style");
    style.id = WORKSPACE_STYLE_ID;
    style.textContent = WORKSPACE_RESPONSIVE_CSS;
    sr.appendChild(style);
  }

  const leftSidebar = /** @type {HTMLElement | null} */ (
    sr.querySelector(".sidebar-left") || sr.querySelector(".sidebar")
  );
  const rightSidebar = /** @type {HTMLElement | null} */ (
    sr.querySelector(".sidebar-right")
  );

  let userToggledLeft = false;

  /**
   * @param {HTMLElement | null} sidebarEl
   * @param {HTMLButtonElement} btn
   * @param {string} label
   * @param {boolean} collapsed
   */
  const setCollapsedState = (sidebarEl, btn, label, collapsed) => {
    if (!sidebarEl) return;
    sidebarEl.classList.toggle("is-collapsed", collapsed);
    btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    btn.setAttribute(
      "aria-label",
      collapsed ? `Show ${label.toLowerCase()}` : `Hide ${label.toLowerCase()}`,
    );
  };

  if (leftSidebar && !leftSidebar.querySelector(".eox-mcp-ws-toggle-left")) {
    const leftBtn = createSidebarToggleButton(
      "Layers",
      "eox-mcp-ws-toggle-left",
      "layers",
    );
    leftSidebar.prepend(leftBtn);

    const syncLeftVisibility = () => {
      leftBtn.hidden = !sidebarHasContent(leftSidebar);
    };
    syncLeftVisibility();

    for (const slot of leftSidebar.querySelectorAll("slot")) {
      slot.addEventListener("slotchange", syncLeftVisibility);
    }

    setCollapsedState(
      leftSidebar,
      leftBtn,
      "Layers",
      isNarrowWorkspace(workspace),
    );

    leftBtn.addEventListener("click", () => {
      userToggledLeft = true;
      const isCurrentlyCollapsed =
        leftSidebar.classList.contains("is-collapsed");
      setCollapsedState(leftSidebar, leftBtn, "Layers", !isCurrentlyCollapsed);
    });

    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => {
        if (userToggledLeft) return;
        setCollapsedState(
          leftSidebar,
          leftBtn,
          "Layers",
          isNarrowWorkspace(workspace),
        );
      });
      ro.observe(workspace);
    }
  }

  if (rightSidebar && !rightSidebar.querySelector(".eox-mcp-ws-toggle-right")) {
    const rightBtn = createSidebarToggleButton(
      "Panel",
      "eox-mcp-ws-toggle-right",
      "panel",
    );
    rightSidebar.prepend(rightBtn);

    const syncRightVisibility = () => {
      rightBtn.hidden = !sidebarHasContent(rightSidebar);
    };
    syncRightVisibility();

    for (const slot of rightSidebar.querySelectorAll("slot")) {
      slot.addEventListener("slotchange", syncRightVisibility);
    }

    rightBtn.addEventListener("click", () => {
      const isCurrentlyCollapsed =
        rightSidebar.classList.contains("is-collapsed");
      setCollapsedState(rightSidebar, rightBtn, "Panel", !isCurrentlyCollapsed);
    });
  }
}

/**
 * Assign an `<eox-map>` element reference to `targetMap.sync`, deferring prototype
 * setter invocation if `<eox-map>` has not been defined in `customElements` yet.
 *
 * @param {HTMLElement} targetMap
 * @param {HTMLElement} originMap
 */
function assignMapSyncReference(targetMap, originMap) {
  if (!targetMap || !originMap || targetMap === originMap) return;
  const anyTarget = /** @type {any} */ (targetMap);
  if (anyTarget.sync === originMap) return;

  const isDefined =
    typeof customElements !== "undefined" &&
    Boolean(customElements.get("eox-map"));

  anyTarget.sync = originMap;

  if (!isDefined && typeof customElements !== "undefined") {
    customElements.whenDefined("eox-map").then(() => {
      if (anyTarget.sync !== originMap) return;
      const proto = Object.getPrototypeOf(targetMap);
      const desc = proto
        ? Object.getOwnPropertyDescriptor(proto, "sync")
        : undefined;
      if (desc?.set) {
        delete anyTarget.sync;
        anyTarget.sync = originMap;
      }
    });
  }
}

/**
 * Resolve a map selector (such as `"#map_a"` or `"eox-map#map_a"`) within a scoped root,
 * falling back to `fallbackMap` so synchronization works reliably across Shadow DOM boundaries.
 *
 * @param {ParentNode} scope
 * @param {string} selector
 * @param {HTMLElement} fallbackMap
 * @returns {HTMLElement}
 */
function resolveScopedCompareMap(scope, selector, fallbackMap) {
  const trimmed = selector.trim();
  if (!trimmed) return fallbackMap;

  try {
    const direct = scope.querySelector(trimmed);
    if (direct && direct.tagName?.toLowerCase() === "eox-map") {
      return /** @type {HTMLElement} */ (direct);
    }
  } catch {
    // Ignore invalid CSS selector syntax and fall back to ID matching
  }

  const cleanId = trimmed.replace(/^eox-map/i, "").replace(/^#/, "");
  if (cleanId) {
    const maps = scope.querySelectorAll("eox-map");
    for (const mapNode of maps) {
      if (mapNode.id === cleanId) {
        return /** @type {HTMLElement} */ (mapNode);
      }
    }
  }

  return fallbackMap;
}

/**
 * Ensure an `<eox-map-compare>` element (standalone or inside `<eox-map-workspace>` / A2UI)
 * has full-area layout sizing, `slot="first"` / `slot="second"` assigned on its two child
 * maps or `<eox-a2ui-element>` wrappers, and view `sync` wired via direct element reference.
 *
 * @param {HTMLElement} compareEl
 */
export function enhanceMapCompareMethod(compareEl) {
  if (!compareEl || typeof document === "undefined") return;

  let isSyncing = false;

  const syncCompareDom = () => {
    if (isSyncing) return;
    isSyncing = true;
    try {
      const inWorkspace = Boolean(compareEl.closest("eox-map-workspace"));
      const parentEl = compareEl.parentElement;
      const parentWrapper =
        parentEl?.tagName?.toLowerCase() === "eox-a2ui-element"
          ? parentEl
          : null;

      if (parentWrapper) {
        if (
          inWorkspace &&
          parentWrapper.parentElement?.tagName?.toLowerCase() ===
            "eox-map-workspace" &&
          !parentWrapper.hasAttribute("slot")
        ) {
          parentWrapper.setAttribute("slot", "map");
        }
        parentWrapper.style.display = "block";
        parentWrapper.style.width = "100%";
        parentWrapper.style.flex = "1 1 100%";
        parentWrapper.style.position = "relative";
        if (inWorkspace) {
          parentWrapper.style.height = "100%";
        } else if (
          !parentWrapper.style.height ||
          parentWrapper.style.height === "100%"
        ) {
          parentWrapper.style.height = "420px";
        }
      }

      compareEl.style.display = "block";
      compareEl.style.width = "100%";
      compareEl.style.flex = "1 1 100%";
      compareEl.style.overflow = "hidden";
      if (inWorkspace || parentWrapper) {
        compareEl.style.height = "100%";
      } else if (!compareEl.style.height) {
        compareEl.style.height = "420px";
      }

      const directChildren = /** @type {HTMLElement[]} */ (
        Array.from(compareEl.children)
      );
      if (directChildren.length === 0) return;

      for (const child of directChildren) {
        const rawSlot = child.getAttribute("slot");
        if (rawSlot === "left") child.setAttribute("slot", "first");
        else if (rawSlot === "right") child.setAttribute("slot", "second");
      }

      let hasFirst = directChildren.some(
        (c) => c.getAttribute("slot") === "first",
      );
      let hasSecond = directChildren.some(
        (c) => c.getAttribute("slot") === "second",
      );

      for (const child of directChildren.slice(0, 2)) {
        if (!child.getAttribute("slot")) {
          if (!hasFirst) {
            child.setAttribute("slot", "first");
            hasFirst = true;
          } else if (!hasSecond) {
            child.setAttribute("slot", "second");
            hasSecond = true;
          }
        }

        const tag = child.tagName?.toLowerCase();
        if (tag === "eox-a2ui-element" || tag === "eox-map") {
          child.style.display = "block";
          child.style.width = "100%";
          child.style.height = "100%";
        }
        if (tag === "eox-a2ui-element") {
          const innerMap = /** @type {HTMLElement | null} */ (
            child.querySelector("eox-map")
          );
          if (innerMap) {
            innerMap.style.display = "block";
            innerMap.style.width = "100%";
            innerMap.style.height = "100%";
            /** @type {any} */ (innerMap).map?.updateSize?.();
          }
        } else if (tag === "eox-map") {
          /** @type {any} */ (child).map?.updateSize?.();
        }
      }

      const firstHolder =
        directChildren.find((c) => c.getAttribute("slot") === "first") ||
        directChildren[0];
      const secondHolder =
        directChildren.find(
          (c) => c.getAttribute("slot") === "second" && c !== firstHolder,
        ) || directChildren.find((c) => c !== firstHolder);

      const firstMap = firstHolder
        ? firstHolder.tagName?.toLowerCase() === "eox-map"
          ? firstHolder
          : /** @type {HTMLElement | null} */ (
              firstHolder.querySelector?.("eox-map") || null
            )
        : null;
      const secondMap = secondHolder
        ? secondHolder.tagName?.toLowerCase() === "eox-map"
          ? secondHolder
          : /** @type {HTMLElement | null} */ (
              secondHolder.querySelector?.("eox-map") || null
            )
        : null;

      if (firstMap && secondMap && firstMap !== secondMap) {
        const anyFirst = /** @type {any} */ (firstMap);
        const anySecond = /** @type {any} */ (secondMap);
        const scope = /** @type {ParentNode} */ (
          compareEl.closest("a2ui-surface, eox-a2ui-wrapper") || compareEl
        );

        if (anyFirst.sync && !anySecond.sync) {
          if (typeof anyFirst.sync === "string") {
            const target = resolveScopedCompareMap(
              scope,
              anyFirst.sync,
              secondMap,
            );
            assignMapSyncReference(firstMap, target);
          }
        } else if (anySecond.sync !== firstMap) {
          const target =
            typeof anySecond.sync === "string"
              ? resolveScopedCompareMap(scope, anySecond.sync, firstMap)
              : firstMap;
          assignMapSyncReference(secondMap, target);
        }
      }
    } finally {
      isSyncing = false;
    }
  };

  syncCompareDom();

  if (
    typeof MutationObserver === "function" &&
    !observedMapCompares.has(compareEl)
  ) {
    observedMapCompares.add(compareEl);
    const observer = new MutationObserver(() => {
      syncCompareDom();
    });
    observer.observe(compareEl, { childList: true, subtree: true });
  }
}
