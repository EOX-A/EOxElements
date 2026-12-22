import TopoJSON from "ol/format/TopoJSON";
import GeoJSON from "ol/format/GeoJSON";
import KML from "ol/format/KML";
import WKT from "ol/format/WKT";
import { createEmpty, extend, isEmpty } from "ol/extent";
import { get as getProjection } from "ol/proj";
import { addNewFeature } from "./";
import { READ_FEATURES_OPTIONS } from "../enums";

/**
 * Normalizes a projection identifier or CRS URN to a registered OpenLayers projection code.
 *
 * @param {string | undefined | null} rawCode
 * @returns {string | undefined}
 */
function resolveKnownProjectionCode(rawCode) {
  if (!rawCode || typeof rawCode !== "string") return undefined;
  const trimmed = rawCode.trim();
  if (!trimmed) return undefined;
  if (/^urn:ogc:def:crs:OGC:[^:]*:CRS84$/i.test(trimmed)) {
    return "EPSG:4326";
  }
  const urnEpsg = trimmed.match(/^urn:ogc:def:crs:EPSG:[^:]*:(\d+)$/i);
  const candidate = urnEpsg
    ? `EPSG:${urnEpsg[1]}`
    : /^\d+$/.test(trimmed)
      ? `EPSG:${trimmed}`
      : trimmed;
  return getProjection(candidate)?.getCode();
}

/**
 * Extracts an explicit CRS / SRID declaration from EWKT (`SRID=xxxx;...`) or legacy GeoJSON `crs`.
 *
 * @param {string} text
 * @returns {{ projection?: string, cleanText: string }}
 */
function extractDeclaredProjection(text) {
  const ewktMatch = text?.match?.(/^\s*SRID\s*=\s*(\d+)\s*;\s*([\s\S]+)$/i);
  if (ewktMatch) {
    return {
      projection: resolveKnownProjectionCode(`EPSG:${ewktMatch[1]}`),
      cleanText: ewktMatch[2],
    };
  }
  if (isGeoJSON(text)) {
    try {
      const parsed = JSON.parse(text);
      const crsName = parsed?.crs?.properties?.name;
      const resolved = resolveKnownProjectionCode(crsName);
      if (resolved) {
        return { projection: resolved, cleanText: text };
      }
    } catch {
      // Handled by formatReader fallback
    }
  }
  return { cleanText: text };
}

/**
 * Determines the projection of parsed features when no explicit `dataProjection` was supplied.
 * Checks explicit EWKT/GeoJSON CRS metadata, format defaults (KML is always EPSG:4326),
 * aggregate feature extents across all geometries, and the active map projection.
 *
 * @param {GeoJSON | KML | TopoJSON | WKT | null} formatReader
 * @param {string} text
 * @param {string} [fallbackMapProjection] - Active map projection code for non-4326 fallback.
 * @returns {string | undefined} - Returns the projection code if determined, otherwise undefined.
 */
export function getProj(formatReader, text, fallbackMapProjection) {
  if (!formatReader || !text) return undefined;
  if (formatReader instanceof KML) {
    return "EPSG:4326";
  }

  const { projection: declared, cleanText } = extractDeclaredProjection(text);
  if (declared) {
    return declared;
  }

  const formatProjection =
    typeof formatReader.readProjection === "function"
      ? formatReader.readProjection(cleanText)?.getCode?.()
      : undefined;
  // GeoJSON.readProjection defaults to EPSG:4326 even when no `crs` member is present,
  // so only trust `readProjection` directly when declared metadata was not ambiguous.
  if (formatProjection && !(formatReader instanceof GeoJSON)) {
    return formatProjection;
  }

  const features = formatReader.readFeatures(cleanText);
  if (!features.length) return undefined;

  const combinedExtent = createEmpty();
  for (const feature of features) {
    const geom = feature?.getGeometry?.();
    if (!geom) continue;
    const geomExtent = geom.getExtent?.();
    if (
      Array.isArray(geomExtent) &&
      geomExtent.length === 4 &&
      geomExtent.every(Number.isFinite)
    ) {
      extend(combinedExtent, geomExtent);
    }
  }

  if (isEmpty(combinedExtent)) {
    return undefined;
  }

  const [minX, minY, maxX, maxY] = combinedExtent;
  if (minX >= -180 && maxX <= 180 && minY >= -90 && maxY <= 90) {
    return "EPSG:4326";
  }

  const normalizedMapProj = resolveKnownProjectionCode(fallbackMapProjection);
  if (normalizedMapProj && normalizedMapProj !== "EPSG:4326") {
    const mapProjExtent = getProjection(normalizedMapProj)?.getExtent?.();
    if (
      !mapProjExtent ||
      (minX >= mapProjExtent[0] &&
        minY >= mapProjExtent[1] &&
        maxX <= mapProjExtent[2] &&
        maxY <= mapProjExtent[3])
    ) {
      return normalizedMapProj;
    }
  }

  return "EPSG:3857";
}

/**
 * This function reads text and attempts to parse it as GeoJSON, KML, TopoJSON, or WKT/EWKT.
 * If successful, it adds the parsed features to the map.
 *
 * @param {string} text - The string containing the geographic data to be parsed.
 * @param {import("ol/layer").Vector} vectorLayer - The vector layer to which the parsed features will be added.
 * @param {import("../main").EOxMap} EOxMap - An instance of EOxMap, used here for context and potentially for further operations like event dispatching.
 * @param {boolean} [replaceFeatures=false] - Optional boolean flag indicating whether to replace the existing features with the new ones.
 * @param {boolean} [animate=true] - Optional boolean flag indicating whether to animate the map on feature change.
 * @param {boolean} [isUser=false] - Whether the parse was user-initiated.
 * @param {boolean} [fitView=true] - Whether to fit the view after adding features.
 * @param {string} [dataProjection] - Explicit CRS of the input text; bypasses heuristic guessing when provided.
 * @returns {void}
 */
export default function parseTextToFeature(
  text,
  vectorLayer,
  EOxMap,
  replaceFeatures = false,
  animate = true,
  isUser = false,
  fitView = true,
  dataProjection,
) {
  try {
    const { projection: declaredProj, cleanText } =
      extractDeclaredProjection(text);
    // Attempt to parse the input text in various formats
    const formatReader = getFormatReader(cleanText);
    if (!formatReader) {
      console.error("Unsupported format or invalid data");
      return;
    }

    const mapProjectionCode =
      typeof EOxMap.projection === "string"
        ? EOxMap.projection
        : EOxMap.map?.getView?.()?.getProjection?.()?.getCode?.();
    const resolvedDataProjection =
      resolveKnownProjectionCode(dataProjection) ||
      declaredProj ||
      getProj(formatReader, cleanText, mapProjectionCode) ||
      READ_FEATURES_OPTIONS.dataProjection;

    // Parse features with the detected format
    const features = formatReader.readFeatures(cleanText, {
      dataProjection: resolvedDataProjection,
      featureProjection: EOxMap.projection,
    });

    // Utilize the previously defined function to add these features to the vector layer
    addNewFeature(
      { features: features },
      vectorLayer,
      EOxMap,
      false,
      replaceFeatures,
      animate,
      isUser,
      fitView,
    );
  } catch (err) {
    console.error("Error parsing data:", err);
  }
}

/**
 * Determines the appropriate format reader for the given text based on its content.
 *
 * @param {string} text - The string containing the geographic data.
 * @returns {GeoJSON | KML | TopoJSON | WKT | null} A format reader if a matching format is detected, otherwise null.
 */
function getFormatReader(text) {
  // Check if the text is in GeoJSON format
  if (isGeoJSON(text)) return new GeoJSON();
  // Check if the text is in KML format
  else if (isKML(text)) return new KML({ extractStyles: false });
  // Check if the text is in TopoJSON format
  else if (isTopoJSON(text)) return new TopoJSON();
  // Check if the text is in WKT format
  else if (isWKT(text)) return new WKT();
  // Return `null` if no known format is detected
  else return null;
}

/**
 * Function to check if a string is valid GeoJSON
 *
 * @param {string} text - The string to be checked.
 * @returns {boolean} - `true` if the string is a valid GeoJSON object, `false` otherwise.
 */
export function isGeoJSON(text) {
  try {
    // Return `null` if no known format is detected
    const obj = JSON.parse(text);

    return obj.type === "FeatureCollection" || obj.type === "Feature";
  } catch (_) {
    return false;
  }
}

/**
 * Function to check if a string is valid KML
 *
 * @param {string} text - The string to be checked.
 * @returns {boolean} - `true` if the string contains KML tags, `false` otherwise.
 */
export function isKML(text) {
  // Return `null` if no known format is detected
  return text.includes("<kml") && text.includes("</kml>");
}

/**
 * Function to check if a string is valid TopoJSON
 *
 * @param {string} text - The string to be checked.
 * @returns {boolean} - `true` if the string is a valid TopoJSON object, `false` otherwise.
 */
export function isTopoJSON(text) {
  try {
    // Return `null` if no known format is detected
    const obj = JSON.parse(text);

    return obj.type === "Topology" && obj.objects;
  } catch (_) {
    return false;
  }
}

/**
 * Function to check if a string is valid WKT
 *
 * @param {string} text - The string to be checked.
 * @returns {boolean} - `true` if the string starts with a known WKT geometry type.
 */
export function isWKT(text) {
  return /^(?:POINT|LINESTRING|POLYGON|MULTIPOINT|MULTILINESTRING|MULTIPOLYGON|GEOMETRYCOLLECTION)\b/i.test(
    text?.trim?.() ?? "",
  );
}
