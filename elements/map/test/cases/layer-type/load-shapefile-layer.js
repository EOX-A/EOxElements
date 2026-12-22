import { html } from "lit";
import { transformExtent } from "ol/proj";

/**
 * Serves the Shapefile fixture (EPSG:3035, with a `.prj`) and its sidecar
 * files under `/<folder>/ecoregions.*`.
 *
 * @param {string} folder - The url folder to serve the files from.
 */
export const interceptShapefile = (folder) => {
  ["shp", "shx", "dbf", "prj", "cpg"].forEach((extension) =>
    cy.intercept(`**/${folder}/ecoregions.${extension}`, {
      fixture: `./map/test/fixtures/shapefile/ecoregions.${extension},null`,
    }),
  );
};

/**
 * Lon/lat extent of the "Alps conifer and mixed forests" feature (from GDAL).
 */
export const ALPS_LONLAT_EXTENT = [5.1, 44.0, 16.2, 48.2];

/**
 * Tests that a Shapefile layer reads all features with their attributes,
 * reprojected from the `.prj` projection (EPSG:3035) to the view projection.
 */
const loadShapefileLayer = () => {
  interceptShapefile("shp2d");
  cy.mount(
    html`<eox-map
      .layers=${[
        {
          type: "Vector",
          properties: { id: "ShapefileLayer" },
          source: { type: "Shapefile", url: "/shp2d/ecoregions.shp" },
        },
      ]}
    ></eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").should(($el) => {
    const source = $el[0].getLayerById("ShapefileLayer").getSource();
    const features = source.getFeatures();
    expect(features.length, "one feature per shape").to.equal(5);

    const alps = features.find(
      (f) => f.get("ECO_NAME") === "Alps conifer and mixed forests",
    );
    expect(alps, "attributes without DBF padding").to.exist;
    expect(String(alps.getId())).to.equal("/shp2d/ecoregions.shp_0");
    expect(alps.get("BIOME_NAME")).to.equal("Temperate Conifer Forests");

    // Reprojected from EPSG:3035 (.prj) to EPSG:3857 (view)
    const expected = transformExtent(
      ALPS_LONLAT_EXTENT,
      "EPSG:4326",
      "EPSG:3857",
    );
    alps
      .getGeometry()
      .getExtent()
      .forEach((value, i) => expect(value).to.be.closeTo(expected[i], 20000));
  });
};

export default loadShapefileLayer;
