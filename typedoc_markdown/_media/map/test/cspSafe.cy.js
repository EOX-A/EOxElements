import "../src/main";
import {
  deepClonePreservesTypes,
  mapLayersPreserveComplexValues,
  animationOptionsAsString,
} from "./cases/csp-safe";

describe("CSP-safe helpers and properties", () => {
  it("deepClone preserves Date, RegExp, functions/closures, Map, Set, TypedArrays, circular refs, and instances", () =>
    deepClonePreservesTypes());

  it("eox-map layers preserve Date, RegExp, and closure style functions without eval", () =>
    mapLayersPreserveComplexValues());

  it("eox-map animates when animationOptions is passed as an object-literal string without Function", () =>
    animationOptionsAsString());
});
