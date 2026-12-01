import { html } from "lit";

/** Tests reprojection of a URL-backed GeoJSON declaring the CRS84 URN. */
const loadCrs84Geojson = () => {
  cy.intercept("GET", "**/crs84-point.geojson", {
    body: {
      type: "FeatureCollection",
      crs: {
        type: "name",
        properties: { name: "urn:ogc:def:crs:OGC:1.3:CRS84" },
      },
      features: [
        {
          type: "Feature",
          properties: {},
          geometry: { type: "Point", coordinates: [-61.7109, 55.5661] },
        },
      ],
    },
  }).as("crs84Geojson");

  cy.mount(html`<eox-map></eox-map>`);
  cy.get("eox-map").then(([map]) => {
    map.registerProjection(
      "EPSG:3413",
      "+proj=stere +lat_0=90 +lat_ts=70 +lon_0=-45 +datum=WGS84 +units=m +no_defs",
    );
    map.projection = "EPSG:3413";
    map.layers = [
      {
        type: "Vector",
        properties: { id: "crs84" },
        source: {
          type: "Vector",
          url: "/crs84-point.geojson",
          format: { type: "GeoJSON", dataProjection: "EPSG:4326" },
        },
      },
    ];
  });

  cy.wait("@crs84Geojson");
  cy.get("eox-map").should(([map]) => {
    expect(map.map.getView().getProjection().getCode()).to.equal("EPSG:3413");
    const features = map.getLayerById("crs84").getSource().getFeatures();
    expect(features).to.have.length(1);
    const [x, y] = features[0].getGeometry().getCoordinates();
    expect(x).to.be.closeTo(-1104761.59, 0.1);
    expect(y).to.be.closeTo(-3679818.57, 0.1);
  });
};

export default loadCrs84Geojson;
