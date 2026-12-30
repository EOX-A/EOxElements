import { html } from "lit";
import wmsLayer from "../../fixtures/imageWmsLayer.json";
import { simulateEvent } from "../../utils/events";

/**
 * Tests to display tooltip on hover
 */
const displayTooltipOnWMS = () => {
  cy.intercept(/^.*REQUEST=GetMap.*$/, {
    fixture: "./map/test/fixtures/tiles/wms/wms0.png",
  });
  cy.intercept(/^.*REQUEST=GetFeatureInfo.*$/, {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        id: "states.25",
        properties: {
          foo: "bar",
          baz: "boo",
        },
      },
    ],
  });
  cy.mount(
    html`<eox-map
      .layers=${wmsLayer}
      .zoom=${4}
      .center=${[-10997148, 4569099]}
    >
      <eox-map-tooltip></eox-map-tooltip>
    </eox-map>`,
  ).as("eox-map");
  cy.get("eox-map").and(($el) => {
    const eoxMap = $el[0];

    eoxMap.map.on("loadend", () => {
      simulateEvent(eoxMap.map, "click", 120, -140);
    });
  });
  cy.get("eox-map")
    .shadow()
    .within(() => {
      cy.get("eox-map-tooltip").should("exist");
      cy.get("eox-map-tooltip")
        .shadow()
        .within(() => {
          cy.get("ul").should("exist");
          cy.get("ul").children().should("have.length", 4);
        });
    });
};

/**
 * Verifies that a WMS GetFeatureInfo GeoJSON Feature response with HTML/XSS
 * strings in properties renders safely as text without injecting DOM nodes
 * or executing scripts.
 */
export const displayTooltipOnWMSFeatureWithoutXSS = () => {
  const xssPayload =
    "<img src=data:, onerror='window.__eoxWmsTooltipXss = true'>";

  cy.window().then((win) => {
    delete win.__eoxWmsTooltipXss;
  });

  cy.intercept(/^.*REQUEST=GetMap.*$/, {
    fixture: "./map/test/fixtures/tiles/wms/wms0.png",
  });
  cy.intercept(/^.*REQUEST=GetFeatureInfo.*$/, {
    type: "Feature",
    id: "states.25",
    properties: {
      name: xssPayload,
    },
  }).as("getFeatureInfo");

  cy.mount(
    html`<eox-map
      .layers=${wmsLayer}
      .zoom=${4}
      .center=${[-10997148, 4569099]}
    >
      <eox-map-tooltip></eox-map-tooltip>
    </eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").and(($el) => {
    const eoxMap = $el[0];

    eoxMap.map.on("loadend", () => {
      simulateEvent(eoxMap.map, "click", 120, -140);
    });
  });

  cy.wait("@getFeatureInfo");

  cy.get("eox-map")
    .shadow()
    .within(() => {
      cy.get("eox-map-tooltip")
        .should("exist")
        .and(($tooltip) => {
          expect($tooltip[0].children.length).to.equal(0);
          expect($tooltip[0].querySelector("img, pre")).to.equal(null);
        });
      cy.get("eox-map-tooltip")
        .shadow()
        .within(() => {
          cy.get("ul").should("exist").and("contain.text", xssPayload);
          cy.get("ul").children().should("have.length", 3);
          cy.get("img, pre").should("not.exist");
        });
    });

  cy.window().should((win) => {
    expect(win.__eoxWmsTooltipXss).to.equal(undefined);
  });
};

/**
 * Verifies that a WMS GetFeatureInfo GeoJSON Feature response with null
 * properties does not throw when coordinates are enabled.
 */
export const displayTooltipOnWMSNullProperties = () => {
  cy.intercept(/^.*REQUEST=GetMap.*$/, {
    fixture: "./map/test/fixtures/tiles/wms/wms0.png",
  });
  cy.intercept(/^.*REQUEST=GetFeatureInfo.*$/, {
    type: "Feature",
    id: "states.25",
    properties: null,
  }).as("getFeatureInfoNull");

  cy.mount(
    html`<eox-map
      .layers=${wmsLayer}
      .zoom=${4}
      .center=${[-10997148, 4569099]}
    >
      <eox-map-tooltip></eox-map-tooltip>
    </eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").and(($el) => {
    const eoxMap = $el[0];

    eoxMap.map.on("loadend", () => {
      simulateEvent(eoxMap.map, "click", 120, -140);
    });
  });

  cy.wait("@getFeatureInfoNull");

  cy.get("eox-map")
    .shadow()
    .within(() => {
      cy.get("eox-map-tooltip")
        .shadow()
        .within(() => {
          cy.get("ul").should("exist");
          cy.get("ul").children().should("have.length", 2);
        });
    });
};

export default displayTooltipOnWMS;
