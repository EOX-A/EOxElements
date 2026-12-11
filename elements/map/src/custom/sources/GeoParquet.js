import Vector from "ol/source/Vector.js";
import { all } from "ol/loadingstrategy";
import geoJsonToFeatures from "../../helpers/geojson-to-features";
import registerProjectionFromCode from "../../helpers/register-projection-from-code";

/**
 * @typedef {import("../../types").GeoParquetOptions} GeoParquetOptions
 * @typedef {{ features: Array<import("geojson").Feature>, dataProjection: string }} GeoParquetData
 */

/**
 * The projection of a GeoParquet geometry column, as an OL projection code.
 * GeoParquet defaults to OGC:CRS84 (lon/lat), the axis order OL uses for EPSG:4326.
 *
 * @param {object | null | undefined} crs - The PROJJSON `crs` of the column.
 * @returns {string} The projection code.
 */
function getProjectionCode(crs) {
  const id = crs?.id ?? crs?.ids?.[0];
  if (!id || (id.authority === "OGC" && id.code === "CRS84")) {
    return "EPSG:4326";
  }
  return `${id.authority}:${id.code}`;
}

/**
 * Turns values JSON can't hold (64-bit integers) into numbers.
 *
 * @param {any} value
 * @returns {any}
 */
function toPropertyValue(value) {
  return typeof value === "bigint" ? Number(value) : value;
}

/**
 * Reads a whole GeoParquet file into GeoJSON features.
 *
 * @param {string} url - The url of the GeoParquet file.
 * @returns {Promise<GeoParquetData>}
 */
async function readGeoParquet(url) {
  // All rows and columns are read, so one request for the whole file is enough.
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  // Loaded on first use, so pages without GeoParquet layers don't load the reader.
  const [{ parquetMetadata, parquetReadObjects }, { compressors }, file] =
    await Promise.all([
      import("hyparquet"),
      import("hyparquet-compressors"),
      response.arrayBuffer(),
    ]);
  const metadata = parquetMetadata(file);
  const geo = JSON.parse(
    metadata.key_value_metadata?.find(({ key }) => key === "geo")?.value ??
      "null",
  );
  if (!geo?.primary_column) {
    throw new Error(`${url} is not a GeoParquet file: no "geo" metadata`);
  }
  const geometryColumn = geo.primary_column;
  const encoding = geo.columns?.[geometryColumn]?.encoding;
  if (encoding !== "WKB") {
    throw new Error(
      `${url}: unsupported GeoParquet geometry encoding "${encoding}", only WKB is supported`,
    );
  }
  const dataProjection = getProjectionCode(geo.columns?.[geometryColumn]?.crs);

  const rows = await parquetReadObjects({ file, metadata, compressors });
  /** @type {Array<import("geojson").Feature>} */
  const features = rows.map((row) => {
    /** @type {Record<string, any>} */
    const properties = {};
    for (const [key, value] of Object.entries(row)) {
      if (key !== geometryColumn) properties[key] = toPropertyValue(value);
    }
    return {
      type: "Feature",
      geometry: row[geometryColumn] ?? null,
      properties,
    };
  });
  return { features, dataProjection };
}

/**
 * Vector source that reads a GeoParquet file (WKB geometries) with hyparquet.
 * The whole file is read once, and reused for the 2D map and the globe.
 */
class GeoParquet extends Vector {
  /** @type {Promise<GeoParquetData> | null} */
  #data = null;

  /**
   * @param {GeoParquetOptions} options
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
   * @returns {Promise<GeoParquetData>}
   */
  #read() {
    this.#data ??= readGeoParquet(this.url).catch((error) => {
      this.#data = null;
      throw error;
    });
    return this.#data;
  }

  /**
   * Reads all features of the file, e.g. to render them on the globe.
   * Feature ids (`${url}_${row index}`) are the same as those of the features loaded in 2D.
   *
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features, e.g. `"EPSG:4326"`.
   * @returns {Promise<Array<import("ol/Feature").default>>} All features of the source.
   */
  async readAllFeatures(featureProjection) {
    const { features, dataProjection } = await this.#read();
    if (!this.dataProjection) {
      // The file's CRS: unknown codes are looked up and registered.
      await registerProjectionFromCode(dataProjection);
    }
    return geoJsonToFeatures(features, {
      dataProjection: this.dataProjection ?? dataProjection,
      featureProjection,
      idPrefix: this.url,
    });
  }

  /**
   * @type {import("ol/featureloader").FeatureLoader}
   * @this {GeoParquet}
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

export default GeoParquet;
