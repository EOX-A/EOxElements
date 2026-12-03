import { html } from "lit";
import "color-legend-element";
import "@eox/jsonform";
import TileLayer from "ol/layer/Tile.js";
import XYZ from "ol/source/XYZ.js";

export const scaledRasterLegendStory = {
  render: () => html`
    <eox-layercontrol-layerconfig
      .layer=${new TileLayer({
        source: new XYZ({
          url: "https://example.com/{z}/{x}/{y}.png?rescale=0,37e14",
        }),
      })}
      .layerConfig=${{
        schema: {
          type: "object",
          properties: {
            vminmax: {
              type: "object",
              title: "Value range",
              format: "minmax",
              options: { displayUnitMultiplier: 1e-14 },
              properties: {
                vmin: { type: "number", minimum: 0, default: 0, step: 2e13 },
                vmax: {
                  type: "number",
                  maximum: 4.64e15,
                  default: 3.7e15,
                  step: 2e13,
                },
              },
            },
            rescale: {
              type: "string",
              template: "{{vminmax.vmin}},{{vminmax.vmax}}",
              watch: { vminmax: "vminmax" },
              options: { hidden: true },
            },
          },
        },
        legend: {
          title: "NO2 (10^14 molecules/cm²)",
          range: ["#fff5f0", "#67000d"],
          domainProperties: ["vmin", "vmax"],
          displayUnitMultiplier: 1e-14,
        },
      }}
    ></eox-layercontrol-layerconfig>
  `,
};
