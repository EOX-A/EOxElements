import { LitElement, html, css } from "lit";
import { getLegendConfig, getStartVals, getGeoZarrBandRange } from "../helpers";
import { syncMinMaxFormValues } from "@eox/elements-utils";
import {
  dataChangeMethod,
  applyUpdatedStyles,
  flattenObject,
} from "../methods/layer-config";
import { when } from "lit/directives/when.js";
import _throttle from "lodash.throttle";
import "./layer-legend";
/**
 * `displayUnitMultiplier` multiplies a legend's numeric domain and tick values for display only.
 * @typedef {Partial<import("./layer-legend").LegendConfig> & {
 *     boundTo?:{key: string;value: string|number|boolean}
 *     domainProperties: string[]
 *     rangeProperty?: string
 *     displayUnitMultiplier?: number
 *    }} layerConfigLegend
 **/

/**
 * `EOxLayerControlLayerConfig` is a component that handles configuration options for layers using eox-jsonform.
 * It allows users to input data, modify layer settings, and update the UI based on those settings.
 *
 *
 * @element eox-layercontrol-layerconfig
 * @augments LitElement
 */
export class EOxLayerControlLayerConfig extends LitElement {
  // Define static properties for the component
  static properties = {
    layer: { attribute: false },
    unstyled: { type: Boolean },
    noShadow: { type: Boolean },
    layerConfig: { attribute: false },
    colormapRegistry: { attribute: false, type: Object },
    customEditorInterfaces: { attribute: false, type: Array },
  };

  /**
   * data input by the user
   *
   * @type {{[key: string]: any}}
   */
  #data = {};

  /**
   * data input by the user
   *
   * @type {{[key: string]: any}}
   */
  #startVals = null;

  /**
   * Original tile url function, if it exist
   *
   * @type {Function}
   */
  #originalTileUrlFunction;

  /**
   * Prevents `willUpdate` from overwriting `#data` with `getStartVals`
   * immediately after `#layerPropertyChangeListener` already synced it.
   *
   * @type {boolean}
   */
  #skipWillUpdateLayerConfigSync = false;

  constructor() {
    super();

    /**
     * The native OL layer
     *
     * @type {import("ol/layer").Layer}
     * @see {@link https://openlayers.org/en/latest/apidoc/module-ol_layer_Layer-Layer.html}
     */
    this.layer = null;

    /**
     * Render the element without additional styles
     *
     * @type {boolean}
     */
    this.unstyled = false;

    /**
     * Renders the element without a shadow root
     *
     * @type {boolean}
     */
    this.noShadow = false;

    /**
     * Layer config for eox-jsonform
     *
     * @type {{
     *  schema: Record<string,any>;
     *  element: string;
     *  type?: "tileUrl" | "style";
     *  style?: import("ol/layer/WebGLTile").Style;
     *  legend?: layerConfigLegend | layerConfigLegend[];
     *  [key: string]: any;
     *  }}
     */
    this.layerConfig = null;

    /**
     * Throttle #handleDataChange() by 1000 milliseconds
     */
    this.throttleDataChange = _throttle(this.#handleDataChange, 1000);

    /**
     * List of custom editor interfaces for layer config eox-jsonform
     * Read more about the implementation of custom editor interfaces here:
     * https://github.com/json-editor/json-editor/blob/master/docs/custom-editor.html
     *
     * @type {Array}
     */
    this.customEditorInterfaces = [];

    /**
     * Optional colormap registry for dynamic legend updates
     *
     * @type {Record<string,string[]>}
     */
    this.colormapRegistry = null;
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.layer?.on) {
      this.layer.on("propertychange", this.#layerPropertyChangeListener);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.throttleDataChange?.cancel?.();
    this.#skipWillUpdateLayerConfigSync = false;
    if (this.layer?.un) {
      this.layer.un("propertychange", this.#layerPropertyChangeListener);
    }
  }

  #layerPropertyChangeListener = (e) => {
    const propEvent = /** @type {import("ol/Object").ObjectEvent} */ (e);
    if (propEvent.key === "source") {
      // remove outdated function
      this.#originalTileUrlFunction = undefined;
    }
    if (propEvent.key === "layerConfig") {
      this.#skipWillUpdateLayerConfigSync = true;
      this.layerConfig = this.layer.get("layerConfig");
      const freshStartVals = getStartVals(this.layer, this.layerConfig) || {};
      const schemaProps = this.layerConfig?.schema?.properties;
      const isAutofill =
        this.layerConfig?.autofill === true ||
        this.layerConfig?.schema?.autofill === true;

      this.#startVals = { ...this.#data, ...freshStartVals };
      if (
        this.layerConfig?.min !== undefined &&
        this.layerConfig?.max !== undefined
      ) {
        syncMinMaxFormValues(
          this.#startVals,
          schemaProps,
          this.layerConfig.min,
          this.layerConfig.max,
          isAutofill,
        );
      }
      const activeVar =
        this.layer.get("_lastVariable") ||
        this.layerConfig?.band ||
        (Array.isArray(this.layerConfig?.bands)
          ? this.layerConfig.bands[0]
          : undefined);
      if (
        activeVar &&
        (isAutofill ||
          schemaProps?.variable !== undefined ||
          schemaProps?.band !== undefined)
      ) {
        if (schemaProps?.band !== undefined) {
          this.#startVals.band = activeVar;
        } else {
          this.#startVals.variable = activeVar;
        }
      }
      if (schemaProps && !isAutofill) {
        const allowedKeys = new Set(Object.keys(schemaProps));
        for (const k of Object.keys(this.#startVals)) {
          if (!allowedKeys.has(k)) {
            delete this.#startVals[k];
          }
        }
      } else if (
        schemaProps?.minmax !== undefined &&
        schemaProps?.min === undefined &&
        schemaProps?.max === undefined
      ) {
        delete this.#startVals.min;
        delete this.#startVals.max;
      }
      this.#data = { ...this.#startVals };
      this.requestUpdate();
      this.updateComplete.then(async () => {
        const jsonform = /** @type {any} */ (
          this.renderRoot?.querySelector("eox-jsonform")
        );
        await jsonform?.updateComplete;
        if (
          jsonform?.editor &&
          !jsonform.editor.destroyed &&
          jsonform.editor.ready
        ) {
          jsonform.editor.setValue(this.#data);
        }
      });
    }
  };

  /**
   * Synchronize cached form state before rendering when layer or layerConfig changes.
   *
   * @param {import("lit").PropertyValues} changedProperties
   */
  willUpdate(changedProperties) {
    const skipLayerConfigSync = this.#skipWillUpdateLayerConfigSync;
    this.#skipWillUpdateLayerConfigSync = false;
    if (
      changedProperties.has("layer") &&
      changedProperties.get("layer") !== undefined
    ) {
      this.#data = {};
      this.#startVals = null;
    }
    if (
      !skipLayerConfigSync &&
      changedProperties.has("layerConfig") &&
      this.layer
    ) {
      const freshStartVals = getStartVals(this.layer, this.layerConfig) || {};
      const schemaProps = this.layerConfig?.schema?.properties;
      const isAutofill =
        this.layerConfig?.autofill === true ||
        this.layerConfig?.schema?.autofill === true;
      const merged = { ...this.#data, ...freshStartVals };
      if (schemaProps && !isAutofill) {
        const allowedKeys = new Set(Object.keys(schemaProps));
        for (const k of Object.keys(merged)) {
          if (!allowedKeys.has(k)) {
            delete merged[k];
          }
        }
      }
      this.#data = merged;
    }
  }

  /** Decide what type of throttling to do based on layerConfig type
   *
   * @param {import("lit").PropertyValues} changedProperties - The changed properties.
   */
  updated(changedProperties) {
    if (changedProperties.has("layer")) {
      const oldLayer = changedProperties.get("layer");
      if (oldLayer?.un) {
        oldLayer.un("propertychange", this.#layerPropertyChangeListener);
      }
      if (this.layer?.on) {
        this.layer.on("propertychange", this.#layerPropertyChangeListener);
      }
    }
    if (changedProperties.has("layerConfig")) {
      this.throttleDataChange?.cancel?.();
      const throttleTime =
        this.layerConfig?.type === "style" || this.layerConfig?.style
          ? 100
          : 1000;

      this.throttleDataChange = _throttle(this.#handleDataChange, throttleTime);
    }
  }
  /**
   * Handles changes in eox-jsonform values.
   *
   * @param {{ detail: Record<string, any>; }} e
   */
  async #handleDataChange(e) {
    const isUser = Boolean(/** @type {any} */ (e)?.isUser);
    const prevVar =
      this.#data?.variable ??
      this.#data?.band ??
      this.layer?.get?.("_lastVariable") ??
      this.layerConfig?.band ??
      (Array.isArray(this.layerConfig?.bands)
        ? this.layerConfig.bands[0]
        : undefined);
    const currentVar = e.detail?.variable ?? e.detail?.band;
    const isVarChange =
      currentVar !== undefined &&
      prevVar !== undefined &&
      String(currentVar) !== String(prevVar);

    if (isVarChange) {
      const { targetMin, targetMax } = getGeoZarrBandRange(
        this.layer,
        String(currentVar),
        this.layerConfig,
      );
      const schemaProps = this.layerConfig?.schema?.properties;
      syncMinMaxFormValues(e.detail, schemaProps, targetMin, targetMax);
    }

    this.#data = { ...e.detail };

    if (this.layerConfig?.type === "style" || this.layerConfig?.style) {
      const supportStyleConfig =
        "setStyle" in this.layer || "updateStyleVariables" in this.layer;
      if (supportStyleConfig) {
        const currentVars =
          /** @type {any} */ (this.layer).styleVariables_ ||
          /** @type {any} */ (this.layer)["style_"]?.variables ||
          this.layer.get?.("style")?.variables;
        const flatData = flattenObject(this.#data);
        const geozarrDims = this.layer?.get?.("_geozarrDimensions");
        const hasGeoZarrDims =
          geozarrDims && Object.keys(geozarrDims).length > 0;
        const isRedundantInit =
          !isUser &&
          !isVarChange &&
          !hasGeoZarrDims &&
          "updateStyleVariables" in this.layer &&
          Boolean(currentVars) &&
          Object.keys(flatData).length > 0 &&
          Object.entries(flatData).every(([k, v]) => currentVars[k] === v);
        if (!isRedundantInit) {
          await applyUpdatedStyles(this.#data, this.layer, this.layerConfig);
        }
      } else {
        console.error(
          `Layer type ${
            this.layer.get("type") ?? ""
          } does not support styles configuration`,
        );
      }
    } else {
      this.#originalTileUrlFunction = dataChangeMethod(
        this.#data,
        this.#originalTileUrlFunction,
        this,
      );
    }
    if (isVarChange) {
      this.layerConfig = this.layer?.get?.("layerConfig") || this.layerConfig;
      const freshStartVals = getStartVals(this.layer, this.layerConfig) || {};
      const schemaProps = this.layerConfig?.schema?.properties;
      const isAutofill =
        this.layerConfig?.autofill === true ||
        this.layerConfig?.schema?.autofill === true;
      this.#startVals = {
        ...this.#data,
        ...freshStartVals,
        ...(currentVar &&
        (isAutofill ||
          schemaProps?.variable !== undefined ||
          schemaProps?.band !== undefined)
          ? schemaProps?.band !== undefined
            ? { band: currentVar }
            : { variable: currentVar }
          : {}),
        ...(this.#data.min !== undefined &&
        (isAutofill || schemaProps?.min !== undefined)
          ? { min: this.#data.min }
          : {}),
        ...(this.#data.max !== undefined &&
        (isAutofill || schemaProps?.max !== undefined)
          ? { max: this.#data.max }
          : {}),
      };
      if (schemaProps && !isAutofill) {
        const allowedKeys = new Set(Object.keys(schemaProps));
        for (const k of Object.keys(this.#startVals)) {
          if (!allowedKeys.has(k)) {
            delete this.#startVals[k];
          }
        }
      }
      this.#data = { ...this.#startVals };

      const jsonform = /** @type {any} */ (
        this.renderRoot?.querySelector("eox-jsonform")
      );
      if (
        jsonform?.editor &&
        !jsonform.editor.destroyed &&
        jsonform.editor.ready
      ) {
        jsonform.editor.setValue(this.#data);
      }
    }
    this.dispatchEvent(
      new CustomEvent("layerConfig:change", {
        bubbles: true,
        detail: {
          jsonformValue: this.#data,
          layer: this.layer,
          isUser,
        },
      }),
    );
    this.requestUpdate();
  }

  /**
   * Overrides createRenderRoot to handle shadow DOM creation based on the noShadow property.
   */
  createRenderRoot() {
    return this.noShadow ? this : super.createRenderRoot();
  }

  /**
   * Renders a JSON form for configuration options of a layer.
   */
  render() {
    // Fetch initial values for the layer and its configuration
    const freshStartVals = getStartVals(this.layer, this.layerConfig) || {};
    const startVals = { ...freshStartVals, ...this.#data };
    const schemaProps = this.layerConfig?.schema?.properties;
    const isAutofill =
      this.layerConfig?.autofill === true ||
      this.layerConfig?.schema?.autofill === true;
    if (schemaProps && !isAutofill) {
      const allowedKeys = new Set(Object.keys(schemaProps));
      for (const k of Object.keys(startVals)) {
        if (!allowedKeys.has(k)) {
          delete startVals[k];
        }
      }
    }
    // without start values, null lets eox-jsonform build the form from the schema defaults
    const nextStartVals = Object.keys(startVals).length ? startVals : null;
    // a new object on every render makes eox-jsonform reset the form to it
    if (JSON.stringify(nextStartVals) !== JSON.stringify(this.#startVals)) {
      this.#startVals = nextStartVals;
    }
    this.#data = { ...this.#startVals };
    if (!customElements.get("eox-jsonform")) {
      console.error("Please import @eox/jsonform in order to use layerconfig");
    }

    // Options for the JSON form rendering
    const options = {
      disable_edit_json: true,
      disable_collapse: true,
      disable_properties: true,
      no_additional_properties: true,
    };
    return html`
      <style>
        ${this.#styleBasic}
        ${!this.unstyled && this.#styleEOX}
      </style>
      ${when(
        this.layerConfig,
        () => html`
          ${when(
            this.layerConfig.legend,
            () => html`
              <eox-layercontrol-layer-legend
                .noShadow=${true}
                .unstyled=${this.unstyled}
                .layer=${this.layer}
                .layerLegend=${getLegendConfig(
                  this.layerConfig.legend,
                  this.#startVals,
                  this.colormapRegistry,
                )}
              ></eox-layercontrol-layer-legend>
            `,
          )}
          <!-- Render a JSON form for layer configuration -->
          <eox-jsonform
            .schema=${this.layerConfig.schema}
            .value=${this.#startVals}
            .options=${options}
            .noShadow=${true}
            .customEditorInterfaces=${this.customEditorInterfaces}
            @change=${(/** @type {CustomEvent} */ e) => {
              this.throttleDataChange(e);
            }}
            @eox:activity=${(/** @type {CustomEvent} */ e) => {
              e.stopPropagation();
            }}
          ></eox-jsonform>
        `,
      )}
    `;
  }

  #styleBasic = css`
    color-legend {
      --cle-background: transparent;
      --cle-font-family: inherit;
      --cle-font-size: 12px;
      --cle-font-size-title: 12px;
      --cle-font-weight: 400;
      --cle-font-weight-title: 400;
      --cle-letter-spacing: inherit;
      --cle-letter-spacing-title: inherit;
      font-size: small;
    }
  `;
  #styleEOX = css`
    input[type="range"],
    eox-jsonform {
      --eox-slider-thumb-height: 10px !important;
      --eox-slider-thumb-width: 10px !important;
      --eox-slider-track-height: 4px !important;
      --eox-panel-spacing: 0 !important;
      --eox-slider-margin: 0 !important;
      font-size: small;
    }
    eox-layercontrol-layer-legend {
      display: block;
      margin-bottom: 1rem;
    }
  `;
}

customElements.define(
  "eox-layercontrol-layerconfig",
  EOxLayerControlLayerConfig,
);
