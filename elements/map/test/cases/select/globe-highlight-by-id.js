import { Vector } from "@openglobus/og";
import {
  RED,
  BLUE,
  mountGlobeVectors,
  expectFill,
  switchTo,
} from "./globe-helpers.js";

/**
 * Tests that features highlighted by id, as from a list, get the select style
 * on the globe as in 2D: also when highlighted before the data arrives or
 * with the interaction inactive, and until the highlight is cleared.
 */
export const testGlobeHighlightById = () => {
  mountGlobeVectors(
    [{ id: "list", condition: "click", style: { "fill-color": "red" } }],
    "globe",
    300,
  );
  cy.get("eox-map").should(($el) => expect($el[0].globe).to.exist);

  cy.get("eox-map").then(($el) => {
    // Precondition: the GeoJSON is still loading.
    expect(
      /** @type {any} */ ($el[0]).globe.planet.getLayerByName("vectors"),
    ).not.to.be.instanceOf(Vector);
    $el[0].selectInteractions.list.highlightById(["a1"]);
  });
  cy.get("eox-map").should(($el) => {
    expectFill($el[0], "a1", RED);
    expectFill($el[0], "a2", BLUE);
  });

  // As in 2D, a deactivated interaction still shows what is highlighted by id.
  cy.get("eox-map").then(($el) => {
    $el[0].selectInteractions.list.setActive(false);
    $el[0].selectInteractions.list.highlightById(["a2"]);
  });
  cy.get("eox-map").should(($el) => {
    expectFill($el[0], "a1", BLUE);
    expectFill($el[0], "a2", RED);
  });

  cy.get("eox-map").then(($el) =>
    $el[0].selectInteractions.list.highlightById([]),
  );
  cy.get("eox-map").should(($el) => expectFill($el[0], "a2", BLUE));
  switchTo("EPSG:3857");
};
