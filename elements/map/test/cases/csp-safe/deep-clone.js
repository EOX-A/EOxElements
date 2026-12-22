import { html } from "lit";
import { deepClone } from "../../../src/helpers";
import Style from "ol/style/Style";
import Fill from "ol/style/Fill";
import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import { get as getProjection } from "ol/proj";

/**
 * Verifies deepClone preserves Date, RegExp, functions/closures, Map, Set,
 * TypedArrays, ArrayBuffer, primitives, circular refs, `.clone()` objects,
 * and non-plain class instances without eval or Function.
 */
export const deepClonePreservesTypes = () => {
  const secret = "closure-value";
  const fn = () => secret;
  const date = new Date("2025-01-15T12:30:00.000Z");
  const regex = /^eox-[a-z]+$/gi;
  const map = new Map([["k", { nested: 1 }]]);
  const set = new Set([1, 2, 3]);
  const buffer = new ArrayBuffer(4);
  new Uint8Array(buffer).set([10, 20, 30, 40]);
  const typed = new Float32Array([1.5, 2.5]);
  const feature = new Feature({ geometry: new Point([0, 0]) });
  const proj = getProjection("EPSG:3857");

  const circular = { name: "root" };
  circular.self = circular;

  const input = {
    fn,
    date,
    regex,
    map,
    set,
    buffer,
    typed,
    feature,
    proj,
    circular,
    undef: undefined,
    nan: NaN,
    inf: Infinity,
    arr: [1, { a: 2 }],
  };

  const cloned = deepClone(input);

  expect(cloned).to.not.equal(input);
  expect(cloned.fn).to.equal(fn);
  expect(cloned.fn()).to.equal("closure-value");
  expect(cloned.date).to.be.instanceOf(Date);
  expect(cloned.date).to.not.equal(date);
  expect(cloned.date.getTime()).to.equal(date.getTime());
  expect(cloned.regex).to.be.instanceOf(RegExp);
  expect(cloned.regex).to.not.equal(regex);
  expect(cloned.regex.source).to.equal(regex.source);
  expect(cloned.regex.flags).to.equal(regex.flags);
  expect(cloned.map).to.be.instanceOf(Map);
  expect(cloned.map).to.not.equal(map);
  expect(cloned.map.get("k")).to.deep.equal({ nested: 1 });
  expect(cloned.map.get("k")).to.not.equal(map.get("k"));
  expect(cloned.set).to.be.instanceOf(Set);
  expect(cloned.set).to.not.equal(set);
  expect(Array.from(cloned.set)).to.deep.equal([1, 2, 3]);
  expect(cloned.buffer).to.be.instanceOf(ArrayBuffer);
  expect(cloned.buffer).to.not.equal(buffer);
  expect(Array.from(new Uint8Array(cloned.buffer))).to.deep.equal([
    10, 20, 30, 40,
  ]);
  expect(cloned.typed).to.be.instanceOf(Float32Array);
  expect(cloned.typed).to.not.equal(typed);
  expect(Array.from(cloned.typed)).to.deep.equal([1.5, 2.5]);
  expect(cloned.feature).to.be.instanceOf(Feature);
  expect(cloned.feature).to.not.equal(feature);
  expect(cloned.proj).to.equal(proj);
  expect(cloned.circular).to.not.equal(circular);
  expect(cloned.circular.self).to.equal(cloned.circular);
  expect(cloned.undef).to.equal(undefined);
  expect(Number.isNaN(cloned.nan)).to.equal(true);
  expect(cloned.inf).to.equal(Infinity);
  expect(cloned.arr[1]).to.not.equal(input.arr[1]);
  expect(cloned.arr[1]).to.deep.equal({ a: 2 });
};

/**
 * Verifies eox-map accepts layers containing Date, RegExp, and closure style functions.
 */
export const mapLayersPreserveComplexValues = () => {
  const capturedColor = "rgba(255, 0, 0, 0.5)";
  const styleFn = () =>
    new Style({
      fill: new Fill({ color: capturedColor }),
    });
  const createdAt = new Date("2025-05-01T00:00:00.000Z");
  const filterPattern = /^region-/i;

  cy.mount(
    html`<eox-map
      .layers=${[
        {
          type: "Vector",
          properties: {
            id: "vector-csp",
            createdAt,
            filterPattern,
          },
          source: {
            type: "Vector",
          },
          style: styleFn,
        },
      ]}
    ></eox-map>`,
  ).as("eox-map");

  cy.get("eox-map").and(($el) => {
    const eoxMap = $el[0];
    const layer = eoxMap.getLayerById("vector-csp");
    expect(layer).to.exist;
    expect(layer.get("createdAt")).to.be.instanceOf(Date);
    expect(layer.get("createdAt").getTime()).to.equal(createdAt.getTime());
    expect(layer.get("filterPattern")).to.be.instanceOf(RegExp);
    expect(layer.get("filterPattern").source).to.equal(filterPattern.source);
    expect(layer.getStyle()).to.be.a("function");
    expect(layer.getStyle()().getFill().getColor()).to.equal(capturedColor);
  });
};
