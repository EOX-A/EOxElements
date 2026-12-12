import Vector from "ol/source/Vector.js";
import { all } from "ol/loadingstrategy";
import geoJsonToFeatures from "../../helpers/geojson-to-features";
import registerProjectionFromCode from "../../helpers/register-projection-from-code";

/**
 * @typedef {import("../../types").GeoParquetOptions} GeoParquetOptions
 * @typedef {object} GeoParquetFile - An opened GeoParquet file.
 * @property {string} dataProjection - Projection code of the file's geometries.
 * @property {(rowStart: number, rowEnd: number) => Promise<Array<import("geojson").Feature>>} readRows - Reads rows as GeoJSON features.
 * @property {Array<[number, number]>} rowGroups - Row range of each row group.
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
 * A file that fetches byte ranges with HTTP range requests.
 * Servers without range support that send the size (HEAD `Content-Length`)
 * answer the first range with the whole file, which is then reused.
 * Without a size, the whole file is fetched at once.
 *
 * @param {string} url - The url of the file.
 * @param {typeof import("hyparquet").asyncBufferFromUrl} asyncBufferFromUrl
 * @param {typeof import("hyparquet").cachedAsyncBuffer} cachedAsyncBuffer
 * @returns {Promise<import("hyparquet").AsyncBuffer>}
 */
async function openFile(url, asyncBufferFromUrl, cachedAsyncBuffer) {
  try {
    return cachedAsyncBuffer(await asyncBufferFromUrl({ url }));
  } catch {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status}`);
    }
    return response.arrayBuffer();
  }
}

/**
 * Opens a GeoParquet file for reading with HTTP range requests:
 * only the footer (schema and "geo" metadata) is fetched here.
 * Fetched byte ranges are cached, so a row group is downloaded once
 * even when read again (e.g. by the 2D map and the globe).
 *
 * @param {string} url - The url of the GeoParquet file.
 * @returns {Promise<GeoParquetFile>}
 */
async function openGeoParquet(url) {
  // Loaded on first use, so pages without GeoParquet layers don't load the reader.
  const [
    {
      asyncBufferFromUrl,
      cachedAsyncBuffer,
      parquetMetadataAsync,
      parquetReadObjects,
    },
    { compressors },
  ] = await Promise.all([import("hyparquet"), import("hyparquet-compressors")]);
  const file = await openFile(url, asyncBufferFromUrl, cachedAsyncBuffer);
  const metadata = await parquetMetadataAsync(file);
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
  return {
    dataProjection: getProjectionCode(geo.columns?.[geometryColumn]?.crs),
    /**
     * Reads rows as GeoJSON features, with their row index as id.
     *
     * @param {number} rowStart - First row (inclusive).
     * @param {number} rowEnd - Last row (exclusive).
     * @returns {Promise<Array<import("geojson").Feature>>}
     */
    async readRows(rowStart, rowEnd) {
      const rows = await parquetReadObjects({
        file,
        metadata,
        compressors,
        rowStart,
        rowEnd,
      });
      return rows.map((row, index) => {
        /** @type {Record<string, any>} */
        const properties = {};
        for (const [key, value] of Object.entries(row)) {
          if (key !== geometryColumn) properties[key] = toPropertyValue(value);
        }
        return {
          type: "Feature",
          id: rowStart + index,
          geometry: row[geometryColumn] ?? null,
          properties,
        };
      });
    },
    // [rowStart, rowEnd) of each row group, in file order.
    rowGroups: metadata.row_groups.reduce((ranges, { num_rows }) => {
      const rowStart = ranges.at(-1)?.[1] ?? 0;
      ranges.push([rowStart, rowStart + Number(num_rows)]);
      return ranges;
    }, /** @type {Array<[number, number]>} */ ([])),
  };
}

/**
 * Vector source that reads a GeoParquet file (WKB geometries) with hyparquet,
 * one row group at a time with HTTP range requests.
 * The 2D map and the globe share the downloaded bytes.
 */
class GeoParquet extends Vector {
  /** @type {Promise<GeoParquetFile> | null} */
  #file = null;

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
   * Opens the file once; a failed open is retried on the next call.
   *
   * @returns {Promise<GeoParquetFile>}
   */
  #open() {
    this.#file ??= openGeoParquet(this.url).catch((error) => {
      this.#file = null;
      throw error;
    });
    return this.#file;
  }

  /**
   * Streams all features of the file, one batch per row group, e.g. to render them on the globe as they arrive.
   * Feature ids (`${url}_${row index}`) are the same as those of the features loaded in 2D.
   *
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features, e.g. `"EPSG:4326"`.
   * @yields {Array<import("ol/Feature").default>} The features of each row group that have a geometry.
   */
  async *streamFeatures(featureProjection) {
    const { dataProjection, readRows, rowGroups } = await this.#open();
    if (!this.dataProjection) {
      // The file's CRS: unknown codes are looked up and registered.
      await registerProjectionFromCode(dataProjection);
    }
    for (const [rowStart, rowEnd] of rowGroups) {
      yield geoJsonToFeatures(await readRows(rowStart, rowEnd), {
        dataProjection: this.dataProjection ?? dataProjection,
        featureProjection,
        idPrefix: this.url,
      });
    }
  }

  /**
   * Reads all features of the file at once.
   * Feature ids (`${url}_${row index}`) are the same as those of the features loaded in 2D.
   *
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features, e.g. `"EPSG:4326"`.
   * @returns {Promise<Array<import("ol/Feature").default>>} All features of the source.
   */
  async readAllFeatures(featureProjection) {
    const features = [];
    for await (const batch of this.streamFeatures(featureProjection)) {
      features.push(...batch);
    }
    return features;
  }

  /**
   * Adds the features of each row group as it is read.
   *
   * @type {import("ol/featureloader").FeatureLoader}
   * @this {GeoParquet}
   */
  async loader(_extent, _resolution, projection, success, failure) {
    try {
      super.clear();
      const features = [];
      for await (const batch of this.streamFeatures(projection)) {
        super.addFeatures(batch);
        features.push(...batch);
      }
      success(features);
    } catch (error) {
      console.warn(error);
      failure();
    }
  }
}

export default GeoParquet;
