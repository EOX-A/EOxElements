import { html } from "lit";
import { Vector } from "@openglobus/og";
import { getGlobeLayerFeatures } from "../../../src/plugins/globe/openglobus.js";

/**
 * Tests that a FlatGeoBuf layer is rendered natively on the globe:
 * as an og Vector layer with one entity per feature, read in EPSG:4326,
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

  cy.get("eox-map").should(($el) => {
    const eoxMap = /** @type {any} */ ($el[0]);
    const layer = eoxMap.globe?.planet.getLayerByName("fgb");
    // Primitives only: printing og layers in assertion messages blocks the browser.
    expect(layer instanceof Vector, "native globe layer").to.equal(true);
    // The fixture holds 10 polygons, one entity each.
    expect(layer.getEntities().length).to.equal(10);

    const features = getGlobeLayerFeatures(eoxMap, "fgb");
    expect(features.length).to.equal(10);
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
