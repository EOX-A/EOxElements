import { html } from "lit";

/**
 * @param {number} minimum
 * @param {number} maximum
 * @param {number} step
 * @param {number} min
 * @param {number} max
 * @param {number} [displayUnitMultiplier]
 */
function makeSchema(minimum, maximum, step, min, max, displayUnitMultiplier) {
  return {
    type: "object",
    properties: {
      range: {
        type: "object",
        title: "Value range",
        format: "minmax",
        options: { displayUnitMultiplier },
        properties: {
          min: { type: "number", default: min, minimum, step },
          max: { type: "number", default: max, maximum, step },
        },
      },
    },
  };
}

const form = () => cy.get("eox-jsonform");
const slider = () => form().shadow().find("tc-range-slider");
const handle = (index) => slider().shadow().find('[role="slider"]').eq(index);

export function exactMinMaxValuesTest() {
  const schema = makeSchema(0, 0.0006285, 0.00001, 0.000408, 0.000419);
  const onChange = cy.spy().as("rangeChange");
  cy.mount(
    html`<eox-jsonform .schema=${schema} @change=${onChange}></eox-jsonform>`,
  );

  form().should(([$form]) => {
    expect($form.value.range).to.deep.equal({ min: 0.000408, max: 0.000419 });
  });
  handle(1).should("have.attr", "aria-valuetext", "0.000419");

  // Deliberately move both handles beyond the old upper position.
  form().then(([$form]) => {
    $form.value = { range: { min: 0.000451, max: 0.000477 } };
  });
  handle(0).should("have.attr", "aria-valuetext", "0.000451");
  cy.get("@rangeChange").should((spy) => {
    expect(spy.lastCall.args[0].detail.range).to.deep.equal({
      min: 0.000451,
      max: 0.000477,
    });
    expect(spy.lastCall.args[0].isUser).to.equal(false);
  });

  handle(0).trigger("keydown", {
    eventConstructor: "KeyboardEvent",
    key: "ArrowRight",
  });
  form().should(([$form]) => {
    expect($form.value.range).to.deep.equal({ min: 0.00046, max: 0.000477 });
  });
  cy.get("@rangeChange").should((spy) =>
    expect(spy.lastCall.args[0].isUser).to.equal(true),
  );
}

export function scaledMinMaxLabelsTest() {
  const schema = makeSchema(0, 5.55e15, 1, 0, 3.7e15, 1e-14);
  cy.mount(html`<eox-jsonform .schema=${schema}></eox-jsonform>`);
  form().should(([$form]) => {
    expect($form.value.range).to.deep.equal({ min: 0, max: 3.7e15 });
  });
  slider().should("have.attr", "min", "0").and("have.attr", "max", "1000");
  handle(1).should("have.attr", "aria-valuetext", "37");
  form()
    .shadow()
    .find(".minmax-bounds > :last-child")
    .should("have.text", "55.5");

  handle(0).trigger("keydown", {
    eventConstructor: "KeyboardEvent",
    key: "ArrowRight",
  });
  form().should(([$form]) => {
    expect($form.value.range).to.deep.equal({ min: 5.55e12, max: 3.7e15 });
  });
  handle(0).should("have.attr", "aria-valuetext", "0.0555");

  slider()
    .shadow()
    .find("#range-slider")
    .then(([$track]) => {
      const { left, width, top } = $track.getBoundingClientRect();
      const knob = $track.querySelector('[role="slider"] .pointer-shape');
      const mouse = $track.ownerDocument.defaultView;
      const eventOptions = {
        bubbles: true,
        composed: true,
        clientY: top,
        clientX: left + width / 4,
      };
      knob.dispatchEvent(
        new mouse.MouseEvent("mousedown", {
          ...eventOptions,
          clientX: left + width / 1000,
        }),
      );
      $track.dispatchEvent(new mouse.MouseEvent("mousemove", eventOptions));
      $track.dispatchEvent(new mouse.MouseEvent("mouseup", eventOptions));
    });
  form().should(([$form]) => {
    expect($form.value.range).to.deep.equal({ min: 1.3875e15, max: 3.7e15 });
  });
  handle(0).should("have.attr", "aria-valuetext", "13.875");
}

export function offsetMinMaxGridTest() {
  const schema = makeSchema(0.005, 0.9, 0.1, 0.205, 0.655);
  cy.mount(html`<eox-jsonform .schema=${schema}></eox-jsonform>`);
  handle(0).should("have.attr", "aria-valuetext", "0.205");
  handle(0).trigger("keydown", {
    eventConstructor: "KeyboardEvent",
    key: "ArrowRight",
  });
  form().should(([$form]) => {
    expect($form.value.range).to.deep.equal({ min: 0.305, max: 0.655 });
  });
  handle(0).should("have.attr", "aria-valuetext", "0.305");
}

export function compactMinMaxLabelsTest() {
  const schema = makeSchema(-5.55e15, 5.55e15, 1, -3.7e15, 3.7e15);
  cy.mount(html`<eox-jsonform .schema=${schema}></eox-jsonform>`);
  form().then(([$form]) => {
    $form.style.inlineSize = "160px";
  });
  form()
    .shadow()
    .find(".minmax-range")
    .should(([$range]) => {
      const texts = (selector) =>
        [...$range.querySelectorAll(selector)].map(
          (label) => label.textContent,
        );
      expect(texts(".minmax-values > span")).to.deep.equal([
        "-3.7e+15",
        "3.7e+15",
      ]);
      expect(texts(".minmax-bounds > span")).to.deep.equal([
        "-5.55e+15",
        "5.55e+15",
      ]);
      expect($range.scrollWidth).to.be.at.most($range.clientWidth);
      expect($range.getBoundingClientRect().width).to.be.at.most(160);
    });
  form()
    .shadow()
    .find(".form-container")
    .should(([$container]) => {
      expect($container.scrollWidth).to.be.at.most($container.clientWidth);
    });
}
