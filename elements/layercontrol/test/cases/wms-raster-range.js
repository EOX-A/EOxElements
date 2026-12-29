import { html } from "lit";
import ImageLayer from "ol/layer/Image.js";
import TileLayer from "ol/layer/Tile.js";
import { get as getProjection } from "ol/proj.js";
import ImageWMS from "ol/source/ImageWMS.js";
import TileWMS from "ol/source/TileWMS.js";

/** @param {"tile" | "image"} kind */
export function wmsRasterRangeRoundTripTest(kind) {
  const options = {
    url: "https://example.com/wms",
    params: { LAYERS: "example", COLORSCALERANGE: "3,9" },
  };
  const projection = getProjection("EPSG:3857");
  const captureImageUrl = cy.stub();
  const layer =
    kind === "tile"
      ? new TileLayer({ source: new TileWMS(options) })
      : new ImageLayer({
          source: new ImageWMS({
            ...options,
            imageLoadFunction: captureImageUrl,
          }),
        });
  const source = layer.getSource();
  const layerConfig = {
    schema: {
      type: "object",
      options: { removeProperties: ["displayRange"] },
      properties: {
        displayRange: {
          type: "object",
          format: "minmax",
          options: { displayUnitMultiplier: 10 },
          properties: {
            vmin: { type: "number", default: 2, minimum: 0, step: 1 },
            vmax: { type: "number", default: 8, maximum: 10, step: 1 },
          },
        },
        COLORSCALERANGE: {
          type: "string",
          watch: { range: "displayRange" },
          template: "{{range.vmin}},{{range.vmax}}",
          options: { hidden: true },
        },
      },
    },
    legend: {
      domainProperties: ["vmin", "vmax"],
      range: ["#fff", "#f00"],
      displayUnitMultiplier: 10,
    },
  };
  const mount = () =>
    cy.mount(html`
      <eox-layercontrol-layerconfig .layer=${layer} .layerConfig=${layerConfig}>
      </eox-layercontrol-layerconfig>
    `);
  const panel = () => cy.get("eox-layercontrol-layerconfig").shadow();
  const form = () => panel().find("eox-jsonform");
  const minHandle = () =>
    form().find("tc-range-slider").shadow().find('[role="slider"]').first();
  const assertRange = (min) => {
    form().should(([$form]) => {
      expect($form.value.displayRange).to.deep.equal({ vmin: min, vmax: 9 });
      expect(source.getParams().COLORSCALERANGE).to.equal(`${min},9`);
      expect(source.getParams()).not.to.have.property("displayRange");
    });
    minHandle().should("have.attr", "aria-valuetext", String(min * 10));
    panel()
      .find("color-legend")
      .should(([$legend]) =>
        expect($legend.domain).to.deep.equal([min * 10, 90]),
      );
  };
  const assertGetMap = (url) => {
    const params = new URL(url).searchParams;
    expect(params.get("REQUEST")).to.equal("GetMap");
    expect(params.get("COLORSCALERANGE")).to.equal("4,9");
  };

  mount();
  assertRange(3);
  minHandle().focus();
  minHandle().trigger("keydown", {
    eventConstructor: "KeyboardEvent",
    key: "ArrowRight",
    force: true,
  });
  assertRange(4);

  cy.then(() => {
    if (source instanceof TileWMS) {
      assertGetMap(source.getTileUrlFunction()([0, 0, 0], 1, projection));
    } else {
      source.getImage([-1000, -1000, 1000, 1000], 10, 1, projection).load();
    }
  });
  if (source instanceof ImageWMS) {
    cy.wrap(captureImageUrl).should((capture) =>
      assertGetMap(capture.firstCall.args[1]),
    );
  }

  cy.get("eox-layercontrol-layerconfig").then(([$panel]) => $panel.remove());
  mount();
  assertRange(4);
}
