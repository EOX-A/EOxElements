import {
  mountGlobeVectors,
  clickOn,
  pointerState,
  expectFramed,
  switchTo,
  polygonFeature,
  entityNamed,
} from "./globe-helpers.js";

/**
 * Tests that panning in on click and fitting features by id zoom the globe to
 * them, as in 2D, also instantly without a duration, and that a drag on the
 * globe stops the zoom.
 */
export const testGlobeFitSelection = () => {
  mountGlobeVectors([{ id: "sel", condition: "click", panIn: true }]);
  // Also before the hidden 2D map has loaded the features.
  clickOn("a1");
  expectFramed(5);
  // The pan in animates for 750 ms and may still run once framed.
  cy.get("eox-map").should(($el) =>
    expect($el[0].map.getView().getAnimating(), "pan in done").to.equal(false),
  );

  cy.get("eox-map").then(($el) => {
    $el[0].selectInteractions.sel.highlightById(["a2"], {
      padding: [20, 20, 20, 20],
    });
    // As `view.fit`, instant without a duration.
    expect($el[0].map.getView().getAnimating(), "zoom done").to.equal(false);
  });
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

/**
 * Tests that fitting features by id zooms the globe to them also when their
 * source url changed in globe mode, where the hidden 2D map loads nothing.
 */
export const testGlobeFitAfterUrlChange = () => {
  mountGlobeVectors([{ id: "sel", condition: "click" }]);
  cy.intercept("**/globe-select-moved.json", {
    body: { type: "FeatureCollection", features: [polygonFeature("a3", 25)] },
  });
  cy.get("eox-map").then(($el) => {
    const [layer] = $el[0].layers;
    $el[0].layers = [
      {
        ...layer,
        source: { ...layer.source, url: "/globe-select-moved.json" },
      },
    ];
  });
  cy.get("eox-map").should(
    ($el) => expect(entityNamed($el[0], "a3"), "globe vectors").to.exist,
  );

  cy.get("eox-map").then(($el) => {
    const source = $el[0].getLayerById("vectors").getSource();
    // A precondition, so the fit cannot use the 2D features.
    expect(
      source.getFeatureById("a3"),
      "the hidden 2D source stays empty",
    ).to.equal(null);
    $el[0].selectInteractions.sel.highlightById(["a3"], { duration: 300 });
  });
  expectFramed(25);
  switchTo("EPSG:3857");
};
