import { addCommonStylesheet, isThemeTokenRule } from "../addCommonStyleSheet";

describe("addCommonStylesheet", () => {
  afterEach(() => {
    document.head.querySelector("style#eox-elements")?.remove();
    document.body.classList.remove("dark", "light");
  });

  it("injects both :root and body.dark CSS custom properties from @eox/ui", () => {
    addCommonStylesheet({ externalFonts: false, iconFont: false });

    const styleEl = document.head.querySelector("style#eox-elements");
    expect(styleEl).to.exist;
    expect(styleEl.textContent).to.include(":root");
    expect(styleEl.textContent).to.include("body.dark");
    expect(styleEl.textContent).to.include("--eox-theme-dark-primary");
    expect(styleEl.textContent).to.not.include(".dark progress");
  });

  it("applies dark-mode tokens when body has the dark class", () => {
    addCommonStylesheet({ externalFonts: false, iconFont: false });

    const lightPrimary = getComputedStyle(document.body)
      .getPropertyValue("--primary")
      .trim();

    document.body.classList.add("dark");
    const darkPrimary = getComputedStyle(document.body)
      .getPropertyValue("--primary")
      .trim();

    expect(lightPrimary).to.not.equal("");
    expect(darkPrimary).to.not.equal("");
    expect(darkPrimary).to.not.equal(lightPrimary);
  });

  it("matches theme token selectors and excludes unrelated layout/component rules", () => {
    expect(isThemeTokenRule(/** @type {CSSRule} */ ({ selectorText: ":root" })))
      .to.be.true;
    expect(
      isThemeTokenRule(
        /** @type {CSSRule} */ ({ selectorText: ":root, body.light" }),
      ),
    ).to.be.true;
    expect(
      isThemeTokenRule(/** @type {CSSRule} */ ({ selectorText: "body.dark" })),
    ).to.be.true;
    expect(
      isThemeTokenRule(/** @type {CSSRule} */ ({ selectorText: ":root.dark" })),
    ).to.be.true;
    expect(
      isThemeTokenRule(
        /** @type {CSSRule} */ ({ selectorText: ':root[data-theme="dark"]' }),
      ),
    ).to.be.true;
    expect(
      isThemeTokenRule(
        /** @type {CSSRule} */ ({ selectorText: '[data-theme="dark"]' }),
      ),
    ).to.be.true;
    expect(
      isThemeTokenRule(/** @type {CSSRule} */ ({ selectorText: "html.dark" })),
    ).to.be.true;

    expect(
      isThemeTokenRule(
        /** @type {CSSRule} */ ({ selectorText: ".dark progress" }),
      ),
    ).to.be.false;
    expect(
      isThemeTokenRule(
        /** @type {CSSRule} */ ({
          selectorText: '.dark [class*="blur"], [class*="blur"].dark',
        }),
      ),
    ).to.be.false;
    expect(
      isThemeTokenRule(
        /** @type {CSSRule} */ ({ selectorText: "body.dark .child" }),
      ),
    ).to.be.false;
    expect(isThemeTokenRule(/** @type {CSSRule} */ ({}))).to.be.false;
  });
});
