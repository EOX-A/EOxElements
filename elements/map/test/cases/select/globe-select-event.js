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
      $el[0].getLayerById("vectors").getSource().getFeatures(),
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

  /**
   * @param {string} id - The interaction that fired.
   * @param {string} fid - Its feature.
   * @param {number} userActivities - `eox:activity` events so far.
   */
  const expectSelect = (id, fid, userActivities) =>
    cy.get("eox-map").should(($el) => {
      const source = $el[0].getLayerById("vectors").getSource();
      expect(selects.at(-1).id).to.equal(id);
      expect(selects.at(-1).feature).to.equal(source.getFeatureById(fid));
      expect(activities, "user activity").to.equal(userActivities);
    });

  clickOn("a1");
  expectSelect("sel", "a1", 1);
  // Hovering is no user activity.
  moveTo("a2");
  expectSelect("hover", "a2", 1);
  switchTo("EPSG:3857");
};
