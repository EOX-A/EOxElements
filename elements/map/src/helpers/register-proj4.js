import { register } from "ol/proj/proj4.js";
import proj4 from "proj4";

/** Registers proj4 definitions, including the CRS84 URN used by legacy GeoJSON. */
export default function registerProj4() {
  const crs84 = "urn:ogc:def:crs:OGC:1.3:CRS84";
  if (!proj4.defs(crs84)) {
    // OpenLayers recognizes this URN, but proj4 needs its definition to register
    // transforms between CRS84 and custom projections.
    proj4.defs(crs84, proj4.defs("EPSG:4326"));
  }
  register(proj4);
}
