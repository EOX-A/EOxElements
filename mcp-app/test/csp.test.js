import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildEoxCspMeta,
  configureEoxCspFonts,
  DEFAULT_EOX_CSP_CONNECT_DOMAINS,
  DEFAULT_EOX_CSP_RESOURCE_DOMAINS,
  EOX_EXTERNAL_FONTS_META_TAG,
  EOX_ICON_FONT_META_TAG,
  eoxMcpAppVitePlugin,
  stripEoxUiExternalFontImports,
} from "../src/index.js";

describe("buildEoxCspMeta", () => {
  it("returns compliant _meta.ui.csp with default EOX basemap origins, blob:, and data:", () => {
    const meta = buildEoxCspMeta();

    assert.ok(meta.ui);
    assert.ok(meta.ui.csp);
    assert.deepEqual(meta.ui.csp.connectDomains, [
      ...DEFAULT_EOX_CSP_CONNECT_DOMAINS,
    ]);
    assert.deepEqual(meta.ui.csp.resourceDomains, [
      ...DEFAULT_EOX_CSP_RESOURCE_DOMAINS,
    ]);
    assert.ok(
      meta.ui.csp.resourceDomains.includes("https://tiles.maps.eox.at"),
    );
    assert.ok(meta.ui.csp.resourceDomains.includes("https://s2maps-tiles.eu"));
    assert.ok(meta.ui.csp.resourceDomains.includes("blob:"));
    assert.ok(meta.ui.csp.resourceDomains.includes("data:"));
  });

  it("merges and deduplicates caller-supplied STAC and TiTiler origin arrays", () => {
    const meta = buildEoxCspMeta([
      "https://earth-search.aws.element84.com",
      " https://titiler.xyz ",
      "https://tiles.maps.eox.at",
      "",
    ]);

    assert.deepEqual(meta.ui.csp.connectDomains, [
      "https://tiles.maps.eox.at",
      "https://s2maps-tiles.eu",
      "https://earth-search.aws.element84.com",
      "https://titiler.xyz",
    ]);
    assert.deepEqual(meta.ui.csp.resourceDomains, [
      "https://tiles.maps.eox.at",
      "https://s2maps-tiles.eu",
      "blob:",
      "data:",
      "https://earth-search.aws.element84.com",
      "https://titiler.xyz",
    ]);
  });

  it("supports a single origin string", () => {
    const meta = buildEoxCspMeta("https://stac.eox.at");
    assert.ok(meta.ui.csp.connectDomains.includes("https://stac.eox.at"));
    assert.ok(meta.ui.csp.resourceDomains.includes("https://stac.eox.at"));
  });

  it("supports granular options object including prefersBorder and domain", () => {
    const meta = buildEoxCspMeta({
      includeBasemaps: false,
      connectDomains: ["https://api.example.com"],
      resourceDomains: ["https://cdn.example.com"],
      frameDomains: ["https://embed.example.com"],
      baseUriDomains: ["https://base.example.com"],
      prefersBorder: true,
      domain: "viewer.example.com",
    });

    assert.deepEqual(meta, {
      ui: {
        csp: {
          connectDomains: ["https://api.example.com"],
          resourceDomains: ["https://cdn.example.com"],
          frameDomains: ["https://embed.example.com"],
          baseUriDomains: ["https://base.example.com"],
        },
        prefersBorder: true,
        domain: "viewer.example.com",
      },
    });
  });

  it("configures EOxElements global CSP font flags and exports meta tag snippets", () => {
    const g = /** @type {Record<string, unknown>} */ (globalThis);
    const prevExt = g.__EOX_DISABLE_EXTERNAL_FONTS__;
    const prevIcon = g.__EOX_DISABLE_ICON_FONT__;

    try {
      configureEoxCspFonts();
      assert.equal(g.__EOX_DISABLE_EXTERNAL_FONTS__, true);
      assert.equal(g.__EOX_DISABLE_ICON_FONT__, false);

      configureEoxCspFonts({ externalFonts: true, iconFont: false });
      assert.equal(g.__EOX_DISABLE_EXTERNAL_FONTS__, false);
      assert.equal(g.__EOX_DISABLE_ICON_FONT__, true);

      assert.ok(EOX_EXTERNAL_FONTS_META_TAG.includes("eox-external-fonts"));
      assert.ok(EOX_ICON_FONT_META_TAG.includes("eox-icon-font"));
    } finally {
      if (prevExt === undefined) delete g.__EOX_DISABLE_EXTERNAL_FONTS__;
      else g.__EOX_DISABLE_EXTERNAL_FONTS__ = prevExt;
      if (prevIcon === undefined) delete g.__EOX_DISABLE_ICON_FONT__;
      else g.__EOX_DISABLE_ICON_FONT__ = prevIcon;
    }
  });

  it("strips external https://eox.at/fonts/ @import rules and @eox/ui un-inlined Material Symbols @font-face rules", () => {
    const sample =
      '@import"https://eox.at/fonts/inter/inter.css";@import url("https://eox.at/fonts/materialdesignicons/materialdesignicons.min.css");@font-face{font-family:Material Symbols Outlined;src:url(./material-symbols-outlined.woff2?no-inline) format("woff2"),url(https://cdn.jsdelivr.net/npm/beercss@4.0.16/dist/cdn/material-symbols-outlined.woff2) format("woff2")}:root{--size:1rem}';
    assert.equal(stripEoxUiExternalFontImports(sample), ":root{--size:1rem}");

    const plugin = eoxMcpAppVitePlugin();
    assert.equal(
      plugin.transform(sample, "/node_modules/@eox/ui/dist/style.css?inline"),
      ":root{--size:1rem}",
    );
    assert.equal(plugin.transform(":root{}", "/other.js"), null);
  });
});
