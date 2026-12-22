/**
 * Renders a FlatGeoBuf layer natively on the 3D globe, loading features in
 * patches for the visible 3D bounding box via HTTP range requests.
 *
 * @returns {object} The story configuration with arguments for the component.
 */
const FlatGeoBufGlobeStory = {
  args: {
    center: [15, 48],
    zoom: 3,
    projection: "EPSG:4326",
    controls: { GlobeSwitcher: {} },
    globeConfig: {
      terrain: true,
      useHighLOD: true,
      stars: {
        px: "globe/stars-plain/px.webp",
        nx: "globe/stars-plain/nx.webp",
        py: "globe/stars-plain/py.webp",
        ny: "globe/stars-plain/ny.webp",
        pz: "globe/stars-plain/pz.webp",
        nz: "globe/stars-plain/nz.webp",
      },
    },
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
          id: "countries",
        },
        source: {
          type: "FlatGeoBuf",
          url: "https://flatgeobuf.org/test/data/countries.fgb",
          attributions: "Countries: flatgeobuf.org",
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
              // FlatGeoBuf features have no id of their own: select by a property,
              // so that the selection matches in 2D and 3D.
              idProperty: "id",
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

export default FlatGeoBufGlobeStory;
