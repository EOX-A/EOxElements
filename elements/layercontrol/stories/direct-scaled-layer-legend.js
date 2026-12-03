import { html } from "lit";
import "color-legend-element";
import TileLayer from "ol/layer/Tile.js";
import XYZ from "ol/source/XYZ.js";

const layer = new TileLayer({
  source: new XYZ({
    url: "https://example.com/{z}/{x}/{y}.png?rescale=0,37e14",
  }),
  layerLegend: {
    title: "NO2 (10^14 molecules/cm²)",
    domain: [0, 3.7e15],
    tickValues: [0, 1e15, 2e15, 3.7e15],
    range: ["#fff5f0", "#67000d"],
    displayUnitMultiplier: 1e-14,
  },
});

export const directScaledLayerLegendStory = {
  render: () => html`
    <eox-layercontrol-layer-legend
      .layer=${layer}
      .layerLegend=${layer.get("layerLegend")}
    ></eox-layercontrol-layer-legend>
  `,
};
