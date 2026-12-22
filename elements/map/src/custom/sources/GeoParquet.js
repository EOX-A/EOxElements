import Vector from "ol/source/Vector.js";
import { bbox } from "ol/loadingstrategy";
import geoJsonToFeatures from "../../helpers/geojson-to-features";
import extentToBoundingBoxes from "../../helpers/extent-to-bounding-boxes";
import registerProjectionFromCode from "../../helpers/register-projection-from-code";

/**
 * @typedef {import("../../types").GeoParquetOptions} GeoParquetOptions
 * @typedef {object} GeoParquetFile - An opened GeoParquet file.
 * @property {string} dataProjection - Projection code of the file's geometries.
 * @property {(rowStart: number, rowEnd: number, filter?: import("hyparquet").ParquetQueryFilter) => Promise<Array<import("geojson").Feature>>} readRows - Reads rows as GeoJSON features.
 * @property {Array<[number, number]>} rowGroups - Row range of each row group.
 * @property {BBoxColumns | null} bboxColumns - The bbox covering columns (GeoParquet 1.1), if the file has them.
 * @typedef {{ xmin: string, ymin: string, xmax: string, ymax: string }} BBoxColumns - Dotted paths of the bbox covering columns, e.g. `"bbox.xmin"`.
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
 * The bbox covering columns of a geometry column (GeoParquet 1.1), as dotted paths.
 *
 * @param {any} column - The `geo` metadata of the geometry column.
 * @returns {BBoxColumns | null} The columns, or `null` without a (complete) bbox covering.
 */
function getBBoxColumns(column) {
  const covering = column?.covering?.bbox;
  const keys = /** @type {const} */ (["xmin", "ymin", "xmax", "ymax"]);
  if (!keys.every((key) => Array.isArray(covering?.[key]))) return null;
  return /** @type {BBoxColumns} */ (
    Object.fromEntries(keys.map((key) => [key, covering[key].join(".")]))
  );
}

/**
 * A filter for the rows whose bbox intersects one of the boxes.
 * hyparquet also skips row groups whose bbox statistics exclude all boxes,
 * without fetching them.
 *
 * @param {Array<import("../../helpers/extent-to-bounding-boxes").BoundingBox>} boxes - Boxes in the data projection.
 * @param {BBoxColumns} columns - The bbox covering columns.
 * @returns {import("hyparquet").ParquetQueryFilter}
 */
function bboxFilter(boxes, columns) {
  return {
    $or: boxes.map(({ minX, minY, maxX, maxY }) => ({
      $and: [
        { [columns.xmin]: { $lte: maxX } },
        { [columns.xmax]: { $gte: minX } },
        { [columns.ymin]: { $lte: maxY } },
        { [columns.ymax]: { $gte: minY } },
      ],
    })),
  };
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
      rowIndex,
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
    bboxColumns: getBBoxColumns(geo.columns?.[geometryColumn]),
    /**
     * Reads rows as GeoJSON features, with their row index as id.
     *
     * @param {number} rowStart - First row (inclusive).
     * @param {number} rowEnd - Last row (exclusive).
     * @param {import("hyparquet").ParquetQueryFilter} [filter] - Only the rows that match.
     * @returns {Promise<Array<import("geojson").Feature>>}
     */
    async readRows(rowStart, rowEnd, filter) {
      const rows = await parquetReadObjects({
        file,
        metadata,
        compressors,
        rowStart,
        rowEnd,
        filter,
        // Filtered rows keep their ids.
        includeRowIndex: true,
      });
      return rows.map((row) => {
        /** @type {Record<string, any>} */
        const properties = {};
        for (const [key, value] of Object.entries(row)) {
          if (key !== geometryColumn) properties[key] = toPropertyValue(value);
        }
        return {
          type: "Feature",
          id: /** @type {any} */ (row)[rowIndex],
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
 * In 2D, files with a bbox covering column (GeoParquet 1.1) are read only where
 * the view is: row groups outside it are skipped by their bbox statistics.
 * The 2D map and the globe share the downloaded bytes.
 */
class GeoParquet extends Vector {
  /** @type {Promise<GeoParquetFile> | null} */
  #file = null;

  /**
   * The read of the whole file in 2D, for files without a bbox covering.
   * @type {Promise<void> | null}
   */
  #allRead = null;

  /**
   * @param {GeoParquetOptions} options
   */
  constructor(options) {
    super({
      attributions: options.attributions,
      wrapX: options.wrapX,
      strategy: bbox,
    });
    this.url = options.url;
    this.dataProjection = options.projection;
    super.setLoader(this.loader);
    // Cleared features are read again.
    this.on("clear", () => {
      this.#allRead = null;
    });
  }

  /**
   * Opens the file once; a failed open is retried on the next call.
   * The file's CRS is registered when no `projection` overrides it.
   *
   * @returns {Promise<GeoParquetFile>}
   */
  #open() {
    this.#file ??= openGeoParquet(this.url)
      .then(async (file) => {
        if (!this.dataProjection) {
          // Unknown codes are looked up and registered.
          await registerProjectionFromCode(file.dataProjection);
        }
        return file;
      })
      .catch((error) => {
        this.#file = null;
        throw error;
      });
    return this.#file;
  }

  /**
   * Reads features one row group at a time.
   *
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features.
   * @param {(file: GeoParquetFile) => import("hyparquet").ParquetQueryFilter | undefined} [getFilter] - Only the rows that match.
   * @yields {Array<import("ol/Feature").default>} The features of each row group that have a geometry.
   */
  async *#readFeatures(featureProjection, getFilter) {
    const file = await this.#open();
    const filter = getFilter?.(file);
    for (const [rowStart, rowEnd] of file.rowGroups) {
      yield geoJsonToFeatures(await file.readRows(rowStart, rowEnd, filter), {
        dataProjection: this.dataProjection ?? file.dataProjection,
        featureProjection,
        idPrefix: this.url,
      });
    }
  }

  /**
   * Streams all features of the file, one batch per row group, e.g. to render them on the globe as they arrive.
   * Feature ids (`${url}_${row index}`) are the same as those of the features loaded in 2D.
   *
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features, e.g. `"EPSG:4326"`.
   * @yields {Array<import("ol/Feature").default>} The features of each row group that have a geometry.
   */
  async *streamFeatures(featureProjection) {
    yield* this.#readFeatures(featureProjection);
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
   * Adds the features of each row group as it is read, skipping those already loaded.
   *
   * @param {AsyncIterable<Array<import("ol/Feature").default>>} batches
   * @returns {Promise<Array<import("ol/Feature").default>>} The added features.
   */
  async #addFeatures(batches) {
    const added = [];
    for await (const batch of batches) {
      const features = batch.filter(
        (feature) => !this.getFeatureById(feature.getId()),
      );
      this.addFeatures(features);
      added.push(...features);
    }
    return added;
  }

  /**
   * Loads the rows in the view extent, or the whole file once if it has no bbox covering.
   *
   * @type {import("ol/featureloader").FeatureLoader}
   * @this {GeoParquet}
   */
  async loader(extent, _resolution, projection, success, failure) {
    try {
      const { bboxColumns } = await this.#open();
      if (!bboxColumns) {
        // Without bbox columns rows can't be told apart by extent: read them all once.
        /** @type {Array<import("ol/Feature").default>} */
        let added = [];
        this.#allRead ??= this.#addFeatures(this.#readFeatures(projection))
          .then((features) => {
            added = features;
          })
          .catch((error) => {
            this.#allRead = null;
            throw error;
          });
        await this.#allRead;
        success(added);
        return;
      }
      const added = await this.#addFeatures(
        this.#readFeatures(projection, (file) =>
          bboxFilter(
            extentToBoundingBoxes(
              extent,
              projection,
              this.dataProjection ?? file.dataProjection,
            ),
            bboxColumns,
          ),
        ),
      );
      success(added);
    } catch (error) {
      console.warn(error);
      failure();
    }
  }
}

export default GeoParquet;
