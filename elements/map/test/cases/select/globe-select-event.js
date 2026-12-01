import {
  mountGlobeVectors,
  waitForGlobeVectors,
  clickOn,
  moveTo,
  switchTo,
} from "./globe-helpers.js";

/**
 * Tests that the globe fires the same `select` events as 2D: with the layer's
 * own feature, also without a tooltip, and as user activity only on click.
 */
export const testGlobeSelectEvent = () => {
  // Starts in 2D, so the layer's own features are loaded.
  mountGlobeVectors(
    [
      { id: "sel", condition: "click", tooltip: false },
      { id: "hover", condition: "pointermove" },
    ],
    "EPSG:3857",
  );
  cy.get("eox-map").should(($el) =>
    expect(
      $el[0].map.getAllLayers()[0].getSource().getFeatures(),
    ).to.have.length(2),
  );
  /** @type {any[]} */
  const selects = [];
  let activities = 0;
  cy.get("eox-map").then(($el) => {
    $el[0].addEventListener("select", (/** @type {any} */ event) =>
      selects.push(event.detail),
    );
    $el[0].addEventListener("eox:activity", () => activities++);
  });
  switchTo("globe");
  waitForGlobeVectors();

  clickOn("a1");
  cy.get("eox-map").should(($el) => {
    const source = $el[0].map.getAllLayers()[0].getSource();
    expect(selects.at(-1).id).to.equal("sel");
    expect(selects.at(-1).feature).to.equal(source.getFeatureById("a1"));
    expect(activities, "a click is user activity").to.equal(1);
  });
  moveTo("a2");
  cy.get("eox-map").should(($el) => {
    const source = $el[0].map.getAllLayers()[0].getSource();
    expect(selects.at(-1).id).to.equal("hover");
    expect(selects.at(-1).feature).to.equal(source.getFeatureById("a2"));
    expect(activities, "hovering is no user activity").to.equal(1);
  });
  switchTo("EPSG:3857");
};
