import { html } from "lit";
import { registerProjection } from "@eox/map/src/helpers";
import { STORY_ARGS } from "../src/enums.js";

registerProjection(
  "EPSG:3035",
  "+proj=laea +lat_0=52 +lon_0=10 +x_0=4321000 +y_0=3210000 +ellps=GRS80 +units=m +no_defs",
);

const dates = ["2022-12-05", "2023-04-10"];
const [osm, wind] = STORY_ARGS.layers;

/** Give each frame its own WMS parameters so the dates stay independent. */
const layersForDate = (date) => [
  osm,
  {
    ...wind,
    properties: {
      ...wind.properties,
      timeControlValues: dates.map((date) => ({ date })),
    },
    opacity: 0.65,
    source: {
      ...wind.source,
      projection: "EPSG:3857",
      params: { ...wind.source.params, TIME: date },
    },
  },
];

/** Compare winter and spring wind over Germany in the same projected view. */
const TimelapseProjectionStory = {
  render: () => html`
    <p>
      The map shows wind at 10 m over Germany on 5 December 2022. Click
      <strong>Timelapse</strong> to compare it with 10 April 2023 in EPSG:3035.
    </p>
    <eox-map
      id="timelapse-germany"
      style="width: 100%; height: 400px;"
      projection="EPSG:3035"
      .center=${[4321000, 3210000]}
      .zoom=${6}
      .layers=${layersForDate(dates[0])}
    ></eox-map>
    <eox-timecontrol
      for="eox-map#timelapse-germany"
      external-map-rendering
      .initDate=${dates}
    >
      <eox-timecontrol-timelapse
        @export=${({ detail }) =>
          detail.generate({
            mapLayers: dates.map((date) => ({
              date,
              layers: layersForDate(date),
            })),
          })}
      ></eox-timecontrol-timelapse>
    </eox-timecontrol>
  `,
};

export default TimelapseProjectionStory;
