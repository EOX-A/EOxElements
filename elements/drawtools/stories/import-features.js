import { html } from "lit";
import { STORIES_LAYERS_ARRAY } from "../src/enums";

/**
 * Import shapes by drag and drop, paste, or upload to fit the map to them.
 * The programmatic-load button passes `{ fitView: false }` to keep the current view.
 */
export const ImportFeaturesWithEditor = {
  args: {
    for: "eox-map#import",
    "multiple-features": true,
    "import-features": true,
    "show-editor": true,
    "show-list": true,
    storyAdditionalComponents: {
      "eox-map": {
        id: "import",
        style: "width:100%; height:400px;",
        layers: STORIES_LAYERS_ARRAY,
      },
    },
  },
  render: (args) => html`
    <eox-drawtools
      for=${args.for}
      ?multiple-features=${args["multiple-features"]}
      ?import-features=${args["import-features"]}
      ?show-editor=${args["show-editor"]}
      ?show-list=${args["show-list"]}
    ></eox-drawtools>
    <button
      @click=${(event) => {
        const drawtools = event.currentTarget.previousElementSibling;
        const geometry = JSON.stringify({
          type: "Feature",
          geometry: { type: "Point", coordinates: [16.37, 48.21] },
          properties: {},
        });
        drawtools.handleFeatureChange(geometry, true, false, false, {
          fitView: false,
        });
      }}
    >
      Load geometry without moving the map
    </button>
    <eox-map
      id=${args.storyAdditionalComponents["eox-map"].id}
      .layers=${args.storyAdditionalComponents["eox-map"].layers}
      style=${args.storyAdditionalComponents["eox-map"].style}
    ></eox-map>
  `,
};

export default ImportFeaturesWithEditor;
