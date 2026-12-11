import { html } from "lit";
import { Vector } from "@openglobus/og";
import { getGlobeLayerFeatures } from "../../../src/plugins/globe/openglobus.js";

/**
 * Tests that a GeoParquet layer is rendered natively on the globe:
 * as an og Vector layer with entities, read in EPSG:4326,
 * with the same `${url}_${row}` feature ids as in 2D.
 */
export const testGlobeGeoParquetLayer = () => {
  cy.intercept("**/globe-countries.parquet", {
    fixture: "./map/test/fixtures/countries.parquet,null",
  });
  cy.mount(
    html`<eox-map
      .layers=${[
        {
          type: "Vector",
          properties: { id: "parquet" },
          source: { type: "GeoParquet", url: "/globe-countries.parquet" },
          style: { "fill-color": "blue", "stroke-color": "white" },
        },
      ]}
      .projection=${"globe"}
    ></eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").should(($el) => {
    const eoxMap = /** @type {any} */ ($el[0]);
    const layer = eoxMap.globe?.planet.getLayerByName("parquet");
    // Primitives only: printing og layers in assertion messages blocks the browser.
    expect(layer instanceof Vector, "native globe layer").to.equal(true);
    // One entity per (multi)polygon feature.
    expect(layer.getEntities().length).to.equal(5);

    const features = getGlobeLayerFeatures(eoxMap, "parquet");
    expect(features.length).to.equal(5);
    const canada = features.find((f) => f.get("name") === "Canada");
    expect(String(canada.getId())).to.equal("/globe-countries.parquet_3");
    // EPSG:4326 coordinates
    const [minX, minY, maxX, maxY] = canada.getGeometry().getExtent();
    expect(minX).to.be.within(-180, -50);
    expect(maxX).to.be.within(-180, -50);
    expect(minY).to.be.within(40, 90);
    expect(maxY).to.be.within(40, 90);
  });
};
