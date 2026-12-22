/// <reference path="./types.d.ts" />
import eoxStyle from "@eox/ui/style.css?inline";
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
    const hasExplicitOption = typeof options?.externalFonts === "boolean";
    const disabledByGlobal =
      typeof globalThis !== "undefined" &&
      /** @type {{ __EOX_DISABLE_EXTERNAL_FONTS__?: boolean }} */ (globalThis)
        .__EOX_DISABLE_EXTERNAL_FONTS__ === true;
    const disabledByMeta =
      typeof document !== "undefined" &&
      Boolean(
        document.querySelector(
          'meta[name="eox-external-fonts"][content="false"]',
        ),
      );
    const includeExternalFonts = hasExplicitOption
      ? options.externalFonts
      : !disabledByGlobal && !disabledByMeta;

    const eoxUiStyleSheet = new CSSStyleSheet();
    eoxUiStyleSheet.replaceSync(eoxStyle);

    const rootStyles = Array.from(eoxUiStyleSheet.cssRules)
      .filter((r) => r.cssText.includes(":root"))
      .map((r) => r.cssText)
      .join(" ");
    const style = document.createElement("style");
    style.setAttribute("id", id);
    const externalFontsStyles = includeExternalFonts
      ? `
    @import url("https://eox.at/fonts/inter/inter.css");

    @font-face {
      font-family: "Material Symbols Subset";
      font-style: normal;
      font-weight: 400;
      font-display: block;
      src: url(https://cdn.jsdelivr.net/npm/@eox/ui@0.3.4/dist/material-symbols-subset.woff2) format("woff2");
    }
  `
      : "";
    style.innerHTML = `${externalFontsStyles}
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
