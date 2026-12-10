import { html } from "lit";
import TileLayer from "ol/layer/Tile.js";
import TileWMS from "ol/source/TileWMS.js";
import { LonLat, Vec3 } from "@openglobus/og";
import { createMapPool } from "../../../src/plugins/globe/methods.js";
import { registerGlobeLayerSynchronization } from "../../../src/plugins/globe/index.js";
import { disableGlobe } from "../../../src/plugins/globe/openglobus.js";
import { disposeGlobeSynchronization } from "../../../src/plugins/globe/lifecycle.js";

/**
 * @typedef {import("../../../src/main.js").EOxMap} EOxMap
 * @typedef {import("@openglobus/og").Globe} Globe
 * @typedef {ReturnType<typeof import("../../../src/plugins/globe/openglobus.js").createGlobusLayer>} GlobeLayer
 */

/** @param {(map: EOxMap) => void} test - The assertions to run on a mounted map. */
function withMap(test) {
  cy.mount(html`<eox-map .layers=${[]} .controls=${{}}></eox-map>`);
  cy.get("eox-map").then(([element]) => test(/** @type {EOxMap} */ (element)));
}

/** Creates a globe boundary stub without a WebGL renderer or network traffic. */
function createGlobeStub() {
  /** @type {GlobeLayer[]} */
  const layers = [];
  const planet = {
    layers,
    getLayerByName: (/** @type {string} */ id) =>
      layers.find((layer) => layer.name === id),
    addLayer: (/** @type {GlobeLayer} */ layer) => layers.push(layer),
    removeLayer: (/** @type {GlobeLayer} */ layer) =>
      layers.splice(layers.indexOf(layer), 1),
    getLonLatFromPixelTerrain: () => new LonLat(0, 0),
    getCartesianFromPixelTerrain: () => null,
    getCartesianFromPixelEllipsoid: () => null,
    camera: { eye: new Vec3(1, 0, 0), getHeight: () => 1e6 },
    flyCartesian: cy.stub(),
  };
  const globe = /** @type {Globe} */ (
    /** @type {unknown} */ ({
      planet,
      renderer: { handler: { getCenter: () => ({ x: 0, y: 0 }) } },
    })
  );
  return { globe, planet };
}

/** @param {EOxMap} map - The host for an internal offscreen map. */
function createPool(map) {
  const target = document.createElement("div");
  map.shadowRoot.appendChild(target);
  return createMapPool(1, map, target);
}

/** @param {EOxMap} map - The root map. */
function activate(map) {
  const { globe, planet } = createGlobeStub();
  const pool = createPool(map);
  map.globe = globe;
  map.globeEnabled = true;
  registerGlobeLayerSynchronization(map, globe, pool);
  return { globe, planet, pool };
}

/** Creates a network-intercepted WMS definition with a real select interaction. */
function wmsDefinition() {
  return /** @type {import("../../../src/layers.js").EoxLayer} */ ({
    type: "Tile",
    properties: { id: "dynamic" },
    source: {
      type: "TileWMS",
      url: `${window.location.origin}/test-wms`,
      params: { LAYERS: "test" },
    },
    interactions: [
      { type: "select", options: { id: "dynamic-select", condition: "click" } },
    ],
  });
}

/**
 * @param {(map: EOxMap, planet: ReturnType<typeof createGlobeStub>["planet"]) => void} test
 * @param {{ minZoom?: number, maxZoom?: number, preload?: number }} [zoomRange] - OL tile layer loading options.
 */
function withXyzGlobe(test, zoomRange) {
  cy.intercept("**/test-xyz/**", {
    fixture: "map/test/fixtures/tiles/osm/0/0/0.png",
  });
  withMap((map) => {
    const { planet } = activate(map);
    map.layers = [{ ...xyzDefinition("zoom"), ...zoomRange }];
    test(map, planet);
  });
}

/** An OL zoom range gates globe tile requests per tile and skips the low-zoom loads. */
export function testGlobeLayerZoomRange() {
  withXyzGlobe(
    (_, planet) => {
      const layer = planet.getLayerByName("mosaic");
      expect(layer).to.include({
        minZoom: 8,
        minNativeZoom: 8,
        maxZoom: 12,
        maxNativeZoom: 12,
        waitForParentMaterial: false,
      });
      expect(layer._preLoadZoomLevels).to.deep.equal([]);
    },
    { minZoom: 8, maxZoom: 12 },
  );
}

/** Fractional OL zooms map to the tile zoom OL requests (nearest by resolution). */
export function testFractionalGlobeLayerZoomRange() {
  withXyzGlobe(
    (map, planet) => {
      const layer = planet.getLayerByName("mosaic");
      expect(layer.minNativeZoom).to.equal(8);
      map.map.getAllLayers()[0].setMinZoom(8.5);
      expect(layer.minNativeZoom).to.equal(9);
    },
    { minZoom: 8.3 },
  );
}

/** Layers without an OL zoom range keep the default zooms but load like OL. */
export function testGlobeLayerWithoutZoomRange() {
  withXyzGlobe((_, planet) => {
    const layer = planet.getLayerByName("mosaic");
    expect(layer).to.include({
      minZoom: 0,
      minNativeZoom: 0,
      maxZoom: 50,
      waitForParentMaterial: false,
    });
    expect(layer._preLoadZoomLevels).to.deep.equal([]);
  });
}

/** OL preload maps to the ancestor walk, which cannot respect an OL minZoom. */
export function testGlobeLayerPreload() {
  withXyzGlobe(
    (map, planet) => {
      const layer = planet.getLayerByName("mosaic");
      expect(layer.waitForParentMaterial).to.be.true;
      const olLayer = map.map.getAllLayers()[0];
      olLayer.setMinZoom(8);
      expect(layer.waitForParentMaterial).to.be.false;
      // OL preload reaches z0 for a minZoom of 0.
      olLayer.setMinZoom(0);
      expect(layer.waitForParentMaterial).to.be.true;
    },
    { preload: Infinity },
  );
}

/** Zoom range edits on a live OL layer reach the same globe layer. */
export function testLiveGlobeLayerZoomRange() {
  withXyzGlobe(
    (map, planet) => {
      const layer = planet.getLayerByName("mosaic");
      const olLayer = map.map.getAllLayers()[0];
      const redraw = cy.spy(layer, "redraw");
      olLayer.setMinZoom(10);
      olLayer.setMaxZoom(14);
      // The `layers` setter workaround must not clear loaded tiles.
      olLayer.setMinZoom(10 - 1e-12);
      expect(planet.getLayerByName("mosaic")).to.equal(layer);
      expect(layer).to.include({ minZoom: 10, minNativeZoom: 10, maxZoom: 14 });
      expect(redraw).to.have.been.calledOnce;
      olLayer.setMinZoom(-Infinity);
      olLayer.setMaxZoom(Infinity);
      expect(layer).to.include({ minZoom: 0, minNativeZoom: 0, maxZoom: 50 });
      expect(redraw).to.have.been.calledTwice;
    },
    { minZoom: 8, maxZoom: 12 },
  );
}

/** Internal map events remain local, while root map events still bubble and compose. */
export function testPoolEventIsolation() {
  withMap((map) => {
    const parent = map.parentElement;
    const publicEvent = cy.spy();
    const activity = cy.spy();
    parent.addEventListener("layerschanged", publicEvent);
    parent.addEventListener("eox:activity", activity);
    const pool = createPool(map);
    const tileMap = pool[0].tileMap;
    const local = cy.spy();
    const leaked = cy.spy();
    const types = [
      "layerschanged",
      "mapmounted",
      "loadend",
      "resize",
      "select",
      "clusterSelect",
      "drawend",
      "addfeatures",
      "eox:activity",
    ];
    types.forEach((type) => {
      tileMap.addEventListener(type, local);
      map.addEventListener(type, leaked);
      tileMap.dispatchEvent(
        new CustomEvent(type, { bubbles: true, composed: true }),
      );
    });
    expect(local.callCount).to.equal(types.length);
    expect(leaked).not.to.have.been.called;
    expect(publicEvent).not.to.have.been.called;
    expect(activity).not.to.have.been.called;
    map.layers = [];
    expect(publicEvent).to.have.been.calledOnce;
    expect(publicEvent.firstCall.args[0].bubbles).to.equal(true);
    expect(publicEvent.firstCall.args[0].composed).to.equal(true);
    expect(activity).not.to.have.been.called;
    parent.removeEventListener("layerschanged", publicEvent);
    parent.removeEventListener("eox:activity", activity);
  });
}

/** A root update reconciles once, but retargeted child events cannot trigger synchronization. */
export function testSynchronizationOrigin() {
  withMap((map) => {
    const { pool } = activate(map);
    const dispatch = cy
      .spy(pool[0].tileMap, "dispatchEvent")
      .withArgs(Cypress.sinon.match.has("type", "layerschanged"));
    map.layers = [];
    expect(dispatch).to.have.been.calledOnce;

    const nested = document.createElement("div");
    map.shadowRoot.appendChild(nested);
    const retargeted = cy.spy();
    map.addEventListener("layerschanged", retargeted);
    nested.dispatchEvent(
      new CustomEvent("layerschanged", { bubbles: true, composed: true }),
    );
    expect(retargeted.firstCall.args[0].target).to.equal(map);
    expect(dispatch).to.have.been.calledOnce;
  });
}

/** Projection exit disposes synchronization before a new globe instance takes ownership. */
export function testGlobeToggleOwnership() {
  withMap((map) => {
    const first = activate(map);
    const oldDispatch = cy
      .spy(first.pool[0].tileMap, "dispatchEvent")
      .withArgs(Cypress.sinon.match.has("type", "layerschanged"));
    disableGlobe(map);
    expect(first.planet.flyCartesian).to.have.been.calledOnce;
    map.layers = [];
    expect(oldDispatch).not.to.have.been.called;

    const second = activate(map);
    const newDispatch = cy
      .spy(second.pool[0].tileMap, "dispatchEvent")
      .withArgs(Cypress.sinon.match.has("type", "layerschanged"));
    map.layers = [];
    expect(newDispatch).to.have.been.calledOnce;
    expect(oldDispatch).not.to.have.been.called;
    disposeGlobeSynchronization(first.globe);
  });
}

/** Detachment pauses all synchronization and reconnection restores exactly one owner. */
export function testGlobeReconnectOwnership() {
  withMap((map) => {
    const { pool } = activate(map);
    const parent = map.parentElement;
    const dispatch = cy
      .spy(pool[0].tileMap, "dispatchEvent")
      .withArgs(Cypress.sinon.match.has("type", "layerschanged"));
    map.remove();
    map.layers = [];
    expect(dispatch).not.to.have.been.called;
    parent.appendChild(map);
    expect(dispatch).to.have.been.calledOnce;
    dispatch.resetHistory();
    map.layers = [];
    expect(dispatch).to.have.been.calledOnce;
  });
}

/** Late globe initialization on a detached host must wait for reconnection. */
export function testDetachedGlobeRegistration() {
  withMap((map) => {
    const parent = map.parentElement;
    map.remove();
    const { pool } = activate(map);
    const dispatch = cy
      .spy(pool[0].tileMap, "dispatchEvent")
      .withArgs(Cypress.sinon.match.has("type", "layerschanged"));
    map.layers = [];
    expect(dispatch).not.to.have.been.called;
    parent.appendChild(map);
    expect(dispatch).to.have.been.calledOnce;
    dispatch.resetHistory();
    map.layers = [];
    expect(dispatch).to.have.been.calledOnce;
  });
}

/** Dynamic WMS selection retains its functional event and exactly one user-activity envelope. */
export function testDynamicGlobeSelection() {
  // One route: tiles get an image, GetFeatureInfo the picked feature.
  cy.intercept("**/test-wms*", (request) =>
    request.url.includes("GetFeatureInfo")
      ? request.reply({
          type: "FeatureCollection",
          features: [{ type: "Feature", properties: { name: "picked" } }],
        })
      : request.reply({ fixture: "map/test/fixtures/tiles/osm/0/0/0.png" }),
  );
  withMap((map) => {
    const { planet } = activate(map);
    const selected = cy.spy();
    const activity = cy.spy();
    map.addEventListener("select", selected);
    map.addEventListener("eox:activity", activity);
    map.layers = [wmsDefinition()];
    expect(activity).not.to.have.been.called;
    const layer = planet.getLayerByName("dynamic");
    // WMS layers have no entities; their features come from GetFeatureInfo.
    const event = { pos: { x: 0, y: 0 }, pickingObject: null };
    layer.events.dispatch(layer.events.lclick, event);
    cy.wrap(selected).should("have.been.calledOnce");
    cy.then(() => {
      expect(selected.firstCall.args[0].detail.feature.get("name")).to.equal(
        "picked",
      );
      expect(activity).to.have.been.calledOnce;
      expect(activity.firstCall.args[0].detail).to.include({
        element: "eox-map",
        action: "select",
        originalEvent: event,
      });
    });
  });
}

/** Replacing an OL instance with the same ID disposes the old instance's subscriptions. */
export function testSameIdGlobeReplacement() {
  cy.intercept("**/test-wms*", {
    fixture: "map/test/fixtures/tiles/osm/0/0/0.png",
  });
  withMap((map) => {
    map.layers = [wmsDefinition()];
    const { planet } = activate(map);
    const old = map.map.getAllLayers()[0];
    const previousGlobeLayer = planet.getLayerByName("dynamic");
    const replacement = new TileLayer({
      properties: { id: "dynamic", _jsonDefinition: wmsDefinition() },
      source: new TileWMS({
        url: `${window.location.origin}/test-wms`,
        params: { LAYERS: "test" },
      }),
    });
    map.map.removeLayer(old);
    map.map.addLayer(replacement);
    map.dispatchEvent(
      new CustomEvent("layerschanged", { bubbles: true, composed: true }),
    );
    const current = planet.getLayerByName("dynamic");
    expect(current).not.to.equal(previousGlobeLayer);
    const visibility = cy.spy(current, "setVisibility");
    old.setVisible(false);
    old.setOpacity(0.2);
    expect(visibility).not.to.have.been.called;
    expect(current.getVisibility()).to.equal(true);
    expect(current.opacity).to.equal(1);
    replacement.setVisible(false);
    replacement.setOpacity(0.4);
    expect(visibility).to.have.been.calledOnceWith(false);
    expect(current.opacity).to.equal(0.4);
  });
}

/**
 * Creates a network-intercepted XYZ definition with a fixed ID, like the eodash
 * mosaic layer whose URL changes with the selected time range.
 *
 * @param {string} path - Path segment that differs between source versions.
 * @param {string} [id] - Layer ID.
 */
function xyzDefinition(path, id = "mosaic") {
  return /** @type {import("../../../src/layers.js").EoxLayer} */ ({
    type: "Tile",
    properties: { id },
    source: {
      type: "XYZ",
      url: `${window.location.origin}/test-xyz/${path}/{z}/{x}/{y}.png`,
    },
  });
}

/** A new source under the same ID, set through `layers`, reaches the globe. */
export function testSameIdSourceChange() {
  cy.intercept("**/test-xyz/**", {
    fixture: "map/test/fixtures/tiles/osm/0/0/0.png",
  });
  withMap((map) => {
    map.layers = [xyzDefinition("a")];
    const { planet } = activate(map);
    map.layers = [xyzDefinition("b")];
    expect(
      map.getLayerById("mosaic").getSource().getUrls()[0],
      "OL source",
    ).to.contain("/test-xyz/b/");
    expect(planet.getLayerByName("mosaic").url, "globe layer").to.contain(
      "/test-xyz/b/",
    );
  });
}

/** A layer added through `addOrUpdateLayer` reaches the globe. */
export function testAddOrUpdateLayerAdd() {
  cy.intercept("**/test-xyz/**", {
    fixture: "map/test/fixtures/tiles/osm/0/0/0.png",
  });
  withMap((map) => {
    const { planet } = activate(map);
    map.addOrUpdateLayer(xyzDefinition("a"));
    expect(map.getLayerById("mosaic"), "OL layer").to.exist;
    // the globe synchronizes in a microtask
    cy.wrap(planet).should((p) => {
      expect(p.getLayerByName("mosaic"), "globe layer").to.exist;
    });
  });
}

/** A new source set through `addOrUpdateLayer` reaches the globe. */
export function testAddOrUpdateLayerUpdate() {
  cy.intercept("**/test-xyz/**", {
    fixture: "map/test/fixtures/tiles/osm/0/0/0.png",
  });
  withMap((map) => {
    map.layers = [xyzDefinition("a")];
    const { planet } = activate(map);
    map.addOrUpdateLayer(xyzDefinition("b"));
    expect(
      map.getLayerById("mosaic").getSource().getUrls()[0],
      "OL source",
    ).to.contain("/test-xyz/b/");
    // the globe synchronizes in a microtask
    cy.wrap(planet).should((p) => {
      expect(p.getLayerByName("mosaic").url, "globe layer").to.contain(
        "/test-xyz/b/",
      );
    });
  });
}

/** A child added to an existing group through `addOrUpdateLayer` reaches the globe. */
export function testAddOrUpdateLayerGroupChild() {
  cy.intercept("**/test-xyz/**", {
    fixture: "map/test/fixtures/tiles/osm/0/0/0.png",
  });
  /** @param {Array<import("../../../src/layers.js").EoxLayer>} layers */
  const group = (layers) =>
    /** @type {import("../../../src/layers.js").EoxLayer} */ ({
      type: "Group",
      properties: { id: "group" },
      layers,
    });
  withMap((map) => {
    map.layers = [group([xyzDefinition("a", "first")])];
    const { planet } = activate(map);
    map.addOrUpdateLayer(
      group([xyzDefinition("a", "first"), xyzDefinition("b", "second")]),
    );
    expect(map.getLayerById("second"), "OL layer").to.exist;
    // the globe synchronizes in a microtask
    cy.wrap(planet).should((p) => {
      expect(p.getLayerByName("second"), "globe layer").to.exist;
    });
  });
}

/** An XYZ URL edited in place on the same source (as eox-layercontrol does) updates the globe layer in place without rebuilding the map pool. */
export function testInPlaceXyzUrlChange() {
  cy.intercept("**/test-xyz/**", {
    fixture: "map/test/fixtures/tiles/osm/0/0/0.png",
  });
  withMap((map) => {
    map.layers = [xyzDefinition("a")];
    const { planet, pool } = activate(map);
    const initialGlobeLayer = planet.getLayerByName("mosaic");
    const poolDispatch = cy
      .spy(pool[0].tileMap, "dispatchEvent")
      .withArgs(Cypress.sinon.match.has("type", "layerschanged"));
    const source = /** @type {any} */ (map.getLayerById("mosaic").getSource());
    const updatedUrl = `${source.getUrls()[0]}?rescale=2`;
    // mirrors eox-layercontrol: keep the source, store the URL, bump the key
    source._updatedUrl = updatedUrl;
    source.setKey("edited");
    cy.wrap(planet).should((p) => {
      expect(p.getLayerByName("mosaic"), "same globe layer").to.equal(
        initialGlobeLayer,
      );
      expect(p.getLayerByName("mosaic").url, "globe layer").to.equal(
        updatedUrl,
      );
      expect(poolDispatch, "map pool not rebuilt").not.to.have.been.called;
    });
  });
}

/** WMS params updated in place on the same source update the globe layer in place without rebuilding the map pool. */
export function testInPlaceWmsParamsChange() {
  cy.intercept("**/test-wms*", {
    fixture: "map/test/fixtures/tiles/osm/0/0/0.png",
  });
  withMap((map) => {
    map.layers = [wmsDefinition()];
    const { planet, pool } = activate(map);
    const initialGlobeLayer = planet.getLayerByName("dynamic");
    const poolDispatch = cy
      .spy(pool[0].tileMap, "dispatchEvent")
      .withArgs(Cypress.sinon.match.has("type", "layerschanged"));
    const source = /** @type {any} */ (map.getLayerById("dynamic").getSource());
    source.updateParams({ TIME: "2020-01-01" });
    cy.wrap(planet).should((p) => {
      expect(p.getLayerByName("dynamic"), "same globe layer").to.equal(
        initialGlobeLayer,
      );
      // og WMS keeps all non-layer params only in its private request string
      expect(p.getLayerByName("dynamic")._extra, "globe layer").to.contain(
        "TIME=2020-01-01",
      );
      expect(poolDispatch, "map pool not rebuilt").not.to.have.been.called;
    });
  });
}

/** Offscreen UrlTile (WMTS) tileUrlFunction edited in place reaches the map pool without rebuilding it. */
export function testInPlaceUrlTileChange() {
  cy.intercept("**/test-wmts*", {
    fixture: "map/test/fixtures/tiles/osm/0/0/0.png",
  });
  const wmtsDef = /** @type {import("../../../src/layers.js").EoxLayer} */ ({
    type: "Tile",
    properties: { id: "wmts" },
    source: {
      type: "WMTS",
      url: `${window.location.origin}/test-wmts`,
      layer: "test",
      matrixSet: "EPSG:3857",
      style: "default",
      tileGrid: /** @type {any} */ ({}),
    },
  });
  withMap((map) => {
    map.layers = [wmtsDef];
    const { planet, pool } = activate(map);
    const initialGlobeLayer = planet.getLayerByName("wmts");
    const poolDispatch = cy
      .spy(pool[0].tileMap, "dispatchEvent")
      .withArgs(Cypress.sinon.match.has("type", "layerschanged"));
    const source = /** @type {any} */ (map.getLayerById("wmts").getSource());
    const originalUrlFn = source.getTileUrlFunction();
    source.setTileUrlFunction(
      (/** @type {any[]} */ ...args) =>
        `${originalUrlFn(...args)}&DIM_ELEVATION=500`,
    );
    source.setKey("edited-wmts");
    cy.wrap(pool).should(([poolItem]) => {
      const poolSource = /** @type {any} */ (
        poolItem.tileMap.getLayerById("wmts").getSource()
      );
      const renderedUrl = poolSource.getTileUrlFunction()(
        [0, 0, 0],
        1,
        poolSource.getProjection(),
      );
      expect(renderedUrl, "pool WMTS tile URL").to.contain("DIM_ELEVATION=500");
      expect(planet.getLayerByName("wmts"), "same globe layer").to.equal(
        initialGlobeLayer,
      );
      expect(poolDispatch, "map pool not rebuilt").not.to.have.been.called;
    });
  });
}
