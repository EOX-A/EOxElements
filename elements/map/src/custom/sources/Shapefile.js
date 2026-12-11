import Vector from "ol/source/Vector.js";
import { all } from "ol/loadingstrategy";
import geoJsonToFeatures from "../../helpers/geojson-to-features";
import registerProjection from "../../helpers/register-projection";

/**
 * @typedef {import("../../types").ShapefileOptions} ShapefileOptions
 * @typedef {{ features: Array<import("geojson").Feature>, prj?: string }} ShapefileData
 */

/**
 * Cleans DBF attribute values: strings are padded with NUL characters and spaces.
 *
 * @param {Record<string, any> | null | undefined} properties
 * @returns {Record<string, any>}
 */
function cleanProperties(properties) {
  /** @type {Record<string, any>} */
  const result = {};
  for (const [key, value] of Object.entries(properties ?? {})) {
    result[key] =
      typeof value === "string" ? value.replace(/\0+/g, "").trim() : value;
  }
  return result;
}

/**
 * Reads a whole Shapefile into GeoJSON features, in the coordinates of the file.
 * loaders.gl loads the sidecar files next to the `.shp` itself:
 * `.shx` (index), `.dbf` (attributes), `.prj` (projection) and `.cpg` (attribute encoding).
 *
 * @param {string} url - The url of the `.shp` file.
 * @returns {Promise<ShapefileData>}
 */
async function readShapefile(url) {
  // Loaded on first use, so pages without Shapefile layers don't load the reader.
  const [{ load }, { ShapefileLoader }] = await Promise.all([
    import("@loaders.gl/core"),
    import("@loaders.gl/shapefile"),
  ]);
  const table = /** @type {any} */ (
    await load(url, ShapefileLoader, {
      // Parse on the main thread: loaders.gl workers would be fetched from a CDN.
      worker: false,
      shapefile: { shape: "geojson-table" },
    })
  );
  /** @type {Array<import("geojson").Feature>} */
  const features = table.features.map(
    (/** @type {import("geojson").Feature} */ feature) => ({
      ...feature,
      properties: cleanProperties(feature.properties),
    }),
  );
  return { features, prj: table.prj };
}

/**
 * Vector source that reads an ESRI Shapefile with loaders.gl, from the url of its `.shp` file.
 * The whole file is read once, and reused for the 2D map and the globe.
 */
class Shapefile extends Vector {
  /** @type {Promise<ShapefileData> | null} */
  #data = null;

  /**
   * @param {ShapefileOptions} options
   */
  constructor(options) {
    super({
      attributions: options.attributions,
      wrapX: options.wrapX,
      strategy: all,
    });
    this.url = options.url;
    this.dataProjection = options.projection;
    super.setLoader(this.loader);
  }

  /**
   * Reads the file once; a failed read is retried on the next call.
   *
   * @returns {Promise<ShapefileData>}
   */
  #read() {
    this.#data ??= readShapefile(this.url).catch((error) => {
      this.#data = null;
      throw error;
    });
    return this.#data;
  }

  /**
   * The projection of the coordinates: the `projection` option, else the `.prj` file, else EPSG:4326.
   *
   * @param {string | undefined} prj - The WKT of the `.prj` file.
   * @returns {import("ol/proj").ProjectionLike}
   */
  #getDataProjection(prj) {
    if (this.dataProjection) return this.dataProjection;
    if (!prj?.trim()) return "EPSG:4326";
    const code = `Shapefile:${this.url}`;
    registerProjection(code, prj);
    return code;
  }

  /**
   * Reads all features of the file, e.g. to render them on the globe.
   * Feature ids (`${url}_${index}`) are the same as those of the features loaded in 2D.
   *
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features, e.g. `"EPSG:4326"`.
   * @returns {Promise<Array<import("ol/Feature").default>>} All features of the source.
   */
  async readAllFeatures(featureProjection) {
    const { features, prj } = await this.#read();
    return geoJsonToFeatures(features, {
      dataProjection: this.#getDataProjection(prj),
      featureProjection,
      idPrefix: this.url,
    });
  }

  /**
   * @type {import("ol/featureloader").FeatureLoader}
   * @this {Shapefile}
   */
  async loader(_extent, _resolution, projection, success, failure) {
    try {
      const features = await this.readAllFeatures(projection);
      super.clear();
      super.addFeatures(features);
      success(features);
    } catch (error) {
      console.warn(error);
      failure();
    }
  }
}

export default Shapefile;
