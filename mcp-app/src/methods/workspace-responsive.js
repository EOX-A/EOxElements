/** @type {WeakSet<HTMLElement>} */
const enhancedWorkspaces = new WeakSet();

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
      ) 82%,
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
    gap: 8px;
    width: 100%;
    padding: 7px 10px;
    border: none;
    border-bottom: 1px solid var(--outline-variant, rgba(148, 163, 184, 0.25));
    border-radius: 0;
    font-size: 12px;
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
      ) 82%,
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
  .eox-mcp-ws-action-icon {
    opacity: 0.75;
    flex-shrink: 0;
  }
  .eox-mcp-ws-toggle[aria-expanded="true"] .eox-mcp-ws-icon-open {
    display: none;
  }
  .eox-mcp-ws-toggle[aria-expanded="false"] .eox-mcp-ws-icon-close {
    display: none;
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

  const chevron = createSvgIcon("eox-mcp-ws-action-icon eox-mcp-ws-icon-open", [
    { tag: "polyline", attrs: { points: "6 9 12 15 18 9" } },
  ]);
  const closeIcon = createSvgIcon(
    "eox-mcp-ws-action-icon eox-mcp-ws-icon-close",
    [
      { tag: "line", attrs: { x1: "18", y1: "6", x2: "6", y2: "18" } },
      { tag: "line", attrs: { x1: "6", y1: "6", x2: "18", y2: "18" } },
    ],
  );

  btn.appendChild(main);
  btn.appendChild(chevron);
  btn.appendChild(closeIcon);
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
