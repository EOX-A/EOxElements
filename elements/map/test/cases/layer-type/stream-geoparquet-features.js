import { html } from "lit";

/**
 * Tests that a GeoParquet source reads its file with range requests and
 * streams one batch of features per row group, with the same ids as
 * reading it at once.
 */
const streamGeoParquetFeatures = () => {
  /** @type {string[]} */
  const ranges = [];
  cy.fixture("./map/test/fixtures/countries-row-groups.parquet", null).then(
    (fixture) => {
      const bytes = new Uint8Array(fixture);
      // A server with range support: HEAD for the size, 206 for each range.
      // Stubbed fetch, as intercepted replies can't hold binary slices.
      cy.window().then((win) => {
        const fetch = win.fetch.bind(win);
        cy.stub(win, "fetch").callsFake((input, init) => {
          if (!String(input).endsWith("/row-groups.parquet")) {
            return fetch(input, init);
          }
          if (init?.method === "HEAD") {
            return Promise.resolve(
              new Response(null, {
                headers: { "Content-Length": String(bytes.length) },
              }),
            );
          }
          const range = new Headers(init?.headers).get("Range") ?? "";
          ranges.push(range);
          const [, start, end] = range.match(/bytes=(\d+)-(\d*)/) ?? [];
          const from = Number(start ?? 0);
          const to = end ? Number(end) + 1 : bytes.length;
          return Promise.resolve(
            new Response(bytes.slice(from, to), {
              status: 206,
              headers: {
                "Content-Range": `bytes ${from}-${to - 1}/${bytes.length}`,
              },
            }),
          );
        });
      });
    },
  );
  cy.mount(
    html`<eox-map
      .layers=${[
        {
          type: "Vector",
          properties: { id: "parquet" },
          source: { type: "GeoParquet", url: "/row-groups.parquet" },
        },
      ]}
    ></eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").should(($el) => {
    const source = /** @type {any} */ ($el[0])
      .getLayerById("parquet")
      .getSource();
    // The 2D loader adds the features of all row groups.
    expect(source.getFeatures().length).to.equal(5);
  });

  cy.get("eox-map").then(async ($el) => {
    const source = /** @type {any} */ ($el[0])
      .getLayerById("parquet")
      .getSource();

    const batchSizes = [];
    const streamedIds = [];
    for await (const batch of source.streamFeatures("EPSG:4326")) {
      batchSizes.push(batch.length);
      streamedIds.push(...batch.map((feature) => feature.getId()));
    }
    // The fixture holds 5 rows in row groups of 2, 2 and 1.
    expect(batchSizes).to.deep.equal([2, 2, 1]);
    expect(streamedIds).to.deep.equal(
      [0, 1, 2, 3, 4].map((i) => `/row-groups.parquet_${i}`),
    );

    const allIds = (await source.readAllFeatures("EPSG:4326")).map((feature) =>
      feature.getId(),
    );
    expect(streamedIds).to.deep.equal(allIds);
    // Every read was a range request.
    expect(ranges.length).to.be.greaterThan(0);
    ranges.forEach((range) => expect(range).to.match(/^bytes=\d+-\d*$/));
  });
};

export default streamGeoParquetFeatures;
