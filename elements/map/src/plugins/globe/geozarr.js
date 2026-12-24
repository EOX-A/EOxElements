import { GeoZarrLayer, GeoZarrReader } from "@openglobus/ext-geozarr";
import { getGeoZarrSourceBands, isGeoZarrLayer } from "../../helpers/index.js";

/**
 * Reads the stored values, as OL does: the extension applies `scale_factor` and
 * `add_offset`, so a style written for the 2D map would get other values.
 */
class RawGeoZarrReader extends GeoZarrReader {
  _readArrayAttrs() {
    super._readArrayAttrs();
    this._packing = this._packing.map(() => null);
  }
}

/**
 * Native globe layer of an OL GeoZarr source, following its dimension selection.
 */
export class GlobeGeoZarrLayer extends GeoZarrLayer {
  /**
   * @param {string} name - Layer id.
   * @param {import("@openglobus/ext-geozarr").IGeoZarrLayerParams} options
   * @param {any} olSource - The OL source the layer was built from.
   */
  constructor(name, options, olSource) {
    super(name, options);
    this.olSource = olSource;
    this.nodataBandIndex = olSource.nodataBandIndex;
    /** @type {Record<string, any>} */
    this._selection = { ...options.dimensions };
    // Dimensions can only be set on an open store, which og may also reopen.
    this.events.on("ready", () => this._applySelection());
  }

  /** @param {any} options */
  _createReader(options) {
    return new RawGeoZarrReader(options);
  }

  /**
   * Selects dimension entries, once the store is open.
   *
   * @param {Record<string, any>} dimensions - Index or label by dimension name.
   */
  setDimensions(dimensions) {
    this._selection = { ...this._selection, ...dimensions };
    if (this.reader.isReady) this._applySelection();
  }

  _applySelection() {
    const current = this.getDimensionValues();
    // Unset dimensions are at index 0, so selecting it needs no reload.
    const changed = Object.entries(this._selection).some(
      ([name, value]) =>
        JSON.stringify(current[name] ?? 0) !== JSON.stringify(value),
    );
    if (!changed) return;
    try {
      super.setDimensions(this._selection);
    } catch (error) {
      console.warn("Globe: could not select GeoZarr dimensions.", error);
    }
  }
}

/**
 * Translates the source of an OL GeoZarr layer into OpenGlobus layer options.
 *
 * @param {any} olLayer - The OL layer.
 * @returns {import("@openglobus/ext-geozarr").IGeoZarrLayerParams | null} `null` if
 *   the layer is no GeoZarr layer, has no bands yet, or has bands of several groups,
 *   which the extension can't read.
 */
export function getGeoZarrSourceOptions(olLayer) {
  const source = olLayer.getSource?.();
  if (!isGeoZarrLayer(olLayer) || !source?.url_ || !source.updateDimensions) {
    return null;
  }
  const variable = source.variable_;
  const bands = getGeoZarrSourceBands(source);
  if (
    variable === undefined &&
    (!bands.length || bands.some((band) => typeof band !== "string"))
  ) {
    return null;
  }
  return {
    url: source.url_,
    ...(variable !== undefined
      ? { variable }
      : { bands: /** @type {string[]} */ (bands) }),
    dimensions: { ...source.dimensions_ },
    ...(source.storeOptions_ && { storeOptions: source.storeOptions_ }),
    ...(source.fallbackExtent_ && { bbox: source.fallbackExtent_ }),
  };
}
