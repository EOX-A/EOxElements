import { html } from "lit";
import { Vector } from "@openglobus/og";
import { getGlobeLayerFeatures } from "../../../src/plugins/globe/openglobus.js";
import {
  interceptShapefile,
  ALPS_LONLAT_EXTENT,
} from "../layer-type/load-shapefile-layer.js";

/**
 * Tests that a Shapefile layer is rendered natively on the globe:
 * as an og Vector layer with entities, reprojected from its `.prj` to EPSG:4326,
 * with the same `${url}_${index}` feature ids as in 2D.
 */
export const testGlobeShapefileLayer = () => {
  interceptShapefile("shpglobe");
  cy.mount(
    html`<eox-map
      .layers=${[
        {
          type: "Vector",
          properties: { id: "shapefile" },
          source: { type: "Shapefile", url: "/shpglobe/ecoregions.shp" },
          style: { "fill-color": "blue", "stroke-color": "white" },
        },
      ]}
      .projection=${"globe"}
    ></eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").should(($el) => {
    const eoxMap = /** @type {any} */ ($el[0]);
    const layer = eoxMap.globe?.planet.getLayerByName("shapefile");
    // Primitives only: printing og layers in assertion messages blocks the browser.
    expect(layer instanceof Vector, "native globe layer").to.equal(true);
    expect(layer.getEntities().length).to.equal(5);

    const features = getGlobeLayerFeatures(eoxMap, "shapefile");
    expect(features.length).to.equal(5);
    const alps = features.find(
      (f) => f.get("ECO_NAME") === "Alps conifer and mixed forests",
    );
    expect(String(alps.getId())).to.equal("/shpglobe/ecoregions.shp_0");
    alps
      .getGeometry()
      .getExtent()
      .forEach((value, i) =>
        expect(value).to.be.closeTo(ALPS_LONLAT_EXTENT[i], 0.1),
      );
  });
};
