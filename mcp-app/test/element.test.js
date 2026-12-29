import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { PostMessageTransport } from "@modelcontextprotocol/ext-apps";

let dom;
let EOxMcpApp;
let lonLatExtentToMercator;

/**
 * Set up JSDOM globals before importing Lit and `<eox-mcp-app>`.
 */
function setupDom() {
  dom = new JSDOM("<!DOCTYPE html><html><body></body></html>", {
    url: "https://example.test/",
  });
  const win = dom.window;

  globalThis.window = /** @type {any} */ (win);
  globalThis.document = win.document;
  globalThis.HTMLElement = win.HTMLElement;
  globalThis.Element = win.Element;
  globalThis.Node = win.Node;
  globalThis.Text = win.Text;
  globalThis.Comment = win.Comment;
  globalThis.DocumentFragment = win.DocumentFragment;
  globalThis.CustomEvent = win.CustomEvent;
  globalThis.Event = win.Event;
  globalThis.customElements = win.customElements;
  globalThis.CSSStyleSheet =
    win.CSSStyleSheet ||
    class MockCSSStyleSheet {
      replaceSync() {}
    };
  globalThis.ResizeObserver = class MockResizeObserver {
    observe() {}
    disconnect() {}
  };
  globalThis.requestAnimationFrame = (cb) => setTimeout(() => cb(0), 0);
  globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
}

/**
 * Create a mock host `postMessage` transport bound to JSDOM's `window`.
 */
function createDomHostTransport() {
  const sentToHost = [];
  const mockParent = {
    postMessage(msg) {
      sentToHost.push(msg);
      if (msg?.method === "ui/initialize") {
        queueMicrotask(() => {
          emit({
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              protocolVersion: "2026-01-26",
              hostInfo: { name: "jsdom-host", version: "1.0.0" },
              hostCapabilities: {
                message: { text: {} },
                serverTools: {},
              },
              hostContext: { theme: "light" },
            },
          });
        });
      } else if (msg?.method === "ui/message") {
        queueMicrotask(() => {
          emit({ jsonrpc: "2.0", id: msg.id, result: { isError: false } });
        });
      } else if (msg?.method === "tools/call") {
        queueMicrotask(() => {
          emit({
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              content: [{ type: "text", text: "done" }],
              structuredContent: {
                center: [10, 50],
                zoom: 5,
              },
            },
          });
        });
      }
    },
  };

  function emit(data) {
    const ev = new globalThis.window.MessageEvent("message", {
      data,
      source: mockParent,
    });
    globalThis.window.dispatchEvent(ev);
  }

  const transport = new PostMessageTransport(
    /** @type {any} */ (mockParent),
    /** @type {any} */ (mockParent),
  );

  return { transport, sentToHost, emit };
}

describe("<eox-mcp-app> custom element", () => {
  before(async () => {
    setupDom();
    const mod = await import("../src/index.js");
    EOxMcpApp = mod.EOxMcpApp;
    lonLatExtentToMercator = mod.lonLatExtentToMercator;
  });

  after(() => {
    dom?.window.close();
  });

  it("connects via MCP Apps handshake and renders auto-instantiated <eox-map> + <eox-layercontrol>", async () => {
    const { transport, emit } = createDomHostTransport();
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    assert.ok(el instanceof EOxMcpApp);
    el.transport = transport;
    el.autoResize = false;

    const events = [];
    el.addEventListener("eox-mcp-connected", (e) => events.push(e.type));
    el.addEventListener("eox-mcp-toolresult", (e) => events.push(e.type));

    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 25));

    assert.equal(el.connected, true);
    assert.ok(events.includes("eox-mcp-connected"));

    emit({
      jsonrpc: "2.0",
      method: "ui/notifications/tool-result",
      params: {
        content: [],
        structuredContent: {
          tile_url: "https://titiler.xyz/cog/tiles/{z}/{x}/{y}.png",
          bbox: [15.8, 47.9, 16.6, 48.4],
          layerControl: true,
        },
      },
    });

    await new Promise((r) => setTimeout(r, 25));
    await el.updateComplete;

    assert.ok(events.includes("eox-mcp-toolresult"));
    assert.equal(el.mode, "map");

    const mapEl = el.shadowRoot.querySelector("eox-map");
    const lcEl = el.shadowRoot.querySelector("eox-layercontrol");
    assert.ok(mapEl);
    assert.ok(lcEl);
    assert.equal(mapEl.layers.length, 2);
    assert.equal(
      mapEl.layers[1].source.url,
      "https://titiler.xyz/cog/tiles/{z}/{x}/{y}.png",
    );
    assert.deepEqual(
      mapEl.zoomExtent,
      lonLatExtentToMercator([15.8, 47.9, 16.6, 48.4]),
    );
    assert.equal(lcEl.for, mapEl);

    el.remove();
  });

  it("configures slotted <eox-map> without duplicating auto-stage", async () => {
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    el.autoConnect = false;
    const slottedMap = /** @type {any} */ (document.createElement("eox-map"));
    el.appendChild(slottedMap);
    document.body.appendChild(el);

    el.payload = {
      layers: [
        { type: "Tile", properties: { id: "custom" }, source: { type: "OSM" } },
      ],
      center: [16.37, 48.21],
      zoom: 11,
    };

    await el.updateComplete;

    assert.equal(el.shadowRoot.querySelector("eox-map"), null);
    assert.equal(slottedMap.layers[0].properties.id, "custom");
    assert.deepEqual(slottedMap.center, [16.37, 48.21]);
    assert.equal(slottedMap.zoom, 11);

    el.remove();
  });

  it("renders Vega-Lite chart specs into <eox-chart>", async () => {
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    el.autoConnect = false;
    document.body.appendChild(el);

    const spec = {
      $schema: "https://vega.github.io/schema/vega-lite/v5.json",
      mark: "bar",
      data: { values: [{ x: "A", y: 10 }] },
    };
    el.payload = {
      vega_lite_spec: spec,
      dataValues: { extra: [{ x: "B", y: 20 }] },
    };

    await el.updateComplete;
    assert.equal(el.mode, "chart");

    const chartEl = /** @type {any} */ (
      el.shadowRoot.querySelector("eox-chart")
    );
    assert.ok(chartEl);
    assert.deepEqual(chartEl.spec, spec);
    assert.deepEqual(chartEl.dataValues, { extra: [{ x: "B", y: 20 }] });

    el.remove();
  });

  it("renders direct STAC records into <eox-stacinfo> without fetch() and defaults allowHtml to false", async () => {
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    el.autoConnect = false;
    document.body.appendChild(el);

    const stacRecord = {
      stac_version: "1.0.0",
      type: "Collection",
      id: "sentinel-2-l2a",
      title: "Sentinel-2 L2A",
      description: "Surface reflectance",
    };
    el.payload = { stac: stacRecord };

    await el.updateComplete;
    assert.equal(el.mode, "stacinfo");

    const stacEl = /** @type {any} */ (
      el.shadowRoot.querySelector("eox-stacinfo")
    );
    assert.ok(stacEl);
    assert.deepEqual(stacEl.data, stacRecord);
    assert.equal(stacEl.allowHtml, false);
    assert.deepEqual(stacEl.header, ["title"]);

    el.remove();
  });

  it("delegates A2UI components and stream payloads to <eox-a2ui-wrapper>", async () => {
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    el.autoConnect = false;
    document.body.appendChild(el);

    el.payload = {
      components: [
        { id: "root", component: "EOxMap", zoom: 6, center: [16.37, 48.21] },
      ],
    };

    await el.updateComplete;
    assert.equal(el.mode, "a2ui");

    const wrapper = /** @type {any} */ (
      el.shadowRoot.querySelector("eox-a2ui-wrapper")
    );
    assert.ok(wrapper);
    assert.equal(wrapper.stream.length, 2);
    assert.ok(wrapper.stream[0].createSurface);
    assert.deepEqual(wrapper.stream[1].updateComponents.components, [
      { id: "root", component: "EOxMap", zoom: 6, center: [16.37, 48.21] },
    ]);

    el.remove();
  });

  it("guards <eox-a2ui-wrapper>.updated() with an O(N) shadow-root pass", async () => {
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    el.autoConnect = false;
    const wrapper = /** @type {any} */ (
      document.createElement("eox-a2ui-wrapper")
    );
    let origCalled = 0;
    wrapper.updated = () => {
      origCalled += 1;
    };

    // Build a deep nested tree + shadowRoot to ensure linear traversal
    const host = document.createElement("div");
    const sr = host.attachShadow({ mode: "open" });
    let cursor = sr;
    for (let i = 0; i < 25; i++) {
      const child = document.createElement("div");
      cursor.appendChild(child);
      cursor = child;
    }
    wrapper.appendChild(host);
    el.appendChild(wrapper);
    document.body.appendChild(el);

    el.payload = {
      components: [{ id: "root", component: "EOxMap", zoom: 4 }],
    };
    await el.updateComplete;

    const start = Date.now();
    wrapper.updated(new Map());
    const elapsed = Date.now() - start;

    assert.equal(origCalled, 0);
    assert.ok(sr.querySelector("#custom-a2ui-style"));
    assert.ok(elapsed < 250);

    el.remove();
  });

  it("forwards a2ui-action, eox-mcp-message, eox-mcp-tool-call, and opt-in drawend over the bridge", async () => {
    const { transport, sentToHost } = createDomHostTransport();
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    el.transport = transport;
    el.autoResize = false;

    const slottedChild = document.createElement("div");
    el.appendChild(slottedChild);
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 25));

    // 1. a2ui-action -> sendMessage
    slottedChild.dispatchEvent(
      new CustomEvent("a2ui-action", {
        detail: { name: "select_scene", context: { id: "S2A" } },
        bubbles: true,
        composed: true,
      }),
    );

    // 2. eox-mcp-message -> sendMessage
    slottedChild.dispatchEvent(
      new CustomEvent("eox-mcp-message", {
        detail: "Zoomed to Austria",
        bubbles: true,
        composed: true,
      }),
    );

    // 3. eox-mcp-tool-call with updateView -> callServerTool + updates payload
    let toolCallbackResult = null;
    slottedChild.dispatchEvent(
      new CustomEvent("eox-mcp-tool-call", {
        detail: {
          name: "refresh_map",
          arguments: { region: "AT" },
          updateView: true,
          onResult: (res) => {
            toolCallbackResult = res;
          },
        },
        bubbles: true,
        composed: true,
      }),
    );

    // 4. drawend is ignored unless forwardDrawend is enabled
    const sampleGeoJson = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [16.0, 48.0],
                [16.5, 48.0],
                [16.5, 48.3],
                [16.0, 48.3],
                [16.0, 48.0],
              ],
            ],
          },
          properties: {},
        },
      ],
    };
    slottedChild.dispatchEvent(
      new CustomEvent("drawend", {
        detail: { geoJSON: sampleGeoJson },
        bubbles: true,
        composed: true,
      }),
    );

    await new Promise((r) => setTimeout(r, 25));

    const messagesBeforeDrawOptIn = sentToHost.filter(
      (m) => m.method === "ui/message",
    );
    assert.equal(messagesBeforeDrawOptIn.length, 2);
    assert.ok(
      messagesBeforeDrawOptIn[0].params.content[0].text.includes(
        "select_scene",
      ),
    );
    assert.equal(
      messagesBeforeDrawOptIn[1].params.content[0].text,
      "Zoomed to Austria",
    );

    const toolCalls = sentToHost.filter((m) => m.method === "tools/call");
    assert.equal(toolCalls.length, 1);
    assert.equal(toolCalls[0].params.name, "refresh_map");
    assert.ok(toolCallbackResult);
    assert.equal(el.mode, "map");

    // 5. Enable forwardDrawend + drawTool -> drawend invokes callServerTool
    el.forwardDrawend = true;
    el.drawTool = "search_by_aoi";
    slottedChild.dispatchEvent(
      new CustomEvent("drawend", {
        detail: { geoJSON: sampleGeoJson },
        bubbles: true,
        composed: true,
      }),
    );

    await new Promise((r) => setTimeout(r, 25));
    const allToolCalls = sentToHost.filter((m) => m.method === "tools/call");
    assert.equal(allToolCalls.length, 2);
    assert.equal(allToolCalls[1].params.name, "search_by_aoi");
    assert.deepEqual(
      allToolCalls[1].params.arguments.bbox,
      [16.0, 48.0, 16.5, 48.3],
    );

    el.remove();
  });

  it("renders a dismissible fallback error banner for invalid payloads and supports modular subpath imports", async () => {
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    el.autoConnect = false;
    document.body.appendChild(el);

    el.payload = { unknownKey: true };
    await el.updateComplete;

    const banner = el.shadowRoot.querySelector(".eox-mcp-error-banner");
    assert.ok(
      banner,
      "error banner should be rendered for unsupported payload",
    );
    assert.ok(banner.textContent.includes("Could not render payload"));

    const dismissBtn = banner.querySelector(".eox-mcp-error-dismiss");
    assert.ok(dismissBtn);
    dismissBtn.click();
    await el.updateComplete;
    assert.equal(el.shadowRoot.querySelector(".eox-mcp-error-banner"), null);

    const [mapMod, chartMod, stacMod, a2uiMod] = await Promise.all([
      import("@eox/elements-mcp-app/map"),
      import("@eox/elements-mcp-app/chart"),
      import("@eox/elements-mcp-app/stacinfo"),
      import("@eox/elements-mcp-app/a2ui"),
    ]);
    assert.equal(typeof mapMod.normalizeMapPayload, "function");
    assert.equal(typeof chartMod.normalizeChartPayload, "function");
    assert.equal(typeof stacMod.normalizeStacPayload, "function");
    assert.equal(typeof a2uiMod.normalizeA2uiStream, "function");

    el.remove();
  });

  it("toggles <eox-layercontrol> in map mode and defaults to collapsed on narrow viewports", async () => {
    const prevInnerWidth = globalThis.window.innerWidth;

    try {
      // Desktop width: expanded by default, toggleable
      globalThis.window.innerWidth = 1024;
      const desktopEl = /** @type {any} */ (
        document.createElement("eox-mcp-app")
      );
      desktopEl.autoConnect = false;
      desktopEl.showLayerControl = true;
      document.body.appendChild(desktopEl);

      desktopEl.payload = {
        center: [16.37, 48.21],
        zoom: 9,
      };
      await desktopEl.updateComplete;

      const desktopToggle = /** @type {HTMLButtonElement} */ (
        desktopEl.shadowRoot.querySelector(".eox-mcp-lc-toggle")
      );
      const desktopLc = /** @type {HTMLElement} */ (
        desktopEl.shadowRoot.querySelector("eox-layercontrol")
      );
      assert.ok(desktopToggle);
      assert.ok(desktopLc);
      assert.equal(desktopToggle.getAttribute("aria-expanded"), "true");
      assert.equal(desktopLc.hidden, false);

      desktopToggle.click();
      await desktopEl.updateComplete;
      assert.equal(desktopToggle.getAttribute("aria-expanded"), "false");
      assert.equal(desktopLc.hidden, true);

      desktopToggle.click();
      await desktopEl.updateComplete;
      assert.equal(desktopToggle.getAttribute("aria-expanded"), "true");
      assert.equal(desktopLc.hidden, false);
      desktopEl.remove();

      // Mobile / narrow viewport: collapsed by default, one-click expandable
      globalThis.window.innerWidth = 375;
      const mobileEl = /** @type {any} */ (
        document.createElement("eox-mcp-app")
      );
      mobileEl.autoConnect = false;
      mobileEl.showLayerControl = true;
      document.body.appendChild(mobileEl);

      mobileEl.payload = {
        center: [16.37, 48.21],
        zoom: 9,
      };
      await mobileEl.updateComplete;

      const mobileToggle = /** @type {HTMLButtonElement} */ (
        mobileEl.shadowRoot.querySelector(".eox-mcp-lc-toggle")
      );
      const mobileLc = /** @type {HTMLElement} */ (
        mobileEl.shadowRoot.querySelector("eox-layercontrol")
      );
      assert.ok(mobileToggle);
      assert.ok(mobileLc);
      assert.equal(mobileToggle.getAttribute("aria-expanded"), "false");
      assert.equal(mobileLc.hidden, true);

      mobileToggle.click();
      await mobileEl.updateComplete;
      assert.equal(mobileToggle.getAttribute("aria-expanded"), "true");
      assert.equal(mobileLc.hidden, false);
      mobileEl.remove();
    } finally {
      globalThis.window.innerWidth = prevInnerWidth;
    }
  });

  it("enhances <eox-map-workspace> with mobile stacked styles and collapsible sidebars", async () => {
    const prevInnerWidth = globalThis.window.innerWidth;

    try {
      globalThis.window.innerWidth = 375;
      const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
      el.autoConnect = false;
      const wrapper = /** @type {any} */ (
        document.createElement("eox-a2ui-wrapper")
      );
      wrapper.updated = () => {};

      const workspace = document.createElement("eox-map-workspace");
      const wsShadow = workspace.attachShadow({ mode: "open" });
      wsShadow.innerHTML = `
        <slot name="map"></slot>
        <div class="sidebar sidebar-left">
          <slot name="sidebar"></slot>
          <slot name="sidebar-left"></slot>
        </div>
        <div class="sidebar-right">
          <slot name="sidebar-right"></slot>
          <slot name="right"></slot>
        </div>
      `;
      const mapChild = document.createElement("eox-map");
      mapChild.setAttribute("slot", "map");
      const lcChild = document.createElement("eox-layercontrol");
      lcChild.setAttribute("slot", "sidebar");
      const chartChild = document.createElement("eox-chart");
      chartChild.setAttribute("slot", "sidebar-right");
      workspace.append(mapChild, lcChild, chartChild);

      wrapper.appendChild(workspace);
      el.appendChild(wrapper);
      document.body.appendChild(el);

      el.payload = {
        components: [
          {
            id: "root",
            component: "EOxMapWorkspace",
            children: ["m", "lc", "ch"],
          },
        ],
      };
      await el.updateComplete;
      wrapper.updated(new Map());

      const responsiveStyle = wsShadow.querySelector(
        "#eox-mcp-workspace-responsive",
      );
      assert.ok(responsiveStyle);
      assert.ok(
        responsiveStyle.textContent?.includes("@container (max-width: 640px)"),
      );

      const leftSidebar = wsShadow.querySelector(".sidebar-left");
      const rightSidebar = wsShadow.querySelector(".sidebar-right");
      const leftToggle = /** @type {HTMLButtonElement} */ (
        wsShadow.querySelector(".eox-mcp-ws-toggle-left")
      );
      const rightToggle = /** @type {HTMLButtonElement} */ (
        wsShadow.querySelector(".eox-mcp-ws-toggle-right")
      );
      assert.ok(leftSidebar);
      assert.ok(rightSidebar);
      assert.ok(leftToggle);
      assert.ok(rightToggle);

      // Left sidebar defaults to collapsed on <= 600px
      assert.equal(leftSidebar.classList.contains("is-collapsed"), true);
      assert.equal(leftToggle.getAttribute("aria-expanded"), "false");

      leftToggle.click();
      assert.equal(leftSidebar.classList.contains("is-collapsed"), false);
      assert.equal(leftToggle.getAttribute("aria-expanded"), "true");

      // Right sidebar is toggleable too
      assert.equal(rightSidebar.classList.contains("is-collapsed"), false);
      rightToggle.click();
      assert.equal(rightSidebar.classList.contains("is-collapsed"), true);
      assert.equal(rightToggle.getAttribute("aria-expanded"), "false");

      el.remove();
    } finally {
      globalThis.window.innerWidth = prevInnerWidth;
    }
  });

  it("renders split-screen <eox-map-compare> with synced <eox-map> slots, A/B labels, and dual <eox-layercontrol> sections", async () => {
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    el.autoConnect = false;
    document.body.appendChild(el);

    el.payload = {
      center: [16.37, 48.21],
      zoom: 11,
      bbox: [16.0, 48.0, 16.6, 48.4],
      layerControl: { tools: ["opacity"] },
      compare: {
        value: 40,
        enabled: "true",
        first: {
          title: "Before Flood",
          tile_url: "https://titiler.xyz/before/{z}/{x}/{y}.png",
        },
        second: {
          title: "After Flood",
          tile_url: "https://titiler.xyz/after/{z}/{x}/{y}.png",
        },
      },
    };

    await el.updateComplete;
    assert.equal(el.mode, "map");

    const compareEl = /** @type {any} */ (
      el.shadowRoot.querySelector("eox-map-compare")
    );
    assert.ok(compareEl, "<eox-map-compare> should be rendered");
    assert.equal(compareEl.value, 40);
    assert.equal(compareEl.enabled, "true");

    const firstMap = /** @type {any} */ (
      compareEl.querySelector('eox-map[slot="first"]')
    );
    const secondMap = /** @type {any} */ (
      compareEl.querySelector('eox-map[slot="second"]')
    );
    assert.ok(firstMap);
    assert.ok(secondMap);
    assert.notEqual(firstMap.id, secondMap.id);
    assert.equal(secondMap.sync, firstMap);

    assert.equal(firstMap.layers.length, 2);
    assert.equal(secondMap.layers.length, 2);
    assert.equal(
      firstMap.layers[1].source.url,
      "https://titiler.xyz/before/{z}/{x}/{y}.png",
    );
    assert.equal(
      secondMap.layers[1].source.url,
      "https://titiler.xyz/after/{z}/{x}/{y}.png",
    );
    assert.deepEqual(firstMap.center, [16.37, 48.21]);
    assert.deepEqual(secondMap.center, [16.37, 48.21]);
    assert.equal(firstMap.zoom, 11);
    assert.equal(secondMap.zoom, 11);

    // A/B corner pill labels
    const firstBadge = el.shadowRoot.querySelector(
      '[data-compare-badge="first"]',
    );
    const secondBadge = el.shadowRoot.querySelector(
      '[data-compare-badge="second"]',
    );
    assert.ok(firstBadge);
    assert.ok(secondBadge);
    assert.equal(firstBadge.textContent?.trim(), "Before Flood");
    assert.equal(secondBadge.textContent?.trim(), "After Flood");

    // Dual <eox-layercontrol> sections targeting first and second maps
    const lcFirst = /** @type {any} */ (
      el.shadowRoot.querySelector(".eox-mcp-layercontrol-first")
    );
    const lcSecond = /** @type {any} */ (
      el.shadowRoot.querySelector(".eox-mcp-layercontrol-second")
    );
    assert.ok(lcFirst);
    assert.ok(lcSecond);
    assert.equal(lcFirst.for, firstMap);
    assert.equal(lcSecond.for, secondMap);
    assert.deepEqual(lcFirst.tools, ["opacity"]);
    assert.deepEqual(lcSecond.tools, ["opacity"]);

    // Simulate user dragging slider to 72 and toggling layer control — slider value stays at 72
    compareEl.value = 72;
    const toggleBtn = /** @type {HTMLButtonElement} */ (
      el.shadowRoot.querySelector(".eox-mcp-lc-toggle")
    );
    toggleBtn.click();
    await el.updateComplete;
    assert.equal(compareEl.value, 72);

    // Updating payload with enabled: "first" hides the second side's badge and updates compareEl
    el.payload = {
      ...el.payload,
      compare: {
        ...el.payload.compare,
        value: 25,
        enabled: "first",
      },
    };
    await el.updateComplete;
    assert.equal(compareEl.value, 25);
    assert.equal(compareEl.enabled, "first");
    assert.ok(el.shadowRoot.querySelector('[data-compare-badge="first"]'));
    assert.equal(
      el.shadowRoot.querySelector('[data-compare-badge="second"]'),
      null,
    );

    el.remove();
  });

  it("enhances A2UI <eox-map-compare> inside <eox-map-workspace> with auto slots, full-area layout, and element-reference sync", async () => {
    const el = /** @type {any} */ (document.createElement("eox-mcp-app"));
    el.autoConnect = false;
    const wrapper = /** @type {any} */ (
      document.createElement("eox-a2ui-wrapper")
    );
    wrapper.updated = () => {};

    const workspace = document.createElement("eox-map-workspace");
    const wsShadow = workspace.attachShadow({ mode: "open" });
    wsShadow.innerHTML = `
      <slot name="map"></slot>
      <div class="sidebar sidebar-left"><slot name="sidebar"></slot></div>
      <div class="sidebar-right"><slot name="sidebar-right"></slot></div>
    `;

    // Simulate A2UI rendered DOM where EOxMap.schema omitted slot on child <eox-a2ui-element> wrappers
    const compareWrapper = document.createElement("eox-a2ui-element");
    const compareEl = document.createElement("eox-map-compare");
    const mapWrapperA = document.createElement("eox-a2ui-element");
    const mapA = /** @type {any} */ (document.createElement("eox-map"));
    mapA.id = "map_a";
    mapWrapperA.appendChild(mapA);

    const mapWrapperB = document.createElement("eox-a2ui-element");
    const mapB = /** @type {any} */ (document.createElement("eox-map"));
    mapB.id = "map_b";
    mapB.sync = "#map_a";
    mapWrapperB.appendChild(mapB);

    compareEl.append(mapWrapperA, mapWrapperB);
    compareWrapper.appendChild(compareEl);

    const lcWrapper = document.createElement("eox-a2ui-element");
    lcWrapper.setAttribute("slot", "sidebar");
    const lcB = /** @type {any} */ (document.createElement("eox-layercontrol"));
    lcB.for = "#map_b";
    lcWrapper.appendChild(lcB);

    workspace.append(compareWrapper, lcWrapper);
    wrapper.appendChild(workspace);
    el.appendChild(wrapper);
    document.body.appendChild(el);

    el.payload = {
      components: [
        {
          id: "root",
          component: "EOxMapWorkspace",
          children: ["cmp", "lc_b"],
        },
        {
          id: "cmp",
          component: "EOxMapCompare",
          children: ["map_a", "map_b"],
        },
        { id: "map_a", component: "EOxMap" },
        { id: "map_b", component: "EOxMap" },
        {
          id: "lc_b",
          component: "EOxLayercontrol",
          slot: "sidebar",
          for: "#map_b",
        },
      ],
    };

    await el.updateComplete;
    wrapper.updated(new Map());

    assert.equal(compareWrapper.getAttribute("slot"), "map");
    assert.equal(compareWrapper.style.width, "100%");
    assert.equal(compareWrapper.style.height, "100%");
    assert.equal(compareEl.style.width, "100%");
    assert.equal(compareEl.style.height, "100%");
    assert.equal(mapWrapperA.getAttribute("slot"), "first");
    assert.equal(mapWrapperB.getAttribute("slot"), "second");
    assert.equal(mapA.style.height, "100%");
    assert.equal(mapB.style.height, "100%");
    assert.equal(mapB.sync, mapA);
    assert.equal(lcB.for, mapB);

    el.remove();

    // Also verify slotted <eox-map-compare> configures slotted maps in-place without auto-stage duplication
    const slottedHost = /** @type {any} */ (
      document.createElement("eox-mcp-app")
    );
    slottedHost.autoConnect = false;
    const slottedCompare = /** @type {any} */ (
      document.createElement("eox-map-compare")
    );
    const slottedFirst = /** @type {any} */ (document.createElement("eox-map"));
    const slottedSecond = /** @type {any} */ (
      document.createElement("eox-map")
    );
    slottedCompare.append(slottedFirst, slottedSecond);
    slottedHost.appendChild(slottedCompare);
    document.body.appendChild(slottedHost);

    slottedHost.payload = {
      basemap: false,
      compare: {
        left: [{ type: "Tile", source: { type: "OSM" } }],
        right: [{ type: "Tile", source: { type: "OSM" } }],
        value: 60,
      },
    };
    await slottedHost.updateComplete;

    assert.equal(slottedHost.shadowRoot.querySelector("eox-map-compare"), null);
    assert.equal(slottedCompare.value, 60);
    assert.equal(slottedFirst.getAttribute("slot"), "first");
    assert.equal(slottedSecond.getAttribute("slot"), "second");
    assert.equal(slottedSecond.sync, slottedFirst);

    slottedHost.remove();
  });
});
