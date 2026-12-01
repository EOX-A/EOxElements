import {
  mountGlobeVectors,
  clickOn,
  pointerState,
  expectFramed,
  switchTo,
} from "./globe-helpers.js";

/**
 * Tests that panning in on click and fitting features by id zoom the globe to
 * them, as in 2D, and that a drag on the globe stops the zoom.
 */
export const testGlobeFitSelection = () => {
  mountGlobeVectors([{ id: "sel", condition: "click", panIn: true }]);
  // Also before the hidden 2D map has loaded the features.
  clickOn("a1");
  expectFramed(5);

  cy.get("eox-map").then(($el) =>
    $el[0].selectInteractions.sel.highlightById(["a2"], {
      duration: 300,
      padding: [20, 20, 20, 20],
    }),
  );
  expectFramed(15);

  cy.get("eox-map").then(($el) => {
    $el[0].selectInteractions.sel.highlightById(["a1"], { duration: 5000 });
    expect($el[0].map.getView().getAnimating(), "zoom started").to.equal(true);
    const { events } = $el[0].globe.renderer;
    events.dispatch(events.ldown, pointerState($el[0], null));
  });
  cy.get("eox-map").should(($el) =>
    expect($el[0].map.getView().getAnimating(), "zoom stopped").to.equal(false),
  );
  switchTo("EPSG:3857");
};
