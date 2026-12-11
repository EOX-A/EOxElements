/**
 * Renders a layer with a Shapefile source, in 2D and on the 3D globe.
 *
 * @returns {object} The story configuration with arguments for the component.
 */
const ShapefileStory = {
  args: {
    center: [15, 48],
    zoom: 2,
    controls: { GlobeSwitcher: {} },
    layers: [
      {
        type: "Vector",
        properties: {
          id: "ShapefileLayer",
        },
        source: {
          type: "Shapefile",
          url: "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/110m_cultural/ne_110m_admin_0_countries.shp",
          attributions: "Countries: Natural Earth",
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
      {
        type: "Tile",
        properties: {
          id: "osm",
        },
        source: {
          type: "OSM",
        },
      },
    ],
    storyCodeBefore: `import "@eox/map/src/plugins/advancedLayersAndSources";
import "@eox/map/src/plugins/globe";`,
  },
};

export default ShapefileStory;
