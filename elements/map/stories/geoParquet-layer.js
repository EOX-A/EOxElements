/**
 * Renders a layer with a GeoParquet source, in 2D and on the 3D globe.
 *
 * @returns {object} The story configuration with arguments for the component.
 */
const GeoParquetStory = {
  args: {
    center: [-40, 30],
    zoom: 1,
    controls: { GlobeSwitcher: {} },
    layers: [
      {
        type: "Tile",
        properties: {
          id: "osm",
        },
        source: {
          type: "OSM",
        },
      },
      {
        type: "Vector",
        properties: {
          id: "GeoParquetLayer",
        },
        source: {
          type: "GeoParquet",
          url: "https://raw.githubusercontent.com/opengeospatial/geoparquet/main/examples/example.parquet",
          attributions: "Countries: Natural Earth, via the GeoParquet examples",
        },
        style: {
          "stroke-color": "#004170",
          "stroke-width": 1,
          "fill-color": "rgba(0, 65, 112, 0.3)",
        },
        interactions: [
          {
            type: "select",
            options: {
              id: "selectCountry",
              condition: "click",
              style: {
                "stroke-color": "white",
                "stroke-width": 3,
              },
            },
          },
        ],
      },
    ],
    storyCodeBefore: `import "@eox/map/src/plugins/advancedLayersAndSources";
import "@eox/map/src/plugins/globe";`,
  },
};

export default GeoParquetStory;
