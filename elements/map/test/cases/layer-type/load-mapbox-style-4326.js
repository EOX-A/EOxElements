import { html } from "lit";

/**
 * Tests that a MapboxStyle layer on an EPSG:4326 map automatically inherits
 * the map projection and configures the 2x1 WorldCRS84Quad TileGrid.
 */
const loadMapboxStyle4326 = () => {
  const layers = [
    {
      type: "MapboxStyle",
      properties: {
        id: "mapboxStyle4326",
        mapboxStyle: {
          version: 8,
          sources: {
            "eox-land": {
              type: "vector",
              tiles: [
                "https://tiles.example.org/collections/eox-land/tiles/WorldCRS84Quad/{z}/{x}/{y}?f=pbf",
              ],
              minZoom: 0,
              maxZoom: 22,
              tileSize: 512,
            },
          },
          layers: [
            {
              id: "land",
              type: "fill",
              source: "eox-land",
              "source-layer": "land",
              paint: { "fill-color": "#d8e8c8" },
            },
          ],
        },
      },
    },
  ];

  cy.intercept("GET", "**/collections/eox-land/tiles/WorldCRS84Quad/**", {
    fixture:
      "./map/test/fixtures/tiles/mapbox-streets-v6/14/8937/5679.vector.pbf,null",
    encoding: "binary",
  });

  cy.mount(
    html`<eox-map .projection=${"EPSG:4326"} .layers=${layers}></eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").should(($el) => {
    const eoxMap = $el[0];
    const mbGroup = eoxMap.map.getLayers().getArray()[0];
    expect(mbGroup).to.exist;

    const childLayers = mbGroup.getLayers().getArray();
    expect(childLayers).to.have.length.greaterThan(0);

    const source = childLayers[0].getSource();
    expect(source).to.exist;

    const tileGrid = source.getTileGrid();
    expect(tileGrid).to.exist;
    expect(tileGrid.getResolutions()[0]).to.equal(0.3515625);
    expect(tileGrid.getOrigin(0)).to.deep.equal([-180, 90]);
    expect(tileGrid.getExtent()).to.deep.equal([-180, -90, 180, 90]);
  });
};

export default loadMapboxStyle4326;
