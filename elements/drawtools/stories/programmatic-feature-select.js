/**
 * Component demonstrating programmatic feature selection and restoration on a vector layer via `selectFeatures`.
 */
import { html } from "lit";
import { STORIES_MAP_STYLE, STORIES_VECTOR_LAYERS } from "../src/enums";

export const ProgrammaticFeatureSelect = {
  args: {
    for: "eox-map#programmatic-select",
    multipleFeatures: true,
    type: "Polygon",
    layerId: "regions",
    showList: true,
    featureName: "Region",
    featureNameKey: "ECO_NAME",
    featureStyles: {
      layer: {
        "fill-color": "#16A105A0",
        "stroke-color": "#16A105",
        "stroke-width": 2.5,
      },
    },
    drawupdate: (e) => {
      console.log("drawUpdate:", e.detail);
    },
    storyAdditionalComponents: {
      "eox-map": {
        id: "programmatic-select",
        style: STORIES_MAP_STYLE,
        layers: STORIES_VECTOR_LAYERS,
      },
    },
  },
  render: (args) => html`
    <div style="margin-bottom: 8px; display: flex; gap: 8px;">
      <button
        @click=${() => {
          const drawtools = /** @type {import("../src/main").EOxDrawTools} */ (
            document.querySelector(
              'eox-drawtools[for="eox-map#programmatic-select"]',
            )
          );
          drawtools?.selectFeatures(
            ["East Siberian taiga", "Boreal forests/taiga"],
            { featureProperty: "ECO_NAME" },
          );
        }}
      >
        Select Regions Programmatically
      </button>
      <button
        @click=${() => {
          const drawtools = /** @type {import("../src/main").EOxDrawTools} */ (
            document.querySelector(
              'eox-drawtools[for="eox-map#programmatic-select"]',
            )
          );
          drawtools?.selectFeatures([]);
        }}
      >
        Clear Selection
      </button>
    </div>
    <eox-drawtools
      for="${args.for}"
      .multipleFeatures=${args.multipleFeatures}
      .type=${args.type}
      layer-id="${args.layerId}"
      ?show-list=${args.showList}
      .featureStyles=${args.featureStyles}
      .featureName=${args.featureName}
      .featureNameKey=${args.featureNameKey}
      @drawupdate=${args.drawupdate}
    ></eox-drawtools>
    <eox-map
      id="${args.storyAdditionalComponents["eox-map"].id}"
      style="${args.storyAdditionalComponents["eox-map"].style}"
      .layers=${args.storyAdditionalComponents["eox-map"].layers}
    ></eox-map>
  `,
};

export default ProgrammaticFeatureSelect;
