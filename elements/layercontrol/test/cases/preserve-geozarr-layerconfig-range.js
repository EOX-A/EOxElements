import { html } from "lit";
import BaseObject from "ol/Object";

/**
 * Verifies that when an autofill GeoZarr layer starts with pre-configured `layerConfig.min`/`max`
 * and later emits `propertychange("layerConfig")` with `valid_range` slider bounds,
 * `eox-layercontrol-layerconfig` preserves those `min`/`max` slider values instead of resetting
 * them to stale style variables.
 */
export const preserveGeoZarrLayerConfigRangeTest = () => {
  const initialConfig = {
    type: "style",
    autofill: true,
    style: true,
    band: "vh",
    bands: ["vh"],
    min: -12,
    max: -2,
    schema: {
      type: "object",
      autofill: true,
      properties: {
        variable: {
          type: "string",
          default: "vh",
        },
        minmax: {
          type: "object",
          format: "minmax",
          properties: {
            min: { type: "number", default: -12 },
            max: { type: "number", default: -2 },
          },
        },
      },
    },
  };

  const mockLayer = new BaseObject({
    id: "restored-geozarr",
    _lastVariable: "vh",
    layerConfig: initialConfig,
  });
  const layerAny = /** @type {any} */ (mockLayer);
  layerAny.styleVariables_ = {};
  layerAny.updateStyleVariables = (vars) => {
    Object.assign(layerAny.styleVariables_, vars);
  };
  layerAny.getSource = () => null;

  cy.mount(
    html`<eox-layercontrol-layerconfig
      .layer=${layerAny}
      .layerConfig=${initialConfig}
    ></eox-layercontrol-layerconfig>`,
  );

  cy.get("eox-layercontrol-layerconfig")
    .shadow()
    .find("eox-jsonform")
    .should(($form) => {
      const form = /** @type {any} */ ($form[0]);
      expect(form.editor?.ready).to.be.true;
      expect(form.value).to.deep.equal({
        variable: "vh",
        minmax: { min: -12, max: -2 },
      });
    });

  // Simulate async GeoZarr metadata setup updating schema bounds on the layer
  // while stale styleVariables_ still hold the full valid_range
  cy.then(() => {
    layerAny.styleVariables_ = { min: -25, max: 5 };
    mockLayer.set("layerConfig", {
      ...initialConfig,
      schema: {
        type: "object",
        autofill: true,
        properties: {
          variable: {
            type: "string",
            enum: ["vv", "vh"],
            default: "vh",
          },
          minmax: {
            type: "object",
            format: "minmax",
            properties: {
              min: {
                type: "number",
                format: "range",
                minimum: -25,
                maximum: 5,
                step: 0.3,
                default: -12,
              },
              max: {
                type: "number",
                format: "range",
                minimum: -25,
                maximum: 5,
                step: 0.3,
                default: -2,
              },
            },
          },
        },
      },
    });
  });

  cy.get("eox-layercontrol-layerconfig")
    .shadow()
    .find("eox-jsonform")
    .should(($form) => {
      const form = /** @type {any} */ ($form[0]);
      expect(form.value).to.deep.equal({
        variable: "vh",
        minmax: { min: -12, max: -2 },
      });
    });
};
