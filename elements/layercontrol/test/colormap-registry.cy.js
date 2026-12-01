import getLegendConfig from "../src/helpers/get-legend-config";

describe("Dynamic legend colormap registry lookup", () => {
  const legend = { rangeProperty: "cbar" };
  const exactRange = ["#111111", "#222222"];
  const lowercaseRange = ["#333333", "#444444"];
  const uppercaseRange = ["#555555", "#666666"];

  it("prefers an exact case-sensitive match over normalized matches", () => {
    const registry = {
      ViRiDiS: exactRange,
      viridis: lowercaseRange,
      VIRIDIS: uppercaseRange,
    };

    expect(
      getLegendConfig(legend, { cbar: "ViRiDiS" }, registry),
    ).to.deep.equal([{ range: exactRange }]);
  });

  it("tries lowercase before uppercase when there is no exact match", () => {
    const registry = { viridis: lowercaseRange, VIRIDIS: uppercaseRange };

    expect(
      getLegendConfig(legend, { cbar: "Viridis" }, registry),
    ).to.deep.equal([{ range: lowercaseRange }]);
  });

  it("uses an uppercase registry name when exact and lowercase names are absent", () => {
    expect(
      getLegendConfig(legend, { cbar: "Viridis" }, { VIRIDIS: uppercaseRange }),
    ).to.deep.equal([{ range: uppercaseRange }]);
  });

  it("does not treat title case as an uppercase match", () => {
    expect(
      getLegendConfig(legend, { cbar: "vIRIDIS" }, { Viridis: uppercaseRange }),
    ).to.deep.equal([{ rangeProperty: "cbar", range: ["#ffffff", "#000000"] }]);
  });

  it("keeps the existing fallback for an unknown colormap", () => {
    expect(getLegendConfig(legend, { cbar: "unknown" }, {})).to.deep.equal([
      { rangeProperty: "cbar", range: ["#ffffff", "#000000"] },
    ]);
  });
});
