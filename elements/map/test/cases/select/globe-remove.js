import {
  RED,
  BLUE,
  mountGlobeVectors,
  clickOn,
  expectFills,
  switchTo,
} from "./globe-helpers.js";

/**
 * Tests that removing a select interaction removes its highlight from the globe.
 */
export const testGlobeSelectRemove = () => {
  mountGlobeVectors([
    { id: "sel", condition: "click", style: { "fill-color": "red" } },
  ]);
  clickOn("a1");
  expectFills({ a1: RED, a2: BLUE });
  cy.get("eox-map").then(($el) => $el[0].removeSelect("sel"));
  expectFills({ a1: BLUE, a2: BLUE });
  switchTo("EPSG:3857");
};
