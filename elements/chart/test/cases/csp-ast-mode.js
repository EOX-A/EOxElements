import { TEST_SELECTORS, TEST_VALUES } from "../../src/enums";

const { chart, vegaContainer, vegaCanvas } = TEST_SELECTORS;
const { chartHeight } = TEST_VALUES;

/**
 * Vega-Lite spec using calculate, filter, and condition expressions.
 */
const expressionSpec = {
  $schema: "https://vega.github.io/schema/vega-lite/v5.json",
  description: "Bar chart with expressions for CSP AST mode verification.",
  data: {
    values: [
      { a: "A", b: 20 },
      { a: "B", b: 55 },
      { a: "C", b: 80 },
    ],
  },
  transform: [
    { calculate: "datum.b * 2", as: "b2" },
    { filter: "datum.b > 30" },
  ],
  mark: "bar",
  encoding: {
    x: { field: "a", type: "ordinal" },
    y: { field: "b2", type: "quantitative" },
    color: {
      condition: { test: "datum.b > 60", value: "red" },
      value: "steelblue",
    },
  },
};

/**
 * Test to verify that eox-chart renders specs with expressions using vega-interpreter
 * (`ast: true` by default) without calling `Function`, and that `opt.ast = false`
 * can still override the default.
 */
const cspAstModeTest = () => {
  cy.window().then((win) => {
    const functionSpy = cy.spy(win, "Function");
    let firstView = null;

    cy.get(chart).and(($el) => {
      const eoxChart = $el[0];
      eoxChart.spec = expressionSpec;
    });

    cy.get(chart).should(($el) => {
      expect($el[0]._vegaView).to.exist;
      firstView = $el[0]._vegaView;
    });

    cy.get(chart)
      .shadow()
      .within(() => {
        cy.get(vegaContainer);
        cy.get(vegaCanvas).invoke("outerHeight").should("eq", chartHeight);
      });

    cy.then(() => {
      expect(functionSpy).to.not.be.called;
      const data = firstView.data("source_0");
      expect(data).to.have.length(2);
      expect(data.map((d) => ({ a: d.a, b2: d.b2 }))).to.deep.equal([
        { a: "B", b2: 110 },
        { a: "C", b2: 160 },
      ]);
    });

    cy.get(chart).and(($el) => {
      functionSpy.resetHistory();
      const eoxChart = $el[0];
      eoxChart.opt = { ast: false };
      eoxChart.spec = { ...expressionSpec };
    });

    cy.get(chart).should(($el) => {
      expect($el[0]._vegaView).to.exist;
      expect($el[0]._vegaView).to.not.equal(firstView);
    });

    cy.get(chart)
      .shadow()
      .within(() => {
        cy.get(vegaContainer);
        cy.get(vegaCanvas).invoke("outerHeight").should("eq", chartHeight);
      });

    cy.then(() => {
      expect(functionSpy).to.be.called;
    });
  });
};

export default cspAstModeTest;
