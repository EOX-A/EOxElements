import { transformExtent, transform } from "../../helpers/transform";
import { containsCoordinate } from "ol/extent";
import { deserialize } from "flatgeobuf/geojson";
import { fromFeature } from "flatgeobuf/lib/mjs/geojson/feature.js";
import { HttpReader } from "flatgeobuf/lib/mjs/http-reader.js";
import { streamSearch } from "flatgeobuf/lib/mjs/packedrtree.js";
import Config from "flatgeobuf/lib/mjs/config.js";
import Vector from "ol/source/Vector.js";
import GeoJSON from "ol/format/GeoJSON";
import { bbox } from "ol/loadingstrategy";
import { READ_FEATURES_OPTIONS } from "../../enums";

/**
 * @typedef {import("../../types").FlatGeoBufOptions} FlatGeoBufOptions
 * @typedef {{minX: number, minY: number, maxX: number, maxY: number}} FlatGeoBufRect
 * @typedef {{ start: number, end: number, buffer: ArrayBuffer }} CachedByteRange
 * @typedef {object} StreamExtentOptions
 * @property {number} [batchSize=100] - Number of features per yielded batch.
 * @property {Set<string | number>} [skipIds] - Combined feature IDs (`${url}_${id}`) already loaded by the caller; skipped before fetching feature bytes.
 * @property {AbortSignal} [signal] - Cancels pending range requests and iteration.
 */

const MAX_CACHED_FEATURE_CHUNKS = 32;
const CONTENT_RANGE_TOTAL_RE = /^bytes \d+-\d+\/(\d+)$/i;

/**
 * HTTP byte-range client for a single FlatGeoBuf URL.
 * Caches header and R-tree index byte ranges permanently for the source lifetime,
 * keeps a small LRU cache of recent feature chunks (sharing bytes between 2D and 3D),
 * and falls back to slicing an in-memory buffer when a server responds with `200 OK`
 * instead of `206 Partial Content`.
 */
class CachedRangeClient {
  /** @type {string} */
  #url;

  /** @type {ArrayBuffer | null} */
  #fullBuffer = null;

  /** @type {number | null} */
  #fileSize = null;

  /** @type {Array<CachedByteRange>} */
  #indexRanges = [];

  /** @type {Array<CachedByteRange>} */
  #featureRanges = [];

  /** @type {Map<string, Promise<ArrayBuffer>>} */
  #inFlightRanges = new Map();

  /** @type {AbortSignal | null} */
  #activeSignal = null;

  /**
   * @param {string} url
   */
  constructor(url) {
    this.#url = url;
  }

  /**
   * Sets the signal used for subsequent feature range fetches.
   *
   * @param {AbortSignal | null | undefined} signal
   */
  setSignal(signal) {
    this.#activeSignal = signal ?? null;
  }

  /**
   * Looks up a byte range inside a list of cached chunks.
   *
   * @param {Array<CachedByteRange>} ranges
   * @param {number} begin
   * @param {number} targetEnd
   * @returns {ArrayBuffer | null}
   */
  #findInRanges(ranges, begin, targetEnd) {
    for (let i = 0; i < ranges.length; i++) {
      const entry = ranges[i];
      const reachesEnd =
        targetEnd <= entry.end ||
        (this.#fileSize !== null && entry.end >= this.#fileSize);
      if (begin >= entry.start && begin < entry.end && reachesEnd) {
        const offset = begin - entry.start;
        return entry.buffer.slice(
          offset,
          offset +
            Math.min(targetEnd - begin, entry.buffer.byteLength - offset),
        );
      }
    }
    return null;
  }

  /**
   * Fetches a byte range, serving cached header/index/feature slices when available.
   *
   * @param {number} begin
   * @param {number} length
   * @param {string} purpose
   * @returns {Promise<ArrayBuffer>}
   */
  async getRange(begin, length, purpose) {
    const isIndexOrHeader = purpose === "header" || purpose === "index";
    const signal = !isIndexOrHeader ? this.#activeSignal : null;
    if (signal?.aborted) {
      throw signal.reason ?? new DOMException("Aborted", "AbortError");
    }

    if (this.#fullBuffer) {
      return this.#fullBuffer.slice(begin, begin + length);
    }
    if (this.#fileSize !== null && begin >= this.#fileSize) {
      return new ArrayBuffer(0);
    }

    const targetEnd =
      this.#fileSize !== null
        ? Math.min(begin + length, this.#fileSize)
        : begin + length;

    const indexHit = this.#findInRanges(this.#indexRanges, begin, targetEnd);
    if (indexHit) return indexHit;

    const featureHit = this.#findInRanges(
      this.#featureRanges,
      begin,
      targetEnd,
    );
    if (featureHit) return featureHit;

    const rangeKey = `${begin}-${targetEnd - 1}`;
    let pending = this.#inFlightRanges.get(rangeKey);
    if (!pending) {
      pending = (async () => {
        const response = await fetch(this.#url, {
          headers: { Range: `bytes=${rangeKey}` },
        });
        if (!response.ok) {
          throw new Error(
            `HTTP request failed: ${response.status} ${response.statusText}`,
          );
        }

        if (response.status === 200) {
          this.#fullBuffer = await response.arrayBuffer();
          this.#fileSize = this.#fullBuffer.byteLength;
          return this.#fullBuffer.slice(begin, begin + length);
        }

        const contentRange = response.headers.get("Content-Range");
        const sizeMatch = contentRange?.match(CONTENT_RANGE_TOTAL_RE);
        if (sizeMatch) {
          this.#fileSize = Number(sizeMatch[1]);
        }

        const buffer = await response.arrayBuffer();
        const entry = { start: begin, end: begin + buffer.byteLength, buffer };
        if (isIndexOrHeader) {
          this.#indexRanges.push(entry);
        } else {
          this.#featureRanges.push(entry);
          if (this.#featureRanges.length > MAX_CACHED_FEATURE_CHUNKS) {
            this.#featureRanges.shift();
          }
        }
        return buffer;
      })().finally(() => {
        this.#inFlightRanges.delete(rangeKey);
      });
      this.#inFlightRanges.set(rangeKey, pending);
    }

    const buffer = await pending;
    if (signal?.aborted) {
      throw signal.reason ?? new DOMException("Aborted", "AbortError");
    }
    return buffer.slice(0, length);
  }
}

class FlatGeoBuf extends Vector {
  /**
   * Cached indexed HTTP readers per URL (`null` when the file has no spatial index).
   * @type {Map<string, Promise<{ reader: HttpReader, rangeClient: CachedRangeClient } | null>>}
   */
  #readers = new Map();

  /**
   * @param {FlatGeoBufOptions} options
   */
  constructor(options) {
    super({
      attributions: options.attributions,
      wrapX: options.wrapX,
      strategy: bbox,
    });
    this.dataProjection =
      options.projection || READ_FEATURES_OPTIONS.dataProjection;
    this.resourceURLs =
      typeof options.url === "string" ? [options.url] : options.url;
    super.setLoader(this.loader);
  }

  /**
   * Opens and caches the FlatGeoBuf HTTP range reader for a URL once.
   * Returns `null` if the file has no packed R-tree spatial index (`indexNodeSize === 0`).
   *
   * @param {string} url
   * @returns {Promise<{ reader: HttpReader, rangeClient: CachedRangeClient } | null>}
   */
  #openReader(url) {
    let pending = this.#readers.get(url);
    if (!pending) {
      const rangeClient = new CachedRangeClient(url);
      pending = HttpReader.openSource(rangeClient)
        .then((reader) => ({ reader, rangeClient }))
        .catch((error) => {
          if (String(error?.message).includes("No index found")) {
            return null;
          }
          this.#readers.delete(url);
          throw error;
        });
      this.#readers.set(url, pending);
    }
    return pending;
  }

  /**
   * Queries an indexed FlatGeoBuf URL for features intersecting `rect`,
   * skipping any feature IDs already present in `skipIds` before fetching feature bytes.
   *
   * @param {{ reader: HttpReader, rangeClient: CachedRangeClient }} handle
   * @param {string} url
   * @param {FlatGeoBufRect} rect
   * @param {Set<string | number> | undefined} skipIds
   * @param {AbortSignal | undefined} signal
   * @yields {import("geojson").Feature}
   */
  async *#selectRectFeatures(
    { reader, rangeClient },
    url,
    rect,
    skipIds,
    signal,
  ) {
    const treeStart = reader.lengthBeforeTree();
    /**
     * @param {number} offsetIntoTree
     * @param {number} size
     * @returns {Promise<ArrayBuffer>}
     */
    const readNode = (offsetIntoTree, size) => {
      if (signal?.aborted) {
        return Promise.reject(
          signal.reason ?? new DOMException("Aborted", "AbortError"),
        );
      }
      return rangeClient.getRange(treeStart + offsetIntoTree, size, "index");
    };

    const threshold = Config.global.extraRequestThreshold();
    /** @type {Array<Array<[number, number, number]>>} */
    const batches = [];
    /** @type {Array<[number, number, number]>} */
    let currentBatch = [];

    for await (const [featureOffset, featureIdx, rawLength] of streamSearch(
      reader.header.featuresCount,
      reader.header.indexNodeSize,
      rect,
      readNode,
    )) {
      if (signal?.aborted) return;
      if (skipIds?.has(`${url}_${featureIdx}`)) continue;

      const featureLength = rawLength || 4;
      if (currentBatch.length > 0) {
        const prev = currentBatch[currentBatch.length - 1];
        const gap = featureOffset - (prev[0] + prev[1]);
        if (gap > threshold) {
          batches.push(currentBatch);
          currentBatch = [];
        }
      }
      currentBatch.push([featureOffset, featureLength, featureIdx]);
    }
    if (currentBatch.length > 0) {
      batches.push(currentBatch);
    }

    rangeClient.setSignal(signal);
    try {
      for (const batch of batches) {
        if (signal?.aborted) return;
        for await (const { id, feature } of reader.readFeatureBatch(
          batch,
          false,
        )) {
          if (signal?.aborted) return;
          yield /** @type {import("geojson").Feature} */ (
            fromFeature(id, feature, reader.header)
          );
        }
      }
    } finally {
      rangeClient.setSignal(null);
    }
  }

  /**
   * Transforms an OL extent into FlatGeoBuf bounding boxes in `dataProjection`.
   *
   * @param {import("ol/extent").Extent} extent
   * @param {import("ol/proj").ProjectionLike} projection
   * @returns {Array<FlatGeoBufRect>}
   */
  fgbBoundingBoxes(extent, projection) {
    const sourceProjectionCode =
      typeof projection === "string" ? projection : projection.getCode();
    const dataProjectionCode =
      typeof this.dataProjection === "string"
        ? this.dataProjection
        : this.dataProjection.getCode();

    // Unwrapped EPSG:4326 extents (e.g. from the 3D globe across ±180°) split at ±180°
    if (sourceProjectionCode === "EPSG:4326") {
      if (extent[2] - extent[0] >= 360) {
        extent = [-180, extent[1], 180, extent[3]];
      } else if (extent[0] < -180) {
        return [
          ...this.fgbBoundingBoxes(
            [extent[0] + 360, extent[1], 180, extent[3]],
            "EPSG:4326",
          ),
          ...this.fgbBoundingBoxes(
            [-180, extent[1], extent[2], extent[3]],
            "EPSG:4326",
          ),
        ];
      } else if (extent[2] > 180) {
        return [
          ...this.fgbBoundingBoxes(
            [extent[0], extent[1], 180, extent[3]],
            "EPSG:4326",
          ),
          ...this.fgbBoundingBoxes(
            [-180, extent[1], extent[2] - 360, extent[3]],
            "EPSG:4326",
          ),
        ];
      }
    }

    // Use OL's transformExtent with densification (stops)
    // to better handle non-linear transformations (like polar)
    const transformedExtent = transformExtent(
      extent,
      sourceProjectionCode,
      dataProjectionCode,
      50,
    );

    const baseRect = {
      minX: transformedExtent[0],
      minY: transformedExtent[1],
      maxX: transformedExtent[2],
      maxY: transformedExtent[3],
    };

    // If source is not the same as data projection, we perform more robust checks
    if (sourceProjectionCode !== dataProjectionCode) {
      // Check if the extent contains the poles in polar projections
      // Transform pole coordinates to source projection
      const poleNorth = transform([0, 90], "EPSG:4326", sourceProjectionCode);
      const poleSouth = transform([0, -90], "EPSG:4326", sourceProjectionCode);

      const containsNorthPole = containsCoordinate(extent, poleNorth);
      const containsSouthPole = containsCoordinate(extent, poleSouth);

      if (containsNorthPole || containsSouthPole) {
        // If it contains a pole, the extent in 4326 should cover all longitudes
        baseRect.minX = -180;
        baseRect.maxX = 180;
        if (containsNorthPole) {
          baseRect.maxY = 90;
        }
        if (containsSouthPole) {
          baseRect.minY = -90;
        }
        return [baseRect];
      }

      // Antimeridian check
      const normalizeLon = (lon) => ((((lon + 180) % 360) + 360) % 360) - 180;
      const stops = 10;
      const segments = [
        [
          [extent[0], extent[1]],
          [extent[0], extent[3]],
        ], // left edge
        [
          [extent[2], extent[1]],
          [extent[2], extent[3]],
        ], // right edge
        [
          [extent[0], extent[1]],
          [extent[2], extent[1]],
        ], // bottom edge
        [
          [extent[0], extent[3]],
          [extent[2], extent[3]],
        ], // top edge
      ];
      let crossesAntimeridian = false;
      let minLonPos = 180;
      let maxLonNeg = -180;
      let hasPos = false;
      let hasNeg = false;

      for (const [start, end] of segments) {
        let prevLon = null;
        for (let i = 0; i <= stops; i++) {
          const coords = [
            start[0] + (end[0] - start[0]) * (i / stops),
            start[1] + (end[1] - start[1]) * (i / stops),
          ];
          const lon = normalizeLon(
            transform(coords, sourceProjectionCode, dataProjectionCode)[0],
          );
          if (lon >= 0) {
            minLonPos = Math.min(minLonPos, lon);
            hasPos = true;
          } else {
            maxLonNeg = Math.max(maxLonNeg, lon);
            hasNeg = true;
          }
          if (prevLon !== null && Math.abs(lon - prevLon) > 180) {
            crossesAntimeridian = true;
          }
          prevLon = lon;
        }
      }

      if (crossesAntimeridian && hasPos && hasNeg) {
        // If we've crossed the antimeridian (180/-180),
        // we return two boxes: one for the positive side and one for the negative side.
        return [
          { ...baseRect, minX: minLonPos, maxX: 180 },
          { ...baseRect, minX: -180, maxX: maxLonNeg },
        ];
      }
    }

    return [baseRect];
  }

  /**
   * Reads the features of all urls one by one, optionally limited to bounding boxes.
   * Ids combine url and feature id, so features found in several boxes are
   * kept once, while features from different urls stay apart.
   *
   * @param {Array<FlatGeoBufRect> | null} rects - Bounding boxes in data projection; `null` streams the whole files.
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features.
   * @param {{ skipIds?: Set<string | number>, signal?: AbortSignal }} [options]
   * @yields {import("ol/Feature").default} The features, one by one.
   */
  async *#iterateFeatures(rects, featureProjection, options = {}) {
    const { skipIds, signal } = options;
    const usedIds = new Set(skipIds);
    let fallbackCounter = 0;
    const geoJsonFormat = new GeoJSON({
      featureProjection,
      dataProjection: this.dataProjection,
    });

    for (const url of this.resourceURLs) {
      if (signal?.aborted) return;
      const handle = rects ? await this.#openReader(url) : null;
      const effectiveRects = handle ? rects : [null];

      for (const rect of effectiveRects ?? [null]) {
        if (signal?.aborted) return;
        if (rect && (rect.minX === -Infinity || rect.maxX === Infinity))
          continue;
        // Stops the download when the reading stops early.
        const controller = new AbortController();
        const onAbort = () => controller.abort();
        signal?.addEventListener("abort", onAbort, { once: true });
        try {
          let iter;
          if (rect && handle) {
            // Range requests: cached header/index + only new features in the box.
            iter = this.#selectRectFeatures(
              handle,
              url,
              rect,
              usedIds,
              controller.signal,
            );
          } else {
            // Without a box (or without an R-tree index), stream the whole file.
            const response = await fetch(url, { signal: controller.signal });
            if (!response.ok || !response.body) {
              throw new Error(`Failed to fetch ${url}: ${response.status}`);
            }
            iter = deserialize(response.body);
          }
          for await (const feature of iter) {
            if (signal?.aborted) return;
            const olFeature = /** @type {import("ol/Feature").default} */ (
              geoJsonFormat.readFeature(feature)
            );
            const id = olFeature.getId();

            const actualId =
              id !== null && id !== undefined ? id : fallbackCounter++;
            const combinedId = `${url}_${actualId}`;
            if (usedIds.has(combinedId)) {
              continue;
            }
            usedIds.add(combinedId);

            olFeature.setId(combinedId);
            yield olFeature;
          }
        } finally {
          signal?.removeEventListener("abort", onAbort);
          controller.abort();
        }
      }
    }
  }

  /**
   * Streams features intersecting `extent` in batches via HTTP range requests,
   * reusing the cached R-tree index and skipping feature IDs in `options.skipIds`
   * before requesting their geometry bytes.
   *
   * @param {import("ol/extent").Extent} extent - View extent in `projection`.
   * @param {import("ol/proj").ProjectionLike} projection - Projection of `extent`, e.g. `"EPSG:4326"`.
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features, e.g. `"EPSG:4326"`.
   * @param {StreamExtentOptions} [options] - Batch size, already-loaded IDs to skip, and abort signal.
   * @yields {Array<import("ol/Feature").default>} Batches of newly loaded features.
   */
  async *streamFeaturesInExtent(
    extent,
    projection,
    featureProjection,
    options = {},
  ) {
    const { batchSize = 100, skipIds, signal } = options;
    const rects = this.fgbBoundingBoxes(extent, projection);
    /** @type {Array<import("ol/Feature").default>} */
    let batch = [];
    for await (const feature of this.#iterateFeatures(
      rects,
      featureProjection,
      { skipIds, signal },
    )) {
      batch.push(feature);
      if (batch.length >= batchSize) {
        yield batch;
        batch = [];
      }
    }
    if (batch.length) yield batch;
  }

  /**
   * Streams all features of all urls in batches, decoded while the files download,
   * e.g. to render them on the globe as they arrive.
   * Feature ids are the same as those of the features loaded in 2D.
   * Stopping the iteration early (e.g. `break`) cancels the download.
   *
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features, e.g. `"EPSG:4326"`.
   * @param {number} [batchSize=100] - Number of features per batch; the last batch may be smaller.
   * @yields {Array<import("ol/Feature").default>} Batches of features.
   */
  async *streamFeatures(featureProjection, batchSize = 100) {
    /** @type {Array<import("ol/Feature").default>} */
    let batch = [];
    for await (const feature of this.#iterateFeatures(
      null,
      featureProjection,
    )) {
      batch.push(feature);
      if (batch.length >= batchSize) {
        yield batch;
        batch = [];
      }
    }
    if (batch.length) yield batch;
  }

  /**
   * Reads all features of all urls at once.
   * Feature ids are the same as those of the features loaded in 2D.
   *
   * @param {import("ol/proj").ProjectionLike} featureProjection - Projection of the returned features, e.g. `"EPSG:4326"`.
   * @returns {Promise<Array<import("ol/Feature").default>>} All features of the source.
   */
  readAllFeatures(featureProjection) {
    return this.#collectFeatures(null, featureProjection);
  }

  /**
   * Collects the features of `#iterateFeatures` into one array.
   *
   * @param {Array<FlatGeoBufRect> | null} rects
   * @param {import("ol/proj").ProjectionLike} featureProjection
   * @returns {Promise<Array<import("ol/Feature").default>>}
   */
  async #collectFeatures(rects, featureProjection) {
    const features = [];
    for await (const feature of this.#iterateFeatures(
      rects,
      featureProjection,
    )) {
      features.push(feature);
    }
    return features;
  }

  /**
   * True while the 2D `bbox` loader is swapping its own feature set via `super.clear()`.
   * @type {boolean}
   */
  isReloading = false;

  /**
   * @type {import("ol/featureloader").FeatureLoader}
   * @this {FlatGeoBuf}
   */
  async loader(extent, _, projection, success, failure) {
    const rects = this.fgbBoundingBoxes(extent, projection);
    try {
      const features = await this.#collectFeatures(rects, projection);
      this.isReloading = true;
      try {
        super.clear();
      } finally {
        this.isReloading = false;
      }
      super.addFeatures(features);
      success(features);
    } catch (_) {
      failure();
    }
  }
}

export default FlatGeoBuf;
