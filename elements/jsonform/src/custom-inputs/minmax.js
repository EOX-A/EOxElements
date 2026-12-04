import { AbstractEditor } from "@json-editor/json-editor/src/editor.js";
import "toolcool-range-slider";
import { createMinMaxRange, formatMinMaxValue } from "../helpers/minmax-range";

/** @typedef {HTMLInputElement & { value1?: number, value2?: number }} RangeInput */

export class MinMaxEditor extends AbstractEditor {
  #syncing = false;
  /** @type {MutationObserver | undefined} */
  #sliderObserver;
  /** @type {Array<number | undefined>} */
  #positions = [];
  /** @type {HTMLSpanElement[]} */
  #labels = [];

  _getConfig() {
    const props = this.schema?.properties || {};
    const minKey =
      Object.keys(props).find((key) => key.includes("min")) || "min";
    const maxKey =
      Object.keys(props).find((key) => key.includes("max")) || "max";
    const minProp = props[minKey] || {};
    const maxProp = props[maxKey] || {};
    const min = minProp.minimum ?? 0;
    const max = maxProp.maximum ?? 100;
    const step = minProp.step ?? maxProp.step;
    const multiplier = this.schema?.options?.displayUnitMultiplier;
    return {
      minKey,
      maxKey,
      minProp,
      maxProp,
      min,
      max,
      slider: createMinMaxRange(
        min,
        max,
        Number.isFinite(step) && step > 0 ? step : undefined,
      ),
      multiplier:
        Number.isFinite(multiplier) && multiplier > 0 ? multiplier : 1,
    };
  }

  getDefault() {
    const { minKey, maxKey, minProp, maxProp, min, max } = this._getConfig();
    return {
      [minKey]: minProp.default ?? min,
      [maxKey]: maxProp.default ?? max,
    };
  }

  getValue() {
    if (!this.dependenciesFulfilled) return undefined;
    return this.value ? { ...this.value } : this.getDefault();
  }

  /** @param {Record<string, number> | undefined} value */
  setValue(value) {
    const config = this._getConfig();
    const { minKey, maxKey, min: lowerBound, max: upperBound } = config;
    const defaults = this.getDefault();
    const inBounds = (/** @type {number | undefined} */ value) =>
      Number.isFinite(value) && value >= lowerBound && value <= upperBound;
    const min = inBounds(value?.[minKey]) ? value[minKey] : defaults[minKey];
    const max = inBounds(value?.[maxKey]) ? value[maxKey] : defaults[maxKey];
    this.value = min <= max ? { [minKey]: min, [maxKey]: max } : defaults;
    this.#syncInput(config);
    this.onChange(true);
  }

  /** @param {ReturnType<MinMaxEditor["_getConfig"]>} config */
  #syncInput(config) {
    const { minKey, maxKey, slider } = config;
    const input = /** @type {RangeInput | undefined} */ (this.input);
    if (input) {
      const lower = slider.toPosition(this.value[minKey]);
      const upper = slider.toPosition(this.value[maxKey]);
      this.#syncing = true;
      try {
        if (!input.isConnected) {
          input.setAttribute("value1", String(lower));
          input.setAttribute("value2", String(upper));
        } else if (lower > (input.value2 ?? upper)) {
          input.value2 = upper;
          input.value1 = lower;
        } else {
          input.value1 = lower;
          input.value2 = upper;
        }
        this.#positions = [input.value1, input.value2];
      } finally {
        this.#syncing = false;
      }
      this.#updateLabels(config);
    }
  }

  /** @param {ReturnType<MinMaxEditor["_getConfig"]>} config */
  #updateLabels({ minKey, maxKey, min, max, slider, multiplier }) {
    const labels = [this.value[minKey], this.value[maxKey], min, max].map(
      (value) => formatMinMaxValue(value, slider.displayStep, multiplier),
    );
    this.#labels.forEach((label, index) => {
      label.textContent = labels[index];
    });
    this.input?.shadowRoot
      ?.querySelectorAll('[role="slider"]')
      .forEach((handle, index) => {
        handle.setAttribute("aria-valuetext", labels[index]);
      });
  }

  build() {
    const config = this._getConfig();
    const { minKey, maxKey, slider } = config;
    const { options = {}, schema = {}, theme } = this;
    const startVals = options.startval ?? this.defaults?.startVals?.[this.key];

    if (!options.compact) {
      this.header = this.label = theme.getFormInputLabel(
        this.getTitle(),
        this.isRequired(),
      );
    }
    if (schema.description) {
      this.description = theme.getFormInputDescription(
        this.translateProperty(schema.description),
      );
    }
    if (options.infoText) {
      this.infoButton = theme.getInfoButton(
        this.translateProperty(options.infoText),
      );
    }

    const range = /** @type {RangeInput} */ (
      document.createElement("tc-range-slider")
    );
    const readOnly = schema.readOnly || schema.readonly;
    const attrs = {
      min: slider.min,
      max: slider.max,
      ...(slider.round !== undefined && { round: slider.round }),
      ...(slider.step !== undefined && { step: slider.step }),
      ...(readOnly && { disabled: "true" }),
      "aria-label1": `${this.getTitle()}: minimum`,
      "aria-label2": `${this.getTitle()}: maximum`,
      "slider-width": "100%",
      "range-dragging": "false",
    };
    Object.entries(attrs).forEach(([key, value]) =>
      range.setAttribute(key, String(value)),
    );

    const wrapper = document.createElement("div");
    wrapper.className = "minmax-range";
    this.#labels = Array.from({ length: 4 }, () =>
      document.createElement("span"),
    );
    const values = document.createElement("div");
    values.className = "minmax-values";
    values.append(...this.#labels.slice(0, 2));
    const bounds = document.createElement("div");
    bounds.className = "minmax-bounds";
    bounds.append(...this.#labels.slice(2));
    wrapper.append(values, range, bounds);

    this.input = range;
    range.id = this.formname;
    this.control = theme.getFormControl(
      this.label,
      wrapper,
      this.description,
      this.infoButton,
    );
    if (readOnly) this.disable(true);

    range.addEventListener("change", (event) => {
      event.stopPropagation();
      if (
        this.#syncing ||
        readOnly ||
        this.#positions.some((position) => position === undefined)
      )
        return;
      const positions = [range.value1, range.value2];
      const [lower, upper] = positions;
      if (!Number.isFinite(lower) || !Number.isFinite(upper)) return;
      const previous = this.value;
      const minChanged = lower !== this.#positions[0];
      const maxChanged = upper !== this.#positions[1];
      this.#positions = positions;
      let min = minChanged ? slider.toValue(lower) : previous[minKey];
      let max = maxChanged ? slider.toValue(upper) : previous[maxKey];
      // A paired handle can still hold an off-grid raw value at the same position.
      if (min > max) {
        if (minChanged) min = max;
        else max = min;
      }
      this.value = { [minKey]: min, [maxKey]: max };
      this.#updateLabels(config);
      if (min === previous[minKey] && max === previous[maxKey]) return;
      // ToolCool also fires change on programmatic writes; mark only accepted moves.
      range.dispatchEvent(new Event("input", { bubbles: true }));
      this.onChange(true);
    });

    this.setValue(startVals);
    // ToolCool constructs its handles on connection, which can occur after the
    // parent object editor finishes building or when it moves between branches.
    if (range.shadowRoot) {
      this.#sliderObserver = new MutationObserver(() =>
        this.#syncInput(config),
      );
      this.#sliderObserver.observe(range.shadowRoot, { childList: true });
    }
    this.container.appendChild(this.control);
  }

  destroy() {
    this.#sliderObserver?.disconnect();
    this.label?.parentNode?.removeChild(this.label);
    this.description?.parentNode?.removeChild(this.description);
    this.input?.parentNode?.removeChild(this.input);
    super.destroy();
  }
}
