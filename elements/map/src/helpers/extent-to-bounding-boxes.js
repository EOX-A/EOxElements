import { containsCoordinate } from "ol/extent";
import { transform, transformExtent } from "./transform";

/**
 * @typedef {{minX: number, minY: number, maxX: number, maxY: number}} BoundingBox
 */

/**
 * Transforms a view extent into bounding boxes in the data projection, e.g. to query
 * spatially indexed files (FlatGeoBuf, GeoParquet). A view that contains a pole gives
 * one box over all longitudes; a view that crosses the antimeridian gives two boxes,
 * one on each side.
 *
 * @param {import("ol/extent").Extent} extent - The extent in the view projection.
 * @param {import("ol/proj").ProjectionLike} projection - The view projection.
 * @param {import("ol/proj").ProjectionLike} dataProjection - The projection of the data.
 * @returns {Array<BoundingBox>} The bounding boxes in the data projection.
 */
export default function extentToBoundingBoxes(
  extent,
  projection,
  dataProjection,
) {
  const sourceProjectionCode =
    typeof projection === "string" ? projection : projection.getCode();
  const dataProjectionCode =
    typeof dataProjection === "string"
      ? dataProjection
      : dataProjection.getCode();

  // Unwrapped EPSG:4326 extents (e.g. from the 3D globe across ±180°) split at ±180°
  if (sourceProjectionCode === "EPSG:4326") {
    if (extent[2] - extent[0] >= 360) {
      extent = [-180, extent[1], 180, extent[3]];
    } else if (extent[0] < -180) {
      return [
        ...extentToBoundingBoxes(
          [extent[0] + 360, extent[1], 180, extent[3]],
          "EPSG:4326",
          dataProjectionCode,
        ),
        ...extentToBoundingBoxes(
          [-180, extent[1], extent[2], extent[3]],
          "EPSG:4326",
          dataProjectionCode,
        ),
      ];
    } else if (extent[2] > 180) {
      return [
        ...extentToBoundingBoxes(
          [extent[0], extent[1], 180, extent[3]],
          "EPSG:4326",
          dataProjectionCode,
        ),
        ...extentToBoundingBoxes(
          [-180, extent[1], extent[2] - 360, extent[3]],
          "EPSG:4326",
          dataProjectionCode,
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
