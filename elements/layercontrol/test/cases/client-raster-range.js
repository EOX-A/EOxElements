import { html } from "lit";
import WebGLTile from "ol/layer/WebGLTile.js";
import DataTileSource from "ol/source/DataTile.js";
import { STORIES_LAYER_SEE } from "../../src/enums/stories";

/** @param {WebGLTile} layer */
const mount = (layer) =>
  cy.mount(html`
    <eox-layercontrol-layerconfig
      .layer=${layer}
      .layerConfig=${layer.get("layerConfig")}
    >
    </eox-layercontrol-layerconfig>
  `);
const panel = () => cy.get("eox-layercontrol-layerconfig").shadow();
const form = () => panel().find("eox-jsonform");
const minHandle = () =>
  form().find("tc-range-slider").shadow().find('[role="slider"]').first();

/** @param {[number, number]} domain */
function assertDisplay(domain) {
  minHandle().should("have.attr", "aria-valuetext", String(domain[0]));
  panel()
    .find("color-legend")
    .should(([$legend]) => expect($legend.domain).to.deep.equal(domain));
}

export function cogStyleRangeMultiplierTest() {
  const config = structuredClone(STORIES_LAYER_SEE.properties.layerConfig);
  const range = config.schema.properties.vminmax;
  range.options = { displayUnitMultiplier: 10 };
  range.properties.vmin.step = 0.125;
  config.legend.displayUnitMultiplier = 10;
  // Reuse the COG story's real style, without loading its remote imagery.
  const layer = new WebGLTile({
    source: new DataTileSource({ loader: () => new Uint8Array(256 * 256 * 2) }),
    style: structuredClone(STORIES_LAYER_SEE.style),
    properties: { layerConfig: config },
  });
  const updateStyle = cy.spy(layer, "updateStyleVariables");
  mount(layer);
  assertDisplay([20, 50]);
  minHandle().focus();
  minHandle().trigger("keydown", {
    eventConstructor: "KeyboardEvent",
    key: "ArrowRight",
    force: true,
  });
  assertDisplay([21.25, 50]);
  cy.wrap(updateStyle).should("have.been.calledWithMatch", {
    vmin: 2.125,
    vmax: 5,
  });
}

export function geoZarrBandRangeMultiplierTest() {
  const source = new DataTileSource({
    loader: () => new Uint8Array(256 * 256),
  });
  const setBands = cy.stub().as("setBands");
  Object.assign(source, { setBands });
  const config = {
    type: "style",
    autofill: true,
    band: "a",
    bands: ["a", "b"],
    legend: {
      domainProperties: ["min", "max"],
      range: ["#fff", "#00f"],
      displayUnitMultiplier: 10,
    },
    schema: {
      type: "object",
      autofill: true,
      properties: {
        variable: { type: "string", enum: ["a", "b"], default: "a" },
        minmax: {
          type: "object",
          format: "minmax",
          options: { displayUnitMultiplier: 10 },
          properties: {
            min: { type: "number", default: 1, minimum: 1, step: 0.1 },
            max: { type: "number", default: 5, maximum: 5, step: 0.1 },
          },
        },
      },
    },
  };
  const layer = new WebGLTile({
    source,
    style: { variables: { min: 1, max: 5 } },
    properties: {
      bands: ["a", "b"],
      _lastVariable: "a",
      _geozarrVariables: {
        a: { valid_range: [1, 5] },
        b: { valid_range: [10, 40], visualization_range: [12, 35] },
      },
      layerConfig: config,
    },
  });
  const updateStyle = cy.spy(layer, "updateStyleVariables");
  mount(layer);
  assertDisplay([10, 50]);
  form().find('select[name="root[variable]"]').select("b");
  assertDisplay([120, 350]);
  form().should(([$form]) =>
    expect($form.value.minmax).to.deep.equal({ min: 12, max: 35 }),
  );
  panel().find("color-legend").should("have.attr", "tickFormat", ".0f");
  cy.get("@setBands").should("have.been.calledWithExactly", ["b"]);
  cy.wrap(updateStyle).should("have.been.calledWithMatch", {
    min: 12,
    max: 35,
  });
}
