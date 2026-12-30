import { html } from "lit";
import { STORY_ARGS } from "../src/enums.js";

const [osm, wind] = STORY_ARGS.layers;
const dates = [
  "2022-12-05",
  "2023-01-05",
  "2023-02-05",
  "2023-03-05",
  "2023-04-05",
];

/** Compare monthly wind patterns in two pairs and a final single frame. */
const TimelapseBatchesStory = {
  render: () => html`
    <p>
      Click <strong>Timelapse</strong> to load five wind maps in batches of two.
      Press play to compare wind patterns across Europe on the fifth of each
      month from December 2022 through April 2023.
    </p>
    <eox-map
      id="timelapse-batches"
      style="width: 100%; height: 400px;"
      .center=${STORY_ARGS.center}
      .zoom=${STORY_ARGS.zoom}
      .layers=${[
        osm,
        {
          ...wind,
          opacity: 0.65,
          properties: {
            ...wind.properties,
            timeControlValues: dates.map((date) => ({ date })),
          },
        },
      ]}
    ></eox-map>
    <eox-timecontrol
      for="#timelapse-batches"
      .initDate=${[dates[0], dates.at(-1)]}
    >
      <eox-timecontrol-timelapse map-batch-size="2"></eox-timecontrol-timelapse>
    </eox-timecontrol>
  `,
};

export default TimelapseBatchesStory;
