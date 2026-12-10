import {
  RED,
  BLUE,
  mountGlobeVectors,
  waitForGlobeVectors,
  clickOn,
  expectFills,
  switchTo,
} from "./globe-helpers.js";

/**
 * Tests that clicks on the globe select like in 2D: a click selects a feature,
 * a click on another replaces it, and a click on empty globe clears it, also a
 * selection made by id; the selection is still shown after a trip to 2D and
 * removed with its interaction.
 */
export const testGlobeClickSelection = () => {
  mountGlobeVectors([
    { id: "sel", condition: "click", style: { "fill-color": "red" } },
  ]);
  clickOn("a1");
  expectFills({ a1: RED, a2: BLUE });
  clickOn("a2");
  expectFills({ a1: BLUE, a2: RED });
  clickOn(null);
  expectFills({ a1: BLUE, a2: BLUE });

  // A selection by id is the same selection.
  cy.get("eox-map").then(($el) =>
    $el[0].selectInteractions.sel.highlightById(["a1"]),
  );
  expectFills({ a1: RED, a2: BLUE });
  clickOn("a2");
  expectFills({ a1: BLUE, a2: RED });
  clickOn(null);
  expectFills({ a1: BLUE, a2: BLUE });

  clickOn("a1");
  switchTo("EPSG:3857");
  switchTo("globe");
  waitForGlobeVectors();
  expectFills({ a1: RED, a2: BLUE });

  // Removing the interaction removes its highlight.
  cy.get("eox-map").then(($el) => $el[0].removeSelect("sel"));
  expectFills({ a1: BLUE, a2: BLUE });
  switchTo("EPSG:3857");
};
