import { html } from "lit";
import TileLayer from "ol/layer/Tile.js";
import XYZ from "ol/source/XYZ.js";

const source = () =>
  new XYZ({ url: "https://example.com/{z}/{x}/{y}.png?rescale=0,37e14" });

export function directLayerLegendMultiplierTest() {
  const tileSource = source();
  const layer = new TileLayer({ source: tileSource });
  const config = {
    domain: [0, 3.7e15],
    tickValues: [0, 1e15, 3.7e15],
    range: ["#fff", "#f00"],
    displayUnitMultiplier: 1e-14,
  };
  layer.set("layerLegend", config);
  cy.mount(html`
    <eox-layercontrol-layer-legend
      .layer=${layer}
      .layerLegend=${layer.get("layerLegend")}
    ></eox-layercontrol-layer-legend>
  `);
  cy.get("eox-layercontrol-layer-legend")
    .shadow()
    .find("color-legend")
    .should(([$legend]) => {
      expect($legend.domain).to.deep.equal([0, 37]);
      expect($legend.tickValues).to.deep.equal([0, 10, 37]);
      expect(config.domain).to.deep.equal([0, 3.7e15]);
      expect(config.tickValues).to.deep.equal([0, 1e15, 3.7e15]);
      expect(
        tileSource.getTileUrlFunction()(
          [0, 0, 0],
          1,
          tileSource.getProjection(),
        ),
      ).to.include("rescale=0,37e14");
    });
}

export function directLayerLegendArrayMultiplierTest() {
  const layer = new TileLayer({ source: source() });
  const configs = [
    {
      domain: [0.000408, 0.000419],
      tickValues: [0.000408, 0.000419],
      range: ["#fff", "#f00"],
      displayUnitMultiplier: 1e6,
    },
    { domain: [0, 1], range: ["#fff", "#00f"] },
  ];
  layer.set("layerLegend", configs);
  cy.mount(html`
    <eox-layercontrol-layer-legend
      .layer=${layer}
      .layerLegend=${layer.get("layerLegend")}
    ></eox-layercontrol-layer-legend>
  `);
  cy.get("eox-layercontrol-layer-legend")
    .shadow()
    .find("color-legend")
    .should(($legends) => {
      expect($legends[0].domain).to.deep.equal([408, 419]);
      expect($legends[0].tickValues).to.deep.equal([408, 419]);
      expect($legends[1].domain).to.deep.equal([0, 1]);
      expect(configs[0].domain).to.deep.equal([0.000408, 0.000419]);
    });
}
