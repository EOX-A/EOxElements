import { html } from "lit";
import { LonLat } from "@openglobus/og";

export const RED = [1, 0, 0, 1];
export const BLUE = [0, 0, 1, 1];
export const GREEN = [0, 1, 0, 1];

/**
 * Mounts a map with the blue polygons `a1` and `a2` and the given select
 * interactions, and waits for the globe vectors in globe mode.
 *
 * @param {object[]} interactionOptions - Options of the select interactions.
 * @param {string} [projection]
 * @param {number} [delay] - Delays the data, so the globe vectors do not exist yet.
 */
export const mountGlobeVectors = (
  interactionOptions,
  projection = "globe",
  delay = 0,
) => {
  cy.intercept("**/globe-select.json", {
    delay,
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
            url: "/globe-select.json",
            format: "GeoJSON",
          },
          style: { "fill-color": "blue" },
          interactions: interactionOptions.map((options) => ({
            type: "select",
            options,
          })),
        },
      ]}
      .projection=${projection}
    ></eox-map>`,
  );
  if (projection === "globe" && !delay) waitForGlobeVectors();
};

/** Waits until the globe draws the vectors. */
export const waitForGlobeVectors = () =>
  cy
    .get("eox-map")
    .should(
      ($el) => expect(entityNamed($el[0], "a2"), "globe vectors").to.exist,
    );

/**
 * The feature og last reported under the pointer, per mounted map.
 * @type {WeakMap<HTMLElement, string | null>}
 */
const hovered = new WeakMap();

/**
 * Clicks the globe as og reports it: the press, then on release the click
 * (on the picked entity's layer, then on the globe) and the release.
 *
 * @param {string | null} name - The feature under the pointer, or `null` for empty globe.
 */
export const clickOn = (name) =>
  cy.get("eox-map").then(($el) => {
    dispatchGlobePointer($el[0], "ldown", null);
    dispatchGlobePointer($el[0], "lclick", name);
    dispatchGlobePointer($el[0], "lup", null);
  });

/**
 * Moves the pointer as og reports it: leave and enter when the picked feature
 * changes, then the move on the entity's layer and on the globe.
 *
 * @param {string | null} name - The feature under the pointer, or `null` for empty globe.
 */
export const moveTo = (name) =>
  cy.get("eox-map").then(($el) => {
    const previous = hovered.get($el[0]) ?? null;
    if (previous !== name) {
      if (previous) dispatchLayerEvent($el[0], "mouseleave", previous);
      if (name) dispatchLayerEvent($el[0], "mouseenter", name);
      hovered.set($el[0], name);
    }
    dispatchGlobePointer($el[0], "mousemove", name);
  });

/**
 * @param {any} eoxMap
 * @param {string} type - og event name.
 * @param {string | null} name
 */
const dispatchGlobePointer = (eoxMap, type, name) => {
  if (name) dispatchLayerEvent(eoxMap, type, name);
  const { events } = eoxMap.globe.renderer;
  events.dispatch(events[type], pointerState(eoxMap, name));
};

/**
 * @param {any} eoxMap
 * @param {string} type - og event name.
 * @param {string} name
 */
const dispatchLayerEvent = (eoxMap, type, name) => {
  const { events } = eoxMap.globe.planet.getLayerByName("vectors");
  events.dispatch(events[type], pointerState(eoxMap, name));
};

/**
 * og's mouse state for a pointer over a feature or empty globe.
 *
 * @param {any} eoxMap
 * @param {string | null} name
 */
export const pointerState = (eoxMap, name) => ({
  pos: { x: 10, y: 10 },
  pickingObject: name ? entityNamed(eoxMap, name) : null,
});

/** @param {Record<string, number[]>} fills - Expected fill per feature name. */
export const expectFills = (fills) =>
  cy
    .get("eox-map")
    .should(($el) =>
      Object.entries(fills).forEach(([name, color]) =>
        expectFill($el[0], name, color),
      ),
    );

/**
 * Asserts the globe shows a whole test polygon, large enough to be zoomed to it.
 *
 * @param {number} lon - Western edge of the polygon, as in `polygonFeature`.
 */
export const expectFramed = (lon) =>
  cy.get("eox-map").should(($el) => {
    const { camera, ellipsoid } = /** @type {any} */ ($el[0]).globe.planet;
    const corners = [
      [lon, 46],
      [lon + 5, 46],
      [lon + 5, 49],
      [lon, 49],
    ].map(([x, y]) =>
      camera.project3v(ellipsoid.lonLatToCartesian(new LonLat(x, y))),
    );
    // Without padding, the fit puts the feature's edges on the view border.
    const edge = 2;
    corners.forEach(({ x, y }) => {
      expect(x, "inside the view").to.be.within(-edge, camera.width + edge);
      expect(y, "inside the view").to.be.within(-edge, camera.height + edge);
    });
    const xs = corners.map(({ x }) => x);
    expect(
      (Math.max(...xs) - Math.min(...xs)) / camera.width,
      "zoomed to the feature",
    ).to.be.greaterThan(0.3);
  });

/** @param {string} projection - Switches the map between globe and 2D. */
export const switchTo = (projection) => {
  cy.get("eox-map").then(($el) => {
    $el[0].projection = projection;
  });
  cy.get("eox-map").should(($el) =>
    expect($el[0].globeEnabled).to.equal(projection === "globe"),
  );
};

/**
 * A GeoJSON polygon feature with its name as id.
 *
 * @param {string} name
 * @param {number} lon - Western edge.
 */
export const polygonFeature = (name, lon) => ({
  type: "Feature",
  id: name,
  properties: { name },
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [lon, 46],
        [lon + 5, 46],
        [lon + 5, 49],
        [lon, 49],
        [lon, 46],
      ],
    ],
  },
});

/**
 * The globe entity of the feature with this name.
 *
 * @param {any} eoxMap
 * @param {string} name
 */
export const entityNamed = (eoxMap, name) =>
  eoxMap.globe.planet
    .getLayerByName("vectors")
    ?.getEntities?.()
    .find((/** @type {any} */ entity) => entity.properties?.name === name);

/**
 * Asserts the fill colour the globe draws for a feature.
 *
 * @param {any} eoxMap
 * @param {string} name
 * @param {number[]} color - RGBA in 0..1.
 */
export const expectFill = (eoxMap, name, color) => {
  const entity = entityNamed(eoxMap, name);
  expect(entity, name).to.exist;
  const fill = entity.geometry._style.fillColor.toArray();
  color.forEach((value, i) => expect(fill[i], name).to.be.closeTo(value, 0.01));
};
