import { html } from "lit";
import { LonLat, Extent, mercator, Entity, Vector } from "@openglobus/og";
import {
  pickGeoTIFFValues,
  bandValuesToProperties,
  parseFeatureInfoResponse,
  highlightGlobeEntity,
  resetGlobeEntity,
} from "../../../src/plugins/globe/select.js";

/**
 * Creates a fake globe with one rendered segment, and a fake GeoTIFF layer
 * whose raster cache holds a 2x2 tile with 2 bands.
 *
 * @param {"EPSG:3857" | "EPSG:4326"} projection - The segment projection.
 * @param {number | null} [nodata] - The nodata value of the layer.
 */
const createFakeGlobe = (projection, nodata = null) => {
  const extentLonLat = new Extent(new LonLat(0, 0), new LonLat(10, 10));
  const segment = {
    tileZoom: 3,
    tileX: 4,
    tileY: 2,
    _projection: { code: projection },
    _extentLonLat: extentLonLat,
    _extent:
      projection === "EPSG:3857"
        ? new Extent(
            mercator.forward(new LonLat(0, 0)),
            mercator.forward(new LonLat(10, 10)),
          )
        : extentLonLat,
  };
  const globe = /** @type {any} */ ({
    planet: { quadTreeStrategy: { _renderedNodes: [{ segment }] } },
  });
  const geoTIFFLayer = {
    nodata,
    _rasterCache: new Map([
      [
        "3_4_2",
        {
          width: 2,
          height: 2,
          // pixel order: top-left, top-right, bottom-left, bottom-right
          rasters: [
            new Float32Array([1, 2, 3, NaN]),
            new Float32Array([10, 20, 30, 40]),
          ],
        },
      ],
    ]),
  };
  return { globe, geoTIFFLayer };
};

/**
 * Tests the globe select helpers: GeoTIFF pixel lookup, band property mapping
 * and GetFeatureInfo response parsing.
 */
export const testGlobeSelect = () => {
  ["EPSG:3857", "EPSG:4326"].forEach((projection) => {
    const { globe, geoTIFFLayer } = createFakeGlobe(
      /** @type {any} */ (projection),
    );
    // top-left / top-right / bottom-left pixel
    expect(
      pickGeoTIFFValues(globe, geoTIFFLayer, new LonLat(2, 9)),
    ).to.deep.equal([1, 10]);
    expect(
      pickGeoTIFFValues(globe, geoTIFFLayer, new LonLat(8, 9)),
    ).to.deep.equal([2, 20]);
    expect(
      pickGeoTIFFValues(globe, geoTIFFLayer, new LonLat(2, 1)),
    ).to.deep.equal([3, 30]);
    // NaN (masked) pixel
    expect(pickGeoTIFFValues(globe, geoTIFFLayer, new LonLat(8, 1))).to.equal(
      null,
    );
    // outside of any rendered segment
    expect(pickGeoTIFFValues(globe, geoTIFFLayer, new LonLat(50, 50))).to.equal(
      null,
    );
  });

  // nodata value
  const { globe, geoTIFFLayer } = createFakeGlobe("EPSG:4326", 2);
  expect(pickGeoTIFFValues(globe, geoTIFFLayer, new LonLat(8, 9))).to.equal(
    null,
  );
  // tile not loaded yet
  geoTIFFLayer._rasterCache.clear();
  expect(pickGeoTIFFValues(globe, geoTIFFLayer, new LonLat(2, 9))).to.equal(
    null,
  );

  // band values to tooltip properties
  expect(bandValuesToProperties([1, 0, 3])).to.deep.equal({
    band1: 1,
    band2: 0,
    band3: 3,
  });
  expect(bandValuesToProperties([0, 0])).to.equal(null);
  expect(bandValuesToProperties(null)).to.equal(null);

  // GetFeatureInfo responses
  expect(
    parseFeatureInfoResponse(
      JSON.stringify({
        type: "FeatureCollection",
        features: [{ type: "Feature", properties: { name: "Texas" } }],
      }),
    ),
  ).to.deep.equal({ name: "Texas" });
  expect(
    parseFeatureInfoResponse(
      JSON.stringify({ type: "Feature", properties: { name: "Ohio" } }),
    ),
  ).to.deep.equal({ name: "Ohio" });
  expect(
    parseFeatureInfoResponse(
      JSON.stringify({ type: "FeatureCollection", features: [] }),
    ),
  ).to.equal(null);
  expect(parseFeatureInfoResponse("<html>error</html>")).to.equal(null);
};

/**
 * Tests that the select interaction `style` is applied to a globe vector entity
 * and that the original style is restored afterwards.
 */
export const testGlobeSelectStyle = () => {
  const entity = /** @type {any} */ (
    new Entity({
      properties: { name: "test" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [0, 0],
            [10, 0],
            [10, 10],
            [0, 0],
          ],
        ],
        style: { lineColor: "blue", lineWidth: 1, fillColor: "white" },
      },
    })
  );
  const { geometry } = entity;
  const original = {
    lineColor: geometry._style.lineColor.toArray(),
    lineWidth: geometry._style.lineWidth,
    fillColor: geometry._style.fillColor.toArray(),
  };

  highlightGlobeEntity(entity, {
    "stroke-color": "red",
    "stroke-width": ["case", ["==", ["get", "name"], "test"], 3, 1],
  });
  expect(geometry._style.lineColor.toArray()).to.deep.equal([1, 0, 0, 1]);
  expect(geometry._style.lineWidth).to.equal(3);
  // keys not set by the select style are kept
  expect(geometry._style.fillColor.toArray()).to.deep.equal(original.fillColor);

  resetGlobeEntity(entity);
  expect(geometry._style.lineColor.toArray()).to.deep.equal(original.lineColor);
  expect(geometry._style.lineWidth).to.equal(original.lineWidth);
};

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
};

/**
 * Tests that clicks on the globe select like in 2D: a click selects a feature,
 * a click on another replaces it, and a click on empty globe clears it, also a
 * selection made by id; the selection is still shown after a trip to 2D.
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
  switchTo("EPSG:3857");
};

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

/**
 * Tests that removing a select interaction removes its highlight from the globe.
 */
export const testGlobeSelectRemove = () => {
  mountGlobeVectors([
    { id: "sel", condition: "click", style: { "fill-color": "red" } },
  ]);
  clickOn("a1");
  expectFills({ a1: RED, a2: BLUE });
  cy.get("eox-map").then(($el) => $el[0].removeSelect("sel"));
  expectFills({ a1: BLUE, a2: BLUE });
  switchTo("EPSG:3857");
};

const RED = [1, 0, 0, 1];
const BLUE = [0, 0, 1, 1];
const GREEN = [0, 1, 0, 1];

/**
 * Mounts a map with the blue polygons `a1` and `a2` and the given select
 * interactions, and waits for the globe vectors in globe mode.
 *
 * @param {object[]} interactionOptions - Options of the select interactions.
 * @param {string} [projection]
 */
const mountGlobeVectors = (interactionOptions, projection = "globe") => {
  hovered = null;
  cy.intercept("**/globe-select.json", {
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
  if (projection === "globe") waitForGlobeVectors();
};

/** Waits until the globe draws the vectors. */
const waitForGlobeVectors = () =>
  cy
    .get("eox-map")
    .should(
      ($el) => expect(entityNamed($el[0], "a2"), "globe vectors").to.exist,
    );

/** The feature og last reported under the pointer. */
/** @type {string | null} */
let hovered = null;

/**
 * Clicks the globe as og reports it: on the picked entity's layer, then on the globe.
 *
 * @param {string | null} name - The feature under the pointer, or `null` for empty globe.
 */
const clickOn = (name) =>
  cy.get("eox-map").then(($el) => dispatchGlobePointer($el[0], "lclick", name));

/**
 * Moves the pointer as og reports it: leave and enter when the picked feature
 * changes, then the move on the entity's layer and on the globe.
 *
 * @param {string | null} name - The feature under the pointer, or `null` for empty globe.
 */
const moveTo = (name) =>
  cy.get("eox-map").then(($el) => {
    if (hovered !== name) {
      if (hovered) dispatchLayerEvent($el[0], "mouseleave", hovered);
      if (name) dispatchLayerEvent($el[0], "mouseenter", name);
      hovered = name;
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
const pointerState = (eoxMap, name) => ({
  pos: { x: 10, y: 10 },
  pickingObject: name ? entityNamed(eoxMap, name) : null,
});

/** @param {Record<string, number[]>} fills - Expected fill per feature name. */
const expectFills = (fills) =>
  cy
    .get("eox-map")
    .should(($el) =>
      Object.entries(fills).forEach(([name, color]) =>
        expectFill($el[0], name, color),
      ),
    );

/** @param {string} projection - Switches the map between globe and 2D. */
const switchTo = (projection) => {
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
const polygonFeature = (name, lon) => ({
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
const entityNamed = (eoxMap, name) =>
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
const expectFill = (eoxMap, name, color) => {
  const entity = entityNamed(eoxMap, name);
  expect(entity, name).to.exist;
  const fill = entity.geometry._style.fillColor.toArray();
  color.forEach((value, i) => expect(fill[i], name).to.be.closeTo(value, 0.01));
};
