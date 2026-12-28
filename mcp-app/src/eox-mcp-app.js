import { LitElement, html, nothing } from "lit";
import { MCP_APP_MODES } from "./enums/index.js";
import { applyHostThemeContext, createMcpAppBridge } from "./helpers/bridge.js";
import {
  applyPayloadMethod,
  handleInteractiveEventMethod,
  syncRenderedElementsMethod,
} from "./methods/index.js";

const INTERACTIVE_EVENTS = [
  "a2ui-action",
  "eox-mcp-message",
  "eox-mcp-tool-call",
  "drawend",
  "drawupdate",
];

/**
 * Declarative MCP Apps (`io.modelcontextprotocol/ui`) adapter element for EOxElements.
 *
 * Connects to an MCP Apps host via `@modelcontextprotocol/ext-apps`, listens for
 * `toolresult` (`structuredContent`) notifications, and automatically renders either:
 * - **A2UI mode** (`stream`, `messages`, `components`, or A2UI array) via `<eox-a2ui-wrapper>`
 * - **Direct Geospatial / Chart / STAC mode** (`layers`, `center`, `zoom`, `tile_url`, `bbox`,
 *   `geojson` via `<eox-map>` + optional `<eox-layercontrol>`; `vega_lite_spec`/`spec` via `<eox-chart>`;
 *   or direct `stac` / STAC JSON records via `<eox-stacinfo>` without client-side `fetch()`)
 *
 * Also supports slotted `<eox-map>`, `<eox-layercontrol>`, `<eox-chart>`, `<eox-stacinfo>`, or
 * `<eox-a2ui-wrapper>` children and forwards interactive events back to the host.
 *
 * @element eox-mcp-app
 * @fires eox-mcp-connected - Fired when the MCP Apps initialization handshake completes
 * @fires eox-mcp-toolresult - Fired when an MCP `toolresult` notification is received
 * @fires eox-mcp-toolinput - Fired when an MCP `toolinput` notification is received
 * @fires eox-mcp-tool-result - Fired when a forwarded `eox-mcp-tool-call` completes
 * @fires eox-mcp-error - Fired when connection or host bridge interaction fails
 */
export class EOxMcpApp extends LitElement {
  static get properties() {
    return {
      appName: { attribute: "app-name", type: String },
      appVersion: { attribute: "app-version", type: String },
      autoConnect: { attribute: "auto-connect", type: Boolean },
      autoResize: { attribute: "auto-resize", type: Boolean },
      applyHostTheme: { attribute: "apply-host-theme", type: Boolean },
      forwardDrawend: { attribute: "forward-drawend", type: Boolean },
      forwardA2uiActions: { attribute: "forward-a2ui-actions", type: Boolean },
      drawTool: { attribute: "draw-tool", type: String },
      showLayerControl: { attribute: "show-layercontrol", type: Boolean },
      showStacInfo: { attribute: "show-stacinfo", type: Boolean },
      noShadow: { attribute: "no-shadow", type: Boolean },
      unstyled: { type: Boolean },
      payload: { attribute: false, type: Object },
      toolResult: { attribute: false, type: Object },
      transport: { attribute: false, type: Object },
      app: { attribute: false, type: Object },
      mode: { attribute: false, state: true, type: String },
      connected: { attribute: false, state: true, type: Boolean },
      error: { attribute: false, state: true, type: Object },
      bannerMessage: { attribute: false, state: true, type: String },
      layerControlOpen: { attribute: false, state: true, type: Boolean },
    };
  }

  /** @type {import("./types.ts").McpAppBridge | null} */
  #bridge = null;

  /** @type {WeakSet<Event>} */
  #handledEvents = new WeakSet();

  /** @type {(e: Event) => void} */
  #eventHandler = (e) => {
    if (this.#handledEvents.has(e)) return;
    this.#handledEvents.add(e);
    handleInteractiveEventMethod(e, this);
  };

  /** @type {(e: SecurityPolicyViolationEvent) => void} */
  #cspViolationHandler = (e) => {
    const blocked = e.blockedURI || "resource";
    const directive = e.violatedDirective || "CSP";
    this.bannerMessage = `Blocked by ${directive}: ${blocked}`;
  };

  /** @type {() => void} */
  #dismissBanner = () => {
    this.bannerMessage = "";
    this.error = null;
  };

  /** @type {boolean} */
  #userToggledLayerControl = false;

  /** @type {ResizeObserver | null} */
  #viewportResizeObserver = null;

  /** @type {() => void} */
  #toggleLayerControl = () => {
    this.#userToggledLayerControl = true;
    this.layerControlOpen = !this.layerControlOpen;
  };

  /**
   * @returns {boolean}
   */
  #isNarrowViewport() {
    const rectWidth = this.getBoundingClientRect?.().width ?? 0;
    if (rectWidth > 0) return rectWidth <= 600;
    if (
      typeof window !== "undefined" &&
      typeof window.innerWidth === "number"
    ) {
      return window.innerWidth <= 600;
    }
    return false;
  }

  /** @type {unknown} */
  #payload = null;

  /** @type {unknown} */
  #toolResult = null;

  constructor() {
    super();

    /**
     * Application name reported during the MCP Apps `ui/initialize` handshake.
     *
     * @type {string}
     */
    this.appName = "eox-mcp-app";

    /**
     * Application version reported during the MCP Apps `ui/initialize` handshake.
     *
     * @type {string}
     */
    this.appVersion = "0.1.0";

    /**
     * Automatically connect to the MCP Apps host when mounted inside an iframe
     * or when a custom `transport` / `app` is provided.
     *
     * @type {boolean}
     */
    this.autoConnect = true;

    /**
     * Automatically report container/document size changes to the MCP Apps host.
     *
     * @type {boolean}
     */
    this.autoResize = true;

    /**
     * Automatically apply host theme, CSS variables, and fonts from `hostContext`.
     *
     * @type {boolean}
     */
    this.applyHostTheme = true;

    /**
     * Opt-in forwarding of `drawend` / `drawupdate` AOI events back to the MCP host.
     *
     * @type {boolean}
     */
    this.forwardDrawend = false;

    /**
     * Forward `a2ui-action` events back to the MCP host via `sendMessage` or `callServerTool`.
     *
     * @type {boolean}
     */
    this.forwardA2uiActions = true;

    /**
     * Optional server tool name to invoke (instead of `sendMessage`) when `forwardDrawend` is enabled.
     *
     * @type {string}
     */
    this.drawTool = "";

    /**
     * Show `<eox-layercontrol>` alongside an auto-instantiated `<eox-map>`.
     *
     * @type {boolean}
     */
    this.showLayerControl = false;

    /**
     * Show `<eox-stacinfo>` alongside an auto-instantiated `<eox-map>` when embedded STAC metadata is present.
     *
     * @type {boolean}
     */
    this.showStacInfo = false;

    /**
     * Render without Shadow DOM when true.
     *
     * @type {boolean}
     */
    this.noShadow = false;

    /**
     * Disable default component styling when true.
     *
     * @type {boolean}
     */
    this.unstyled = false;

    /**
     * Optional custom MCP Transport instance (primarily for testing or custom hosts).
     *
     * @type {import("@modelcontextprotocol/sdk/shared/transport.js").Transport | undefined}
     */
    this.transport = undefined;

    /**
     * Optional pre-configured `@modelcontextprotocol/ext-apps` `App` instance.
     *
     * @type {import("@modelcontextprotocol/ext-apps").App | undefined}
     */
    this.app = undefined;

    /**
     * Current resolved rendering mode (`"empty"`, `"a2ui"`, `"map"`, `"chart"`, `"stacinfo"`).
     *
     * @type {import("./types.ts").EoxMcpAppMode}
     */
    this.mode = MCP_APP_MODES.EMPTY;

    /**
     * Whether the MCP Apps bridge has completed initialization.
     *
     * @type {boolean}
     */
    this.connected = false;

    /**
     * Last connection or bridge error, if any.
     *
     * @type {unknown}
     */
    this.error = null;

    /**
     * Non-intrusive fallback error or tile-loading warning displayed in a dismissible banner.
     *
     * @type {string}
     */
    this.bannerMessage = "";

    /**
     * Whether the auto-instantiated `<eox-layercontrol>` panel is expanded in map mode.
     *
     * @type {boolean}
     */
    this.layerControlOpen = true;

    /** @type {number} */
    this._payloadGeneration = 0;
    /** @type {Array<Record<string, unknown>> | null} */
    this._normalizedA2ui = null;
    /** @type {import("./types.ts").NormalizedMapPayload | null} */
    this._normalizedMap = null;
    /** @type {import("./types.ts").NormalizedChartPayload | null} */
    this._normalizedChart = null;
    /** @type {import("./types.ts").NormalizedStacPayload | null} */
    this._normalizedStac = null;
    /** @type {"light" | "dark" | null} */
    this._payloadTheme = null;
  }

  /**
   * Structured content or tool result payload to render directly.
   *
   * @returns {unknown}
   */
  get payload() {
    return this.#payload;
  }

  /**
   * @param {unknown} val
   */
  set payload(val) {
    const oldVal = this.#payload;
    let parsed = val;
    if (typeof val === "string") {
      try {
        parsed = JSON.parse(val);
      } catch {
        parsed = val;
      }
    }
    this.#payload = parsed;
    this.requestUpdate("payload", oldVal);
    applyPayloadMethod(parsed, this);
  }

  /**
   * Raw MCP `CallToolResult` notification params.
   *
   * @returns {unknown}
   */
  get toolResult() {
    return this.#toolResult;
  }

  /**
   * @param {unknown} val
   */
  set toolResult(val) {
    const oldVal = this.#toolResult;
    this.#toolResult = val;
    this.requestUpdate("toolResult", oldVal);
    if (val !== undefined && val !== null) {
      applyPayloadMethod(val, this);
    }
  }

  /**
   * Active MCP Apps bridge instance.
   *
   * @returns {import("./types.ts").McpAppBridge | null}
   */
  get bridge() {
    return this.#bridge;
  }

  createRenderRoot() {
    return this.noShadow ? this : super.createRenderRoot();
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this.#userToggledLayerControl) {
      this.layerControlOpen = !this.#isNarrowViewport();
    }
    for (const eventName of INTERACTIVE_EVENTS) {
      this.addEventListener(eventName, this.#eventHandler);
    }
    if (typeof document !== "undefined") {
      document.addEventListener(
        "securitypolicyviolation",
        /** @type {EventListener} */ (this.#cspViolationHandler),
      );
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    for (const eventName of INTERACTIVE_EVENTS) {
      this.removeEventListener(eventName, this.#eventHandler);
      if (this.renderRoot && this.renderRoot !== this) {
        this.renderRoot.removeEventListener(eventName, this.#eventHandler);
      }
    }
    if (typeof document !== "undefined") {
      document.removeEventListener(
        "securitypolicyviolation",
        /** @type {EventListener} */ (this.#cspViolationHandler),
      );
    }
    if (this.#viewportResizeObserver) {
      this.#viewportResizeObserver.disconnect();
      this.#viewportResizeObserver = null;
    }
    this.disconnect();
  }

  firstUpdated() {
    if (!this.#userToggledLayerControl) {
      this.layerControlOpen = !this.#isNarrowViewport();
    }
    if (typeof ResizeObserver === "function" && !this.#viewportResizeObserver) {
      this.#viewportResizeObserver = new ResizeObserver(() => {
        if (!this.#userToggledLayerControl) {
          this.layerControlOpen = !this.#isNarrowViewport();
        }
      });
      this.#viewportResizeObserver.observe(this);
    }

    if (this.renderRoot && this.renderRoot !== this) {
      for (const eventName of INTERACTIVE_EVENTS) {
        this.renderRoot.addEventListener(eventName, this.#eventHandler);
      }
    }

    const inIframe =
      typeof window !== "undefined" &&
      Boolean(window.parent) &&
      window.parent !== window;

    if (this.autoConnect && (this.transport || this.app || inIframe)) {
      this.connect().catch(() => {
        // Error already recorded on `this.error` and dispatched via `eox-mcp-error`
      });
    }
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    syncRenderedElementsMethod(this);
    if (
      this.autoResize &&
      this.#bridge?.isConnected() &&
      typeof requestAnimationFrame === "function"
    ) {
      requestAnimationFrame(() => {
        if (!this.#bridge?.isConnected()) return;
        const rect = this.getBoundingClientRect();
        const width = Math.ceil(rect.width);
        const height = Math.ceil(rect.height);
        if (width > 0 && height > 0) {
          this.#bridge.sendSizeChanged({ width, height }).catch(() => {});
        }
      });
    }
  }

  /**
   * Establish the MCP Apps bridge connection and perform the `ui/initialize` handshake.
   *
   * @param {import("@modelcontextprotocol/sdk/shared/transport.js").Transport} [transportOverride]
   * @returns {Promise<import("./types.ts").McpAppBridge>}
   */
  async connect(transportOverride) {
    if (this.#bridge?.isConnected()) {
      return this.#bridge;
    }

    if (!this.#bridge) {
      this.#bridge = createMcpAppBridge({
        name: this.appName,
        version: this.appVersion,
        autoResize: this.autoResize,
        applyHostTheme: this.applyHostTheme,
        transport: transportOverride ?? this.transport,
        app: this.app,
        resizeTarget: this,
        onToolResult: (structuredContent, params) => {
          this.#toolResult = params;
          this.#payload = structuredContent ?? params;
          applyPayloadMethod(params, this);

          /**
           * Fired when an MCP `toolresult` notification is received.
           */
          this.dispatchEvent(
            new CustomEvent("eox-mcp-toolresult", {
              detail: { structuredContent, params },
              bubbles: true,
              composed: true,
            }),
          );
        },
        onToolInput: (args, params) => {
          /**
           * Fired when an MCP `toolinput` notification is received.
           */
          this.dispatchEvent(
            new CustomEvent("eox-mcp-toolinput", {
              detail: { arguments: args, params },
              bubbles: true,
              composed: true,
            }),
          );
        },
        onHostContextChanged: () => {
          if (this._payloadTheme && this.applyHostTheme) {
            applyHostThemeContext({ theme: this._payloadTheme });
          }
        },
      });
    }

    try {
      this.error = null;
      await this.#bridge.connect(transportOverride ?? this.transport);
      this.connected = true;

      /**
       * Fired when the MCP Apps initialization handshake completes.
       */
      this.dispatchEvent(
        new CustomEvent("eox-mcp-connected", {
          detail: {
            hostContext: this.#bridge.getHostContext(),
          },
          bubbles: true,
          composed: true,
        }),
      );
      return this.#bridge;
    } catch (err) {
      this.error = err;
      this.connected = false;
      /**
       * Fired when the MCP Apps handshake fails.
       */
      this.dispatchEvent(
        new CustomEvent("eox-mcp-error", {
          detail: { error: err, source: "connect" },
          bubbles: true,
          composed: true,
        }),
      );
      throw err;
    }
  }

  /**
   * Disconnect the MCP Apps bridge and clean up resources.
   *
   * @returns {Promise<void>}
   */
  async disconnect() {
    this.connected = false;
    if (this.#bridge) {
      const bridge = this.#bridge;
      this.#bridge = null;
      await bridge.disconnect();
    }
  }

  /**
   * Send a user message back to the MCP Apps host.
   *
   * @param {string | import("@modelcontextprotocol/ext-apps").McpUiMessageRequest["params"] | import("@modelcontextprotocol/ext-apps").McpUiMessageRequest["params"]["content"]} message
   * @returns {Promise<import("@modelcontextprotocol/ext-apps").McpUiMessageResult>}
   */
  sendMessage(message) {
    if (!this.#bridge) {
      throw new Error(
        "EOxMcpApp is not connected. Call connect() before sendMessage().",
      );
    }
    return this.#bridge.sendMessage(message);
  }

  /**
   * Call an MCP server tool proxied through the host.
   *
   * @param {string | { name: string; arguments?: Record<string, unknown> }} nameOrParams
   * @param {Record<string, unknown>} [args]
   * @returns {Promise<import("@modelcontextprotocol/sdk/types.js").CallToolResult>}
   */
  callServerTool(nameOrParams, args) {
    if (!this.#bridge) {
      throw new Error(
        "EOxMcpApp is not connected. Call connect() before callServerTool().",
      );
    }
    return this.#bridge.callServerTool(nameOrParams, args);
  }

  /**
   * Update the host model context with current view state.
   *
   * @param {string | import("@modelcontextprotocol/ext-apps").McpUiUpdateModelContextRequest["params"]} params
   * @returns {Promise<Record<string, unknown>>}
   */
  updateModelContext(params) {
    if (!this.#bridge) {
      throw new Error(
        "EOxMcpApp is not connected. Call connect() before updateModelContext().",
      );
    }
    return this.#bridge.updateModelContext(params);
  }

  /**
   * Programmatically set the rendered payload.
   *
   * @param {unknown} payload
   */
  setPayload(payload) {
    this.payload = payload;
  }

  /**
   * Render auto-instantiated EOxElement stage when no matching slotted element is supplied.
   *
   * @returns {import("lit").TemplateResult | typeof nothing}
   */
  _renderAutoStage() {
    if (this.mode === MCP_APP_MODES.A2UI) {
      if (this.querySelector("eox-a2ui-wrapper")) return nothing;
      return html`<eox-a2ui-wrapper
        class="eox-mcp-stage-item"
      ></eox-a2ui-wrapper>`;
    }

    if (this.mode === MCP_APP_MODES.STACINFO) {
      if (this.querySelector("eox-stacinfo")) return nothing;
      return html`<eox-stacinfo
        class="eox-mcp-stage-item eox-mcp-stacinfo"
      ></eox-stacinfo>`;
    }

    if (this.mode === MCP_APP_MODES.CHART) {
      if (this.querySelector("eox-chart")) return nothing;
      return html`<eox-chart
        class="eox-mcp-stage-item eox-mcp-chart"
      ></eox-chart>`;
    }

    if (this.mode === MCP_APP_MODES.MAP) {
      const hasSlottedMap = Boolean(this.querySelector("eox-map"));
      const hasSlottedLc = Boolean(this.querySelector("eox-layercontrol"));
      const hasSlottedStac = Boolean(this.querySelector("eox-stacinfo"));
      const wantsLayerControl = this._normalizedMap?.hideLayerControl
        ? false
        : this.showLayerControl ||
          Boolean(this._normalizedMap?.showLayerControl);
      const wantsStacInfo =
        Boolean(this._normalizedMap?.stacInfo) &&
        (this.showStacInfo || Boolean(this._normalizedMap?.showStacInfo));

      if (hasSlottedMap) return nothing;

      return html`
        <div class="eox-mcp-map-shell">
          <eox-map class="eox-mcp-stage-item eox-mcp-map"></eox-map>
          ${wantsLayerControl && !hasSlottedLc
            ? html`
                <div
                  class="eox-mcp-lc-card ${this.layerControlOpen
                    ? "is-open"
                    : "is-collapsed"}"
                >
                  <button
                    type="button"
                    class="eox-mcp-lc-toggle"
                    aria-expanded="${this.layerControlOpen ? "true" : "false"}"
                    aria-label="${this.layerControlOpen
                      ? "Hide layer control"
                      : "Show layer control"}"
                    @click=${this.#toggleLayerControl}
                  >
                    <span class="eox-mcp-lc-title">
                      <svg
                        class="eox-mcp-lc-icon"
                        viewBox="0 0 24 24"
                        width="15"
                        height="15"
                        aria-hidden="true"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                        <polyline points="2 17 12 22 22 17"></polyline>
                        <polyline points="2 12 12 17 22 12"></polyline>
                      </svg>
                      <span class="eox-mcp-lc-label">Layers</span>
                    </span>
                    ${this.layerControlOpen
                      ? html`
                          <svg
                            class="eox-mcp-lc-action-icon"
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            aria-hidden="true"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg>
                        `
                      : html`
                          <svg
                            class="eox-mcp-lc-action-icon"
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            aria-hidden="true"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="6 9 12 15 18 9"></polyline>
                          </svg>
                        `}
                  </button>
                  <eox-layercontrol
                    class="eox-mcp-layercontrol"
                    ?hidden=${!this.layerControlOpen}
                  ></eox-layercontrol>
                </div>
              `
            : nothing}
        </div>
        ${wantsStacInfo && !hasSlottedStac
          ? html`<eox-stacinfo class="eox-mcp-stacinfo"></eox-stacinfo>`
          : nothing}
      `;
    }

    return nothing;
  }

  render() {
    const styles = !this.unstyled
      ? html`
          <style>
            :host {
              display: block;
              width: 100%;
              min-height: 240px;
              box-sizing: border-box;
              color: var(--on-surface, var(--color-text-primary, #0f172a));
              background: var(
                --surface,
                var(--color-background-primary, transparent)
              );
              font-family: var(--font, var(--font-sans, system-ui, sans-serif));
            }
            .eox-mcp-app-root {
              width: 100%;
              height: 100%;
              position: relative;
              container-type: inline-size;
            }
            .eox-mcp-map-shell {
              position: relative;
              width: 100%;
              height: 420px;
            }
            .eox-mcp-map,
            .eox-mcp-chart,
            .eox-mcp-stage-item {
              display: block;
              width: 100%;
              height: 100%;
            }
            .eox-mcp-chart {
              height: 340px;
              min-height: 320px;
            }
            .eox-mcp-stacinfo {
              display: block;
              width: 100%;
              padding: 8px 0;
            }
            .eox-mcp-lc-card {
              position: absolute;
              top: 10px;
              right: 10px;
              z-index: 10;
              display: flex;
              flex-direction: column;
              max-width: calc(100% - 20px);
              max-height: calc(100% - 20px);
              border-radius: 10px;
              color: var(--on-surface, var(--color-text-primary, #0f172a));
              background: color-mix(
                in srgb,
                var(
                    --surface-container-lowest,
                    var(--surface, var(--color-background-primary, #ffffff))
                  )
                  82%,
                transparent
              );
              backdrop-filter: blur(12px);
              -webkit-backdrop-filter: blur(12px);
              border: 1px solid
                var(--outline-variant, rgba(148, 163, 184, 0.35));
              box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
              box-sizing: border-box;
              overflow: hidden;
            }
            .eox-mcp-lc-card.is-open {
              width: min(280px, calc(100% - 20px));
            }
            .eox-mcp-lc-card.is-collapsed {
              width: auto;
              border-radius: 8px;
            }
            .eox-mcp-lc-toggle {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 8px;
              width: 100%;
              padding: 7px 10px;
              border: none;
              background: transparent;
              color: inherit;
              font-size: 12px;
              font-weight: 600;
              font-family: inherit;
              line-height: 1.2;
              cursor: pointer;
              box-sizing: border-box;
            }
            .eox-mcp-lc-card.is-open .eox-mcp-lc-toggle {
              border-bottom: 1px solid
                var(--outline-variant, rgba(148, 163, 184, 0.25));
            }
            .eox-mcp-lc-toggle:hover {
              background: rgba(148, 163, 184, 0.12);
            }
            .eox-mcp-lc-title {
              display: inline-flex;
              align-items: center;
              gap: 6px;
            }
            .eox-mcp-lc-action-icon {
              opacity: 0.75;
              flex-shrink: 0;
            }
            .eox-mcp-layercontrol {
              width: 100%;
              max-height: calc(100% - 34px);
              overflow: auto;
              padding: 6px 8px;
              color: inherit;
              background: transparent;
              box-sizing: border-box;
            }
            .eox-mcp-layercontrol[hidden] {
              display: none;
            }
            eox-a2ui-wrapper eox-map-workspace {
              display: block;
              width: 100%;
              height: 540px !important;
              min-height: 540px;
              pointer-events: auto !important;
            }
            eox-a2ui-wrapper a2ui-surface,
            eox-a2ui-wrapper eox-a2ui-element,
            eox-a2ui-wrapper a2ui-basic-column,
            eox-a2ui-wrapper a2ui-basic-row,
            eox-a2ui-wrapper a2ui-basic-button,
            eox-a2ui-wrapper a2ui-basic-tabs,
            eox-a2ui-wrapper button,
            eox-a2ui-wrapper eox-map-workspace [slot="map"],
            eox-a2ui-wrapper eox-map {
              pointer-events: auto !important;
            }
            eox-a2ui-wrapper eox-map-workspace a2ui-card,
            eox-a2ui-wrapper eox-map-workspace a2ui-basic-card {
              pointer-events: auto !important;
            }
            eox-a2ui-wrapper eox-map-workspace eox-layercontrol,
            eox-a2ui-wrapper
              eox-map-workspace
              > [slot="sidebar"]:not(:has(a2ui-card, a2ui-basic-card)),
            eox-a2ui-wrapper
              eox-map-workspace
              > [slot="sidebar-left"]:not(:has(a2ui-card, a2ui-basic-card)),
            eox-a2ui-wrapper
              eox-map-workspace
              > [slot="sidebar-right"]:not(:has(a2ui-card, a2ui-basic-card)),
            eox-a2ui-wrapper
              eox-map-workspace
              > [slot="right"]:not(:has(a2ui-card, a2ui-basic-card)) {
              pointer-events: auto !important;
              background: transparent;
              color: var(--on-surface, var(--color-text-primary, #0f172a));
              border: none;
              border-radius: 0;
              padding: 8px;
              box-shadow: none;
              box-sizing: border-box;
            }
            eox-a2ui-wrapper eox-map-workspace eox-layercontrol {
              padding: 8px;
            }
            eox-a2ui-wrapper
              eox-map-workspace
              > eox-a2ui-element[slot="sidebar"]:has(> eox-layercontrol),
            eox-a2ui-wrapper
              eox-map-workspace
              > eox-a2ui-element[slot="sidebar-left"]:has(> eox-layercontrol) {
              padding: 0;
              border: none;
              background: transparent;
              box-shadow: none;
            }
            eox-a2ui-wrapper a2ui-basic-row {
              display: flex;
              flex-wrap: wrap;
              gap: 12px;
              width: 100%;
              align-items: stretch;
            }
            eox-a2ui-wrapper a2ui-basic-row > * {
              flex: 1 1 320px;
              min-width: 0;
            }
            eox-a2ui-wrapper eox-map {
              display: block;
              width: 100%;
              height: 320px;
            }
            eox-a2ui-wrapper eox-map-workspace eox-map {
              height: 100%;
            }
            eox-a2ui-wrapper eox-chart {
              display: block;
              width: 100%;
              height: auto;
              min-height: 200px;
              overflow: hidden;
            }
            @container (max-width: 640px) {
              .eox-mcp-map-shell {
                height: 340px;
              }
              eox-a2ui-wrapper eox-map-workspace {
                height: auto !important;
                min-height: 340px;
              }
              eox-a2ui-wrapper a2ui-basic-row > * {
                flex: 1 1 100%;
              }
            }
            .eox-mcp-error-banner {
              position: fixed;
              bottom: 10px;
              left: 10px;
              right: 10px;
              z-index: 30;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 10px;
              padding: 8px 12px;
              border-radius: 8px;
              font-size: 12px;
              line-height: 1.4;
              pointer-events: auto;
              color: var(--on-error-container, #991b1b);
              background: var(--error-container, rgba(254, 226, 226, 0.96));
              border: 1px solid rgba(220, 38, 38, 0.35);
              box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16);
              box-sizing: border-box;
            }
            .eox-mcp-error-text {
              flex: 1 1 auto;
              min-width: 0;
              overflow-wrap: break-word;
            }
            .eox-mcp-error-dismiss {
              flex: 0 0 auto;
              border: none;
              background: transparent;
              color: inherit;
              font-size: 16px;
              line-height: 1;
              cursor: pointer;
              padding: 0 4px;
            }
          </style>
        `
      : nothing;

    const errorBannerText =
      this.bannerMessage ||
      (this.error instanceof Error
        ? this.error.message
        : typeof this.error === "string"
          ? this.error
          : "");

    return html`
      ${styles}
      <div class="eox-mcp-app-root" data-mode="${this.mode}">
        <slot></slot>
        ${this._renderAutoStage()}
        ${errorBannerText
          ? html`
              <div class="eox-mcp-error-banner" role="alert">
                <span class="eox-mcp-error-text">${errorBannerText}</span>
                <button
                  type="button"
                  class="eox-mcp-error-dismiss"
                  aria-label="Dismiss"
                  @click=${this.#dismissBanner}
                >
                  ×
                </button>
              </div>
            `
          : nothing}
      </div>
    `;
  }
}

customElements.define("eox-mcp-app", EOxMcpApp);
