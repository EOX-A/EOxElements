import { html } from "lit";
import { transformExtent } from "ol/proj";

/**
 * The ids of the loaded features, sorted.
 *
 * @param {any} eoxMap
 * @returns {string[]}
 */
const loadedIds = (eoxMap) =>
  eoxMap
    .getLayerById("parquet")
    .getSource()
    .getFeatures()
    .map((feature) => String(feature.getId()))
    .sort();

/**
 * Tests that a GeoParquet file with a bbox covering column (GeoParquet 1.1)
 * is read only where the view is, and that moving the view adds the new
 * features without duplicating those already loaded.
 * The fixture rows are sorted by bbox xmin: 0 Fiji, 1 United States, 2 Canada,
 * 3 W. Sahara, 4 Tanzania; in row groups of 2.
 */
const loadGeoParquetInView = () => {
  cy.intercept("**/bbox.parquet", {
    fixture: "./map/test/fixtures/countries-bbox.parquet,null",
  });
  cy.mount(
    html`<eox-map
      .zoomExtent=${transformExtent([33, -8, 37, -4], "EPSG:4326", "EPSG:3857")}
      .layers=${[
        {
          type: "Vector",
          properties: { id: "parquet" },
          source: { type: "GeoParquet", url: "/bbox.parquet" },
        },
      ]}
    ></eox-map>`,
  ).as("eox-map");

  // A view inside Tanzania: only its row.
  cy.get("eox-map").should(($el) => {
    expect(loadedIds($el[0])).to.deep.equal(["/bbox.parquet_4"]);
  });

  // A view inside Canada: Canada and the United States (Alaska) are added.
  cy.get("eox-map").then(($el) => {
    /** @type {any} */ ($el[0]).zoomExtent = transformExtent(
      [-100, 50, -90, 60],
      "EPSG:4326",
      "EPSG:3857",
    );
  });
  cy.get("eox-map").should(($el) => {
    expect(loadedIds($el[0])).to.deep.equal([
      "/bbox.parquet_1",
      "/bbox.parquet_2",
      "/bbox.parquet_4",
    ]);
    const canada = /** @type {any} */ ($el[0])
      .getLayerById("parquet")
      .getSource()
      .getFeatureById("/bbox.parquet_2");
    expect(canada.get("name")).to.equal("Canada");
  });
};

export default loadGeoParquetInView;
