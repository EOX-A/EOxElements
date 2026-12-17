import GeoJSON from "ol/format/GeoJSON.js";

/**
 * Reads GeoJSON features into OL features with stable ids.
 * Features without an id get their index, and every id is prefixed with `idPrefix`
 * (e.g. the source url), so reading the same file again gives the same ids.
 *
 * @param {Array<import("geojson").Feature>} geoJsonFeatures - The GeoJSON features.
 * @param {object} options
 * @param {import("ol/proj").ProjectionLike} options.dataProjection - Projection of the GeoJSON coordinates.
 * @param {import("ol/proj").ProjectionLike} options.featureProjection - Projection of the returned features.
 * @param {string} options.idPrefix - Prefix of the feature ids.
 * @returns {Array<import("ol/Feature").default>} The features that have a geometry.
 */
export default function geoJsonToFeatures(
  geoJsonFeatures,
  { dataProjection, featureProjection, idPrefix },
) {
  const format = new GeoJSON({ dataProjection, featureProjection });
  return geoJsonFeatures.flatMap((geoJsonFeature, index) => {
    if (!geoJsonFeature.geometry) return [];
    const feature = /** @type {import("ol/Feature").default} */ (
      format.readFeature(geoJsonFeature)
    );
    feature.setId(`${idPrefix}_${geoJsonFeature.id ?? index}`);
    return [feature];
  });
}
