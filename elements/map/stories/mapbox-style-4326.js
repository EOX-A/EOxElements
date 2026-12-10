/**
 * Renders a Mapbox Style layer in `EPSG:4326` (`WorldCRS84Quad` / `WGS84`).
 * `MapboxStyle` automatically inherits the map's `projection` and configures
 * the 2x1 `WorldCRS84Quad` tile grid when `EPSG:4326` is used.
 *
 * @returns {object} The story configuration with arguments for the component.
 */
const MapboxStyle4326Story = {
  args: {
    projection: "EPSG:4326",
    center: [16.3738, 48.2082],
    zoom: 5,
    layers: [
      {
        type: "MapboxStyle",
        properties: {
          id: "mapboxStyle4326",
          title: "EOX Terrain Light (EPSG:4326)",
          mapboxStyle: {
            version: 8,
            sources: {
              "terrain-light": {
                type: "raster",
                tiles: [
                  "https://tiles.maps.eox.at/wmts/1.0.0/terrain-light/default/WGS84/{z}/{y}/{x}.jpg",
                ],
                tileSize: 256,
                attribution:
                  "Terrain light © EOX IT Services GmbH (Contains modified Copernicus Sentinel data)",
              },
              vienna: {
                type: "geojson",
                data: {
                  type: "FeatureCollection",
                  features: [
                    {
                      type: "Feature",
                      geometry: {
                        type: "Point",
                        coordinates: [16.3738, 48.2082],
                      },
                      properties: { name: "Vienna" },
                    },
                  ],
                },
              },
            },
            layers: [
              {
                id: "terrain-light-base",
                type: "raster",
                source: "terrain-light",
                minzoom: 0,
                maxzoom: 18,
              },
              {
                id: "vienna-point",
                type: "circle",
                source: "vienna",
                paint: {
                  "circle-radius": 8,
                  "circle-color": "#004170",
                  "circle-stroke-width": 2,
                  "circle-stroke-color": "#ffffff",
                },
              },
            ],
          },
        },
      },
    ],
    storyCodeBefore: `import "@eox/map/src/plugins/advancedLayersAndSources"`,
  },
};

export default MapboxStyle4326Story;
