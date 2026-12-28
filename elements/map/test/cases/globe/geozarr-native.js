import { html } from "lit";
import { CanvasTiles } from "@openglobus/og";
import WebGLTileLayer from "ol/layer/WebGLTile.js";
import GeoZarr from "ol/source/GeoZarr.js";
import {
  createGlobusLayer,
  getGeoTIFFRenderOptions,
  setupLayerListeners,
} from "../../../src/plugins/globe/openglobus.js";
import {
  GlobeGeoZarrLayer,
  getGeoZarrSourceOptions,
} from "../../../src/plugins/globe/geozarr.js";
import {
  geoZarrLayerDefinition,
  interceptGeoZarrStore,
} from "../../utils/geozarr.js";

const { url } = geoZarrLayerDefinition().source;

/** The map only matters for select interactions, which these tests do not use. */
const eoxMapStub = /** @type {any} */ ({ globe: null, selectInteractions: {} });

/**
 * @param {any} options - OL GeoZarr source options.
 * @param {any} [style]
 */
const geoZarrLayer = (options, style) =>
  new WebGLTileLayer({
    properties: { id: "cube" },
    source: new GeoZarr({ url, ...options }),
    ...(style && { style }),
  });

/**
 * Verifies which GeoZarr sources render natively, with which options, and that
 * unresolved bands and bands of several groups stay on `CanvasTiles`.
 */
export const testGlobeGeoZarrOptions = () => {
  // Own store: requests still open after this test would block the shared one.
  const url = "https://zarr.example.com/cube.zarr";
  cy.intercept(`${url}/**`, { statusCode: 404 });
  const storeOptions = { headers: { "x-test": "1" } };

  cy.then(() => {
    expect(
      getGeoZarrSourceOptions(
        geoZarrLayer({
          url,
          bands: ["vv"],
          dimensions: { time: 2 },
          storeOptions,
        }),
      ),
    ).to.deep.equal({
      url,
      bands: ["vv"],
      dimensions: { time: 2 },
      storeOptions,
    });
    expect(
      getGeoZarrSourceOptions(geoZarrLayer({ url, variable: "vv" })),
    ).to.deep.equal({ url, variable: "vv", dimensions: {} });

    const create = (/** @type {any} */ options) =>
      createGlobusLayer(geoZarrLayer({ url, ...options }), [], eoxMapStub);
    expect(create({ bands: ["vv"] })).to.be.instanceOf(GlobeGeoZarrLayer);
    [[], [{ name: "vv", group: "a" }]].forEach((bands) => {
      const fallback = create({ bands });
      expect(fallback).to.be.instanceOf(CanvasTiles);
      expect(fallback).not.to.be.instanceOf(GlobeGeoZarrLayer);
    });

    // OL marks valid GeoZarr pixels with 1 in its alpha band, not 255.
    const color = [
      "case",
      ["==", ["band", 2], 1],
      ["interpolate", ["linear"], ["band", 1], 0, "black", 10, "white"],
      "transparent",
    ];
    const styled = geoZarrLayer({ url, bands: ["vv"] }, { color });
    styled.getSource().nodataBandIndex = 2;
    expect(getGeoTIFFRenderOptions(styled).single).to.include({ band: 1 });
  });
};

/**
 * Verifies that the native layer reads stored values without CF unpacking, as OL
 * does, and follows time changes made before and after the store is open.
 */
export const testGlobeGeoZarrDimensions = () => {
  interceptGeoZarrStore();
  cy.fixture("./map/test/fixtures/geozarr/descending/zarr.json").then(
    (metadata) => {
      const arrays = metadata.consolidated_metadata.metadata;
      arrays["r720m/vv"].attributes.scale_factor = 0.5;
      cy.intercept(`${url}/zarr.json`, { body: metadata });
    },
  );

  cy.then(async () => {
    const olLayer = geoZarrLayer({ bands: ["vv"] });
    const layer = /** @type {any} */ (
      createGlobusLayer(olLayer, [], eoxMapStub)
    );
    const globeStub = /** @type {any} */ ({
      planet: { layers: [layer], getLayerByName: () => layer },
    });
    const dispose = setupLayerListeners(
      /** @type {any} */ (olLayer),
      globeStub,
      [],
      eoxMapStub,
    );
    try {
      const source = olLayer.getSource();
      source.updateDimensions({ time: 1 });
      layer.setDimensions({ time: 1 });
      await layer.whenReady();
      await source.ready();
      expect(layer.getDimensionValues()).to.deep.equal({ time: 1 });
      expect([
        ...layer.reader._decode(new Float32Array([4]), 1, 1, 0),
      ]).to.deep.equal([4]);

      source.updateDimensions({ time: 3 });
      expect(layer.getDimensionValues()).to.deep.equal({ time: 3 });

      // Unrelated changes do not reload the tiles.
      const { dataVersion } = layer.reader;
      olLayer.changed();
      expect(layer.reader.dataVersion).to.equal(dataVersion);
    } finally {
      dispose();
    }
  });
};

/**
 * Verifies on a real globe that a layer without bands turns native once its band
 * is resolved, and that a band switch rebuilds it in place in the layer order.
 */
export const testGlobeGeoZarrBandSwap = () => {
  interceptGeoZarrStore();
  const layers = [
    geoZarrLayerDefinition({}, []),
    {
      type: "Vector",
      properties: { id: "top" },
      source: { type: "Vector" },
    },
  ];
  cy.mount(html`<eox-map .layers=${layers} .projection=${"globe"}></eox-map>`);

  /** @param {string} band */
  const expectNative = (band) =>
    cy.get("eox-map").should(([el]) => {
      const { planet } = /** @type {any} */ (el).globe;
      const layer = planet.getLayerByName("cube");
      expect(layer).to.be.instanceOf(GlobeGeoZarrLayer);
      expect(layer.reader.options.bands).to.deep.equal([band]);
      expect(layer.getZIndex()).to.be.lessThan(
        planet.getLayerByName("top").getZIndex(),
      );
      expect(
        planet.layers.filter((/** @type {any} */ l) => l.name === "cube"),
      ).to.have.lengthOf(1);
    });

  cy.get("eox-map").then(([el]) =>
    /** @type {any} */ (el).getLayerById("cube").get("_geozarrReady"),
  );
  // The first variable of the store.
  expectNative("vh");
  cy.get("eox-map").then(([el]) => {
    /** @type {any} */ (el)
      .getLayerById("cube")
      .setSource(new GeoZarr({ url, bands: ["vv"] }));
  });
  expectNative("vv");
};
