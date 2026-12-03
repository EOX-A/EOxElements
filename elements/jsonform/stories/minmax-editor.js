/**
 * Story for MinMaxEditor custom input
 */
import { html } from "lit";
import minmaxSchema from "./public/minmaxSchema.json";

export const scaledMinMaxEditorStory = {
  args: {
    schema: {
      type: "object",
      properties: {
        range: {
          type: "object",
          title: "NO2 (10^14 molecules/cm²)",
          format: "minmax",
          options: { displayUnitMultiplier: 1e-14 },
          properties: {
            min: { type: "number", default: 0, minimum: 0, step: 2e13 },
            max: {
              type: "number",
              default: 3.7e15,
              maximum: 4.64e15,
              step: 2e13,
            },
          },
        },
      },
    },
  },
};

export default {
  args: {
    schema: minmaxSchema,
  },
  render: (args) => html`
    <eox-jsonform .schema=${args.schema}></eox-jsonform>
  `,
};
