import { fromProjectionCode } from "ol/proj/proj4.js";
import registerProj4 from "./register-proj4.js";

/**
 * Registers a projection by code, looking up unknown definitions on spatialreference.org by default.
 *
 * @param {string | number} code - An authority-qualified code (e.g., 'EPSG:4326') or a numeric EPSG code (e.g., 4326).
 * @returns {Promise<import("ol/proj/Projection").default>} - A promise that resolves to the registered projection.
 */
export default async function registerProjectionFromCode(code) {
  registerProj4();
  return fromProjectionCode(typeof code === "number" ? `EPSG:${code}` : code);
}
