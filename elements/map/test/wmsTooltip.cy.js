import "../src/main";
import {
  displayTooltipOnWMS,
  displayTooltipOnWMSFeatureWithoutXSS,
  displayTooltipOnWMSNullProperties,
} from "./cases/hover";

/**
 * Test suite for the EOX Map to load Tooltip when selecting a wms feature.
 */
describe("tooltip", () => {
  /**
   * Test case to display a WMS tooltip on a WMS layer
   */
  it("displays a WMS tooltip on a WMS layer", () => displayTooltipOnWMS());

  /**
   * Test case to safely render a WMS Feature response without DOM XSS
   */
  it("renders a WMS Feature tooltip safely without DOM XSS", () =>
    displayTooltipOnWMSFeatureWithoutXSS());

  /**
   * Test case to handle a WMS Feature response with null properties when coordinates are enabled
   */
  it("handles a WMS Feature tooltip with null properties", () =>
    displayTooltipOnWMSNullProperties());
});
