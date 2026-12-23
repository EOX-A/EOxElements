import { html } from "lit";

/**
 * Tests that a FlatGeoBuf source streams the whole file in batches,
 * with the same features and ids as reading it at once.
 */
const streamFlatGeoBufFeatures = () => {
  cy.intercept("**/stream-ecoregions.fgb", {
    fixture: "./map/test/fixtures/ecoregions.fgb,null",
  });
  cy.mount(
    html`<eox-map
      .layers=${[
        {
          type: "Vector",
          properties: { id: "fgb" },
          source: { type: "FlatGeoBuf", url: "/stream-ecoregions.fgb" },
        },
      ]}
    ></eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").then(async ($el) => {
    const source = /** @type {any} */ ($el[0]).getLayerById("fgb").getSource();

    const batchSizes = [];
    const streamedIds = [];
    for await (const batch of source.streamFeatures("EPSG:4326", 3)) {
      batchSizes.push(batch.length);
      streamedIds.push(...batch.map((feature) => feature.getId()));
    }
    // The fixture holds 10 features.
    expect(batchSizes).to.deep.equal([3, 3, 3, 1]);

    const allIds = (await source.readAllFeatures("EPSG:4326")).map((feature) =>
      feature.getId(),
    );
    expect(streamedIds).to.deep.equal(allIds);
    streamedIds.forEach((id) =>
      expect(String(id)).to.match(/stream-ecoregions\.fgb_\d+$/),
    );
  });
};

export default streamFlatGeoBufFeatures;
