import { html } from "lit";
import { Vector } from "@openglobus/og";
import {
  RED,
  BLUE,
  moveTo,
  polygonFeature,
  expectFill,
  switchTo,
} from "./globe-helpers.js";

/**
 * Tests that features highlighted by id, as from a list, get the select style
 * on the globe as in 2D: also when highlighted before the data arrives, while
 * the cursor passes over them, and until the highlight is cleared.
 */
export const testGlobeHighlightById = () => {
  cy.intercept("**/globe-highlight.json", {
    // Lets the test highlight before the globe vectors exist.
    delay: 300,
    body: {
      type: "FeatureCollection",
      features: [polygonFeature("a1", 5), polygonFeature("a2", 15)],
    },
  });
  cy.mount(
    html`<eox-map
      .layers=${[
        {
          type: "Vector",
          properties: { id: "vectors" },
          source: {
            type: "Vector",
            url: "/globe-highlight.json",
            format: "GeoJSON",
          },
          style: { "fill-color": "blue" },
          interactions: [
            {
              type: "select",
              options: {
                id: "list",
                condition: "click",
                style: { "fill-color": "red" },
              },
            },
          ],
        },
      ]}
      .projection=${"globe"}
    ></eox-map>`,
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

  // The cursor passing over a highlighted feature keeps its highlight.
  moveTo("a1");
  moveTo(null);
  cy.get("eox-map").should(($el) => expectFill($el[0], "a1", RED));

  cy.get("eox-map").then(($el) =>
    $el[0].selectInteractions.list.highlightById([]),
  );
  cy.get("eox-map").should(($el) => expectFill($el[0], "a1", BLUE));
  switchTo("EPSG:3857");
};
