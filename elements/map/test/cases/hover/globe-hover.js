import {
  RED,
  BLUE,
  GREEN,
  mountGlobeVectors,
  clickOn,
  moveTo,
  expectFills,
  switchTo,
} from "../select/globe-helpers.js";

/**
 * Tests that hovering the globe highlights like in 2D: the highlight follows
 * the pointer, clears when it leaves the feature or the globe, and gives way
 * to the click selection again.
 */
export const testGlobeHoverSelection = () => {
  mountGlobeVectors([
    { id: "sel", condition: "click", style: { "fill-color": "red" } },
    {
      id: "hover",
      condition: "pointermove",
      style: { "fill-color": "#00ff00" },
    },
  ]);
  moveTo("a1");
  expectFills({ a1: GREEN, a2: BLUE });
  moveTo("a2");
  expectFills({ a1: BLUE, a2: GREEN });
  moveTo(null);
  expectFills({ a1: BLUE, a2: BLUE });

  moveTo("a1");
  cy.get("eox-map").shadow().find("#globe").trigger("pointerleave");
  expectFills({ a1: BLUE, a2: BLUE });

  // Hovering a clicked feature shows the hover style, then the click style again.
  clickOn("a2");
  moveTo("a2");
  expectFills({ a1: BLUE, a2: GREEN });
  moveTo(null);
  expectFills({ a1: BLUE, a2: RED });
  switchTo("EPSG:3857");
};

/**
 * Tests that the style of a custom select `layer` highlights on the globe, as in 2D.
 */
export const testGlobeHoverLayerStyle = () => {
  mountGlobeVectors([
    {
      id: "hover",
      condition: "pointermove",
      layer: {
        type: "Vector",
        properties: { id: "hoverLayer" },
        source: { type: "Vector" },
        style: { "fill-color": "#00ff00" },
      },
    },
  ]);
  moveTo("a1");
  expectFills({ a1: GREEN, a2: BLUE });
  moveTo(null);
  expectFills({ a1: BLUE, a2: BLUE });
  switchTo("EPSG:3857");
};
