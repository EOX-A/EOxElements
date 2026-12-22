import { html } from "lit";
import { LonLat, Vec3, Vector } from "@openglobus/og";
import { getGlobeLayerFeatures } from "../../../src/plugins/globe/openglobus.js";

/**
 * Tests that a FlatGeoBuf layer is rendered natively on the globe:
 * as an og Vector layer with one entity per visible feature, read in EPSG:4326,
 * with the same `${url}_${id}` feature ids as in 2D.
 */
export const testGlobeFlatGeoBufLayer = () => {
  cy.intercept("**/globe-ecoregions.fgb", {
    fixture: "./map/test/fixtures/ecoregions.fgb,null",
  });
  cy.mount(
    html`<eox-map
      .layers=${[
        {
          type: "Vector",
          properties: { id: "fgb" },
          source: {
            type: "FlatGeoBuf",
            url: "/globe-ecoregions.fgb",
          },
          style: { "fill-color": "blue", "stroke-color": "white" },
        },
      ]}
      .projection=${"globe"}
    ></eox-map>`,
  ).as("eox-map");

  cy.get("eox-map", { timeout: 20000 }).should(($el) => {
    const eoxMap = /** @type {any} */ ($el[0]);
    const layer = eoxMap.globe?.planet.getLayerByName("fgb");
    // Primitives only: printing og layers in assertion messages blocks the browser.
    expect(layer instanceof Vector, "native globe layer").to.equal(true);
    // Visible front-hemisphere polygons at [0, 0] (5, or 10 if wide viewport hits ±90° horizon).
    expect(layer.getEntities().length).to.be.within(5, 10);

    const features = getGlobeLayerFeatures(eoxMap, "fgb");
    expect(features.length).to.equal(layer.getEntities().length);
    features.forEach((feature) =>
      expect(String(feature.getId())).to.match(/globe-ecoregions\.fgb_\d+$/),
    );
    // EPSG:4326 coordinates, within the fixture extent.
    const [minX, minY, maxX, maxY] = features[0].getGeometry().getExtent();
    expect(minX).to.be.within(-180, 180);
    expect(maxX).to.be.within(-180, 180);
    expect(minY).to.be.within(-90, 90);
    expect(maxY).to.be.within(-90, 90);
  });
};

/**
 * Tests that FlatGeoBuf on the 3D globe reads only the visible bbox patches
 * via HTTP 206 Range requests, respects `minZoom`, skips redundant requests
 * when zooming inside an already-loaded patch, and reuses the cached R-tree
 * index when panning to a new region.
 */
export const testGlobeFlatGeoBufPatches = () => {
  cy.fixture("./map/test/fixtures/ecoregions.fgb", null).then((rawBuffer) => {
    const fileBytes = new Uint8Array(rawBuffer);
    const totalSize = fileBytes.byteLength;
    /** @type {Array<{ start: number, end: number, length: number }>} */
    const rangeRequests = [];

    cy.intercept("**/patch-ecoregions.fgb", (req) => {
      const rangeHeader = String(req.headers.range || "");
      const match = rangeHeader.match(/bytes=(\d+)-(\d+)/);
      if (!match) {
        req.reply({
          statusCode: 200,
          body: fileBytes.buffer,
        });
        return;
      }
      const start = Number(match[1]);
      const end = Math.min(Number(match[2]), totalSize - 1);
      const slice = fileBytes.slice(start, end + 1);
      const outBuffer = slice.buffer.slice(
        slice.byteOffset,
        slice.byteOffset + slice.byteLength,
      );
      rangeRequests.push({ start, end, length: outBuffer.byteLength });
      req.reply({
        statusCode: 206,
        headers: {
          "Accept-Ranges": "bytes",
          "Content-Range": `bytes ${start}-${end}/${totalSize}`,
          "Content-Length": String(outBuffer.byteLength),
        },
        body: outBuffer,
      });
    });

    cy.mount(
      html`<eox-map
        .layers=${[
          {
            type: "Vector",
            properties: { id: "fgb", minZoom: 4 },
            source: {
              type: "FlatGeoBuf",
              url: "/patch-ecoregions.fgb",
            },
            style: { "fill-color": "blue", "stroke-color": "white" },
          },
        ]}
        .projection=${"globe"}
      ></eox-map>`,
    ).as("eox-map");

    // 1. Below minZoom: 0 range requests and 0 entities.
    cy.get("eox-map").should(($el) => {
      const eoxMap = /** @type {any} */ ($el[0]);
      const layer = eoxMap.globe?.planet.getLayerByName("fgb");
      expect(layer instanceof Vector).to.equal(true);
      expect(layer.getEntities().length).to.equal(0);
      expect(rangeRequests.length).to.equal(0);
    });

    // 2. Zoom into the Aegean ([25, 38], zoom 7): only feature #6 is in view.
    cy.get("eox-map").then(($el) => {
      const eoxMap = /** @type {any} */ ($el[0]);
      const view = eoxMap.map.getView();
      view.setCenter([2782987, 4579425]); // [25, 38] in EPSG:3857
      view.setZoom(7);
    });

    let countAfterAegean = 0;
    cy.get("eox-map", { timeout: 20000 }).should(($el) => {
      const eoxMap = /** @type {any} */ ($el[0]);
      const ids = getGlobeLayerFeatures(eoxMap, "fgb").map((f) =>
        String(f.getId()),
      );
      expect(ids).to.deep.equal(["/patch-ecoregions.fgb_6"]);
      const bytesFetched = rangeRequests.reduce((s, r) => s + r.length, 0);
      expect(bytesFetched).to.be.greaterThan(0);
      expect(bytesFetched).to.be.lessThan(totalSize);
      countAfterAegean = rangeRequests.length;
    });

    // 3. Zoom closer inside the Aegean (zoom 9): extent is already covered -> 0 new requests.
    cy.get("eox-map").then(
      ($el) =>
        new Cypress.Promise((resolve) => {
          const eoxMap = /** @type {any} */ ($el[0]);
          const { camera } = eoxMap.globe.planet;
          const onSettled = () => {
            camera.events.off("moveend", onSettled);
            queueMicrotask(() => resolve());
          };
          camera.events.on("moveend", onSettled);
          eoxMap.map.getView().setZoom(9);
        }),
    );
    cy.get("eox-map").should(($el) => {
      const eoxMap = /** @type {any} */ ($el[0]);
      expect(eoxMap.globe.planet.camera.getHeight()).to.be.lessThan(3e5);
      expect(rangeRequests.length).to.equal(countAfterAegean);
    });

    // 4. Pan camera to Alaska ([-158, 60], 800 km): appends Alaska features without re-fetching header.
    cy.get("eox-map").then(($el) => {
      const eoxMap = /** @type {any} */ ($el[0]);
      eoxMap.globe.planet.camera.setLonLat(
        new LonLat(-158, 60, 8e5),
        new LonLat(-158, 60, 0),
        Vec3.NORTH,
      );
    });

    cy.get("eox-map", { timeout: 20000 }).should(($el) => {
      const eoxMap = /** @type {any} */ ($el[0]);
      const ids = getGlobeLayerFeatures(eoxMap, "fgb")
        .map((f) => String(f.getId()))
        .sort();
      expect(ids).to.deep.equal([
        "/patch-ecoregions.fgb_6",
        "/patch-ecoregions.fgb_7",
        "/patch-ecoregions.fgb_8",
        "/patch-ecoregions.fgb_9",
      ]);
      // Header (start === 0) was fetched only once across both regions.
      const headerFetches = rangeRequests.filter((r) => r.start === 0);
      expect(headerFetches.length).to.equal(1);
    });
  });
};
