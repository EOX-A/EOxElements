import { html } from "lit";
import TileLayer from "ol/layer/Tile.js";
import XYZ from "ol/source/XYZ.js";

/**
 * Exercise the real JSONForm -> LayerControl -> XYZ URL and legend paths.
 * @param {{ raw: string, min: number, max: number, bound: number, step: number,
 *   displayUnitMultiplier: number, movedMin: number, key?: string,
 *   displayRange: [number, number], movedDisplayMin: number }} data
 */
export function rasterRangeRoundTripTest({
  raw,
  min,
  max,
  bound,
  step,
  displayUnitMultiplier,
  movedMin,
  key = "ArrowRight",
  displayRange,
  movedDisplayMin,
}) {
  const source = new XYZ({
    url: `https://example.com/{z}/{x}/{y}.png?rescale=${raw}&colormap_name=reds`,
  });
  const layer = new TileLayer({ source });
  const config = {
    schema: {
      type: "object",
      required: ["vminmax"],
      properties: {
        vminmax: {
          type: "object",
          format: "minmax",
          options: { displayUnitMultiplier },
          properties: {
            vmin: { type: "number", minimum: 0, default: min, step },
            vmax: { type: "number", maximum: bound, default: max, step },
          },
        },
        colormap_name: {
          type: "string",
          default: "reds",
          enum: ["reds", "viridis"],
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
      domainProperties: ["vmin", "vmax"],
      rangeProperty: "colormap_name",
      displayUnitMultiplier,
    },
  };
  const mount = () =>
    cy.mount(html`
      <eox-layercontrol-layerconfig
        .layer=${layer}
        .layerConfig=${config}
        .colormapRegistry=${{
          reds: ["#fff", "#f00"],
          viridis: ["#440154", "#fde725"],
        }}
      ></eox-layercontrol-layerconfig>
    `);
  const panel = () => cy.get("eox-layercontrol-layerconfig").shadow();
  const form = () => panel().find("eox-jsonform");
  const handle = (index) =>
    form().find("tc-range-slider").shadow().find('[role="slider"]').eq(index);
  const currentParams = () =>
    new URL(source.getTileUrlFunction()([0, 0, 0], 1, source.getProjection()))
      .searchParams;
  const numericRange = () =>
    currentParams().get("rescale").split(",").map(Number);

  mount();
  form().should(([$form]) => {
    expect($form.value.vminmax).to.deep.equal({ vmin: min, vmax: max });
    expect($form.value.rescale.split(",").map(Number)).to.deep.equal([
      min,
      max,
    ]);
    expect(numericRange()).to.deep.equal([min, max]);
  });
  panel()
    .find("color-legend")
    .should(([$legend]) => {
      expect($legend.domain).to.deep.equal(displayRange);
    });
  handle(1).should("have.attr", "aria-valuetext", String(displayRange[1]));

  form().find('select[name="root[colormap_name]"]').select("viridis");
  panel()
    .find("color-legend")
    .should(([$legend]) => {
      expect($legend.range).to.deep.equal(["#440154", "#fde725"]);
      expect(currentParams().get("colormap_name")).to.equal("viridis");
      expect(numericRange()).to.deep.equal([min, max]);
    });

  // Keyboard navigation still works when the legacy CO2 handles overlap visually.
  handle(0).focus();
  handle(0).trigger("keydown", {
    eventConstructor: "KeyboardEvent",
    key,
    force: true,
  });
  panel()
    .find("color-legend")
    .should(([$legend]) => {
      expect(numericRange()).to.deep.equal([movedMin, max]);
      expect($legend.domain).to.deep.equal([movedDisplayMin, displayRange[1]]);
    });
  handle(0).should("have.attr", "aria-valuetext", String(movedDisplayMin));
  handle(1).should("have.attr", "aria-valuetext", String(displayRange[1]));

  // Recreate the panel without its in-memory data. The live tile URL is the seed.
  cy.get("eox-layercontrol-layerconfig").then(([$panel]) => $panel.remove());
  mount();
  form().should(([$form]) => {
    expect($form.value.vminmax).to.deep.equal({ vmin: movedMin, vmax: max });
    expect(numericRange()).to.deep.equal([movedMin, max]);
  });
}
