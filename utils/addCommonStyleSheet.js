/// <reference path="./types.d.ts" />
import eoxStyle from "@eox/ui/style.css?inline";
const MATERIAL_SYMBOLS_SUBSET_WOFF2_BASE64 =
  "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";

const THEME_TOKEN_SELECTOR_RE =
  /^(?::root(?:\.[^,\s>+~]+|\[[^\]]+\])*|(?:html|body)\.(?:dark|light)(?:\[[^\]]+\])*|(?:html|body|:root)?\[data-theme=["']?(?:dark|light)["']?\](?:\.[^,\s>+~]+)*)$/;

/**
 * Returns true if a CSSRule targets root/theme token selectors
 * (e.g. `:root`, `:root, body.light`, `body.dark`, `:root.dark`, `:root[data-theme="dark"]`)
 * without matching unrelated layout/component rules.
 *
 * @param {CSSRule} rule
 * @returns {boolean}
 */
export const isThemeTokenRule = (rule) => {
  if (!("selectorText" in rule) || typeof rule.selectorText !== "string") {
    return false;
  }
  return rule.selectorText
    .split(",")
    .map((s) => s.trim())
    .some((selector) => THEME_TOKEN_SELECTOR_RE.test(selector));
};

/**
 * Adds the common CSS vars and font settings required
 * to style EOxElements, as CSS vars and fonts need to be
 * defined both inside the shadow DOM as well as outside
 *
 * @param {import("./types.d.ts").AddCommonStylesheetOptions} [options]
 */
export const addCommonStylesheet = (options = {}) => {
  const id = "eox-elements";
  if (!document.head.querySelector(`style#${id}`)) {
    const hasExplicitExternalFonts =
      typeof options?.externalFonts === "boolean";
    const externalFontsDisabledByGlobal =
      typeof globalThis !== "undefined" &&
      /** @type {{ __EOX_DISABLE_EXTERNAL_FONTS__?: boolean }} */ (globalThis)
        .__EOX_DISABLE_EXTERNAL_FONTS__ === true;
    const externalFontsDisabledByMeta =
      typeof document !== "undefined" &&
      Boolean(
        document.querySelector(
          'meta[name="eox-external-fonts"][content="false"]',
        ),
      );
    const includeExternalFonts = hasExplicitExternalFonts
      ? options.externalFonts
      : !externalFontsDisabledByGlobal && !externalFontsDisabledByMeta;

    const hasExplicitIconFont = typeof options?.iconFont === "boolean";
    const iconFontDisabledByGlobal =
      typeof globalThis !== "undefined" &&
      /** @type {{ __EOX_DISABLE_ICON_FONT__?: boolean }} */ (globalThis)
        .__EOX_DISABLE_ICON_FONT__ === true;
    const iconFontDisabledByMeta =
      typeof document !== "undefined" &&
      Boolean(
        document.querySelector('meta[name="eox-icon-font"][content="false"]'),
      );
    const includeIconFont = hasExplicitIconFont
      ? options.iconFont
      : !iconFontDisabledByGlobal && !iconFontDisabledByMeta;

    const eoxUiStyleSheet = new CSSStyleSheet();
    eoxUiStyleSheet.replaceSync(eoxStyle);

    const rootStyles = Array.from(eoxUiStyleSheet.cssRules)
      .filter(isThemeTokenRule)
      .map((r) => r.cssText)
      .join(" ");
    const style = document.createElement("style");
    style.setAttribute("id", id);
    const externalFontsStyles = includeExternalFonts
      ? `
    @import url("https://eox.at/fonts/inter/inter.css");
`
      : "";
    const iconFontStyles = includeIconFont
      ? `
    @font-face {
      font-family: "Material Symbols Subset";
      font-style: normal;
      font-weight: 400;
      font-display: block;
      src: url(data:font/woff2;base64,${MATERIAL_SYMBOLS_SUBSET_WOFF2_BASE64}) format("woff2");
    }
  `
      : "";
    style.innerHTML = `${externalFontsStyles}${iconFontStyles}
    eox-chart,
    eox-drawtools,
    eox-feedback,
    eox-geosearch,
    eox-itemfilter,
    eox-jsonform,
    eox-layercontrol,
    eox-map,
    eox-stacinfo,
    eox-storytelling,
    eox-timecontrol,
    eox-tour {
      font-family: var(--font);
      font-size: .875rem;
      line-height: 1.5rem;
      letter-spacing: .0313rem;
    }
    ${rootStyles}
  `;
    document.head.appendChild(style);
  }
};
