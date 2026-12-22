import { getProj } from "../../../src/helpers/parse-text";
import GeoJSON from "ol/format/GeoJSON";
import WKT from "ol/format/WKT";
import registerProjection from "../../../src/helpers/register-projection";

const checkGetProj = () => {
  const geojson = JSON.stringify({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [10, 10],
              [20, 10],
              [20, 20],
              [10, 20],
              [10, 10],
            ],
          ],
        },
        properties: {},
      },
    ],
  });
  const proj = getProj(new GeoJSON(), geojson);
  expect(proj).to.be.equal("EPSG:4326");

  const geojson2 = JSON.stringify({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [200, 10],
              [210, 10],
              [210, 20],
              [200, 20],
              [200, 10],
            ],
          ],
        },
        properties: {},
      },
    ],
  });
  const proj2 = getProj(new GeoJSON(), geojson2);
  expect(proj2).to.be.equal("EPSG:3857");

  // Multi-feature collection where feature 0 fits lon/lat but feature 1 is projected
  const mixedFeatures = JSON.stringify({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: { type: "Point", coordinates: [5, 5] },
        properties: {},
      },
      {
        type: "Feature",
        geometry: { type: "Point", coordinates: [500000, 5000000] },
        properties: {},
      },
    ],
  });
  expect(getProj(new GeoJSON(), mixedFeatures)).to.equal("EPSG:3857");

  // EWKT explicit SRID and custom map projection fallback
  registerProjection(
    "EPSG:3035",
    "+proj=laea +lat_0=52 +lon_0=10 +x_0=4321000 +y_0=3210000 +ellps=GRS80 +units=m +no_defs",
  );
  expect(getProj(new WKT(), "SRID=3035;POINT(0 0)")).to.equal("EPSG:3035");
  expect(getProj(new WKT(), "POINT(4321000 3210000)", "EPSG:3035")).to.equal(
    "EPSG:3035",
  );
};

export default checkGetProj;
