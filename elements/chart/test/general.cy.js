// Importing necessary modules, test cases, and enums
import "../src/main";
import {
  loadChartTest,
  setDataValuesTest,
  clickChartTest,
  autoResizeTest,
  resizeStabilityTest,
  base64LargeSpecTest,
  cspAstModeTest,
} from "./cases";
import { TEST_SELECTORS, TEST_VALUES } from "../src/enums";

// Destructuring TEST_SELECTORS object
const { chart } = TEST_SELECTORS;

// Destructuring TEST_VALUES object
const { chartHeight } = TEST_VALUES;

// Test suite for Chart
describe("Chart", () => {
  // Setting up the environment before each test
  beforeEach(() => {
    // Mounting eox-chart element
    cy.mount(
      `<eox-chart style="width: ${chartHeight}px; height: ${chartHeight}px"></eox-chart>`,
    ).as(chart);
  });

  // Test case to ensure the chart component loads successfully
  it("loads the chart", () => loadChartTest());

  it("allows setting data values asynchronously", () => setDataValuesTest());

  it("triggers an click:item event", () => clickChartTest());

  it("auto-resizes when container size changes", () => autoResizeTest());

  it("resizes without dispatching synthetic window resize events or subpixel loops", () =>
    resizeStabilityTest());

  it("encodes and decodes large chart specs without call stack overflow", () =>
    base64LargeSpecTest());

  it("renders expressions in CSP-safe AST mode by default and allows opt.ast override", () =>
    cspAstModeTest());
});
