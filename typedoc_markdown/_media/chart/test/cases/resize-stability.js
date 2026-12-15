import { TEST_SELECTORS, TEST_VALUES } from "../../src/enums";

const { chart, vegaCanvas } = TEST_SELECTORS;
const { chartHeight, chartSpec } = TEST_VALUES;

/**
 * Verifies that container resizes do not broadcast synthetic global window resize
 * events and ignore subpixel jitter when integer client dimensions do not change.
 */
const resizeStabilityTest = () => {
  let windowResizeCount = 0;
  let onWindowResize;

  cy.window().then((win) => {
    onWindowResize = () => {
      windowResizeCount += 1;
    };
    win.addEventListener("resize", onWindowResize);
  });

  cy.get(chart).and(($el) => {
    const eoxChart = $el[0];
    eoxChart.opt = { actions: true };
    eoxChart.spec = chartSpec;
  });

  cy.get(chart)
    .shadow()
    .within(() => {
      cy.get(vegaCanvas).invoke("outerHeight").should("eq", chartHeight);
      cy.get("summary svg").invoke("outerWidth").should("eq", 14);
    });

  // Subpixel resize that rounds to the same integer clientWidth/clientHeight
  cy.get(chart).then(([eoxChart]) => {
    const resizeSpy = cy.spy(eoxChart._vegaView, "resize").as("vegaResizeSpy");
    eoxChart.style.width = `${chartHeight + 0.2}px`;
    eoxChart.style.height = `${chartHeight + 0.2}px`;
    return new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    }).then(() => resizeSpy);
  });

  cy.get("@vegaResizeSpy").should("not.have.been.called");

  // Genuine integer dimension change resizes canvas without synthetic window resize
  cy.get(chart).invoke("attr", "style", "width: 420px; height: 360px;");

  cy.get(chart)
    .shadow()
    .within(() => {
      cy.get(vegaCanvas).invoke("outerHeight").should("eq", 360);
      cy.get(vegaCanvas).should("have.css", "display", "block");
    });

  cy.window().then((win) => {
    if (onWindowResize) {
      win.removeEventListener("resize", onWindowResize);
    }
    expect(windowResizeCount).to.eq(0);
  });
};

export default resizeStabilityTest;
