import { html, render } from "lit";
import { when } from "lit/directives/when.js";
import dayjs from "dayjs";
import dayOfYear from "dayjs/plugin/dayOfYear";
import isoWeek from "dayjs/plugin/isoWeek";
import minMax from "dayjs/plugin/minMax";
import { TIME_CONTROL_DATE_FORMAT } from "../enums";
import { updateExportStatusMethod } from "../methods/timelapse/index.js";

dayjs.extend(dayOfYear);
dayjs.extend(isoWeek);
dayjs.extend(minMax);

/**
 * @typedef {import("../components/timecontrol-timelapse").EOxTimeControlTimelapse} EOxTimeControlTimelapse
 * @typedef {import("@eox/map").EOxMap} EOxMap
 */

/**
 * Generates snapshots (canvas images) from map layers for each time step in the export configuration.
 * Renders each map layer to a canvas, converts it to a data URL, and updates the export configuration
 * with the image URLs. Also updates the preview images in the export dialog.
 *
 * @param {EOxTimeControlTimelapse} EOxTimeControlTimelapse - The timelapse component instance.
 * @param {(index: number) => void} [onSnapshot] - Called after a frame is captured.
 */
export default function snapshotGenerator(EOxTimeControlTimelapse, onSnapshot) {
  const config = EOxTimeControlTimelapse.exportConfig;
  const dialog = EOxTimeControlTimelapse.timelapseComponent;
  if (!config || !dialog) return;
  const EOxTimeControlDate = /** @type {EOxTimeControlDate} */ (
    EOxTimeControlTimelapse.getEOxTimeControl().querySelector(
      ".eox-timecontrol-date",
    )
  );
  const exportImgsComponent = dialog.querySelector(".export-images");
  dialog.querySelectorAll("eox-map.map-view-item").forEach((element) => {
    const map = /** @type {EOxMap} */ (element).map;
    const index = Number(element.getAttribute("data-index"));
    if (config.mapLayers[index]?.img) return;
    const renderComplete = () => {
      if (
        EOxTimeControlTimelapse.exportConfig !== config ||
        EOxTimeControlTimelapse.timelapseComponent !== dialog
      )
        return;
      const mapCanvas = document.createElement("canvas");
      const size = map.getSize();
      mapCanvas.width = size[0];
      mapCanvas.height = size[1];
      const mapContext = mapCanvas.getContext("2d");
      Array.prototype.forEach.call(
        map.getViewport().querySelectorAll(".ol-layer canvas, canvas.ol-layer"),
        function (canvas) {
          if (canvas.width > 0) {
            const opacity =
              canvas.parentNode.style.opacity || canvas.style.opacity;
            mapContext.globalAlpha = opacity === "" ? 1 : Number(opacity);
            let matrix;
            const transform = canvas.style.transform;
            if (transform) {
              matrix = transform
                // eslint-disable-next-line no-useless-escape
                .match(/^matrix\(([^\(]*)\)$/)[1]
                .split(",")
                .map(Number);
            } else {
              matrix = [
                parseFloat(canvas.style.width) / canvas.width,
                0,
                0,
                parseFloat(canvas.style.height) / canvas.height,
                0,
                0,
              ];
            }
            CanvasRenderingContext2D.prototype.setTransform.apply(
              mapContext,
              matrix,
            );
            const backgroundColor = canvas.parentNode.style.backgroundColor;
            if (backgroundColor) {
              mapContext.fillStyle = backgroundColor;
              mapContext.fillRect(0, 0, canvas.width, canvas.height);
            }
            mapContext.drawImage(canvas, 0, 0);
          }
        },
      );
      mapContext.globalAlpha = 1;
      mapContext.setTransform(1, 0, 0, 1, 0, 0);
      const layer = config.mapLayers[index];
      layer.img = mapCanvas.toDataURL();

      const imgComponent = /** @type {HTMLElement} */ (
        exportImgsComponent.children[index]
      );
      imgComponent.classList.remove("loader-image");
      if (config.selectedPreview === index)
        imgComponent.classList.add("selected-preview");
      imgComponent.addEventListener("click", () =>
        EOxTimeControlTimelapse.handleSelectedPreview(index),
      );
      while (imgComponent.firstChild) {
        imgComponent.removeChild(imgComponent.firstChild);
      }

      render(
        html`<img src=${layer.img} alt="Exported map ${index + 1}" /> ${when(
            layer.date,
            () =>
              html`<span
                >${dayjs(layer.date).format(
                  EOxTimeControlDate?.format || TIME_CONTROL_DATE_FORMAT,
                )}</span
              >`,
          )}`,
        imgComponent,
      );
      EOxTimeControlTimelapse.requestUpdate();
      updateExportStatusMethod(EOxTimeControlTimelapse);
      onSnapshot?.(index);
    };
    map.once("rendercomplete", renderComplete);
    map.renderSync();
  });
}
