import { html } from "lit";

/**
 * Tests that a GeoParquet layer reads all rows of the file as features,
 * with stable ids, JSON-safe properties and coordinates in the view projection.
 */
const loadGeoParquetLayer = () => {
  cy.intercept("**/countries.parquet", {
    fixture: "./map/test/fixtures/countries.parquet,null",
  });
  cy.mount(
    html`<eox-map
      .layers=${[
        {
          type: "Vector",
          properties: { id: "GeoParquetLayer" },
          source: { type: "GeoParquet", url: "/countries.parquet" },
        },
      ]}
    ></eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").should(($el) => {
    const source = $el[0].getLayerById("GeoParquetLayer").getSource();
    const features = source.getFeatures();
    expect(features.length, "one feature per row").to.equal(5);

    const canada = features.find((f) => f.get("name") === "Canada");
    expect(canada, "Canada").to.exist;
    expect(String(canada.getId())).to.equal("/countries.parquet_3");
    expect(canada.getGeometry().getType()).to.equal("MultiPolygon");
    // 64-bit integer columns are numbers
    expect(typeof canada.get("gdp_md_est")).to.equal("number");
    // EPSG:3857 (the view projection), not lon/lat
    const [minX, , maxX] = canada.getGeometry().getExtent();
    expect(Math.abs(minX)).to.be.greaterThan(1e6);
    expect(Math.abs(maxX)).to.be.greaterThan(1e6);
  });
};

export default loadGeoParquetLayer;
