import { html, nothing, render } from "lit";
import { snapshotGenerator } from "../../helpers/index.js";

/**
 * Render export maps in frame order, starting the next batch only after every
 * map in the current batch has produced a snapshot.
 * @param {import("../../components/timecontrol-timelapse").EOxTimeControlTimelapse} timelapse - Current export component.
 * @returns {() => void} Releases the active maps when the dialog closes.
 */
export default function renderExportMapsMethod(timelapse) {
  const dialog = timelapse.timelapseComponent;
  const config = timelapse.exportConfig;
  const host = /** @type {HTMLElement} */ (
    dialog.querySelector(".export-maps")
  );
  const view = timelapse.getEOxTimeControl()?.eoxMap?.map.getView();
  const projection = view?.getProjection().getCode();
  const center = view?.getCenter();
  const zoom = view?.getZoom();
  const size = timelapse.mapBatchSize;
  const batched = Number.isInteger(size) && size > 0;
  const frames = config.mapLayers.map((layer, index) => ({ layer, index }));
  const pending = batched ? frames.filter(({ layer }) => !layer.img) : frames;

  // Keep a single full-sized preview after the rendering maps are released.
  if (batched) {
    const preview = new Image();
    preview.className = "map-view-item selected-map";
    preview.alt = "Timelapse preview";
    if (frames[0].layer.img) preview.src = frames[0].layer.img;
    else preview.hidden = true;
    host.before(preview);
    host.style.visibility = "hidden";
  }

  function releaseMaps() {
    for (const element of host.querySelectorAll("eox-map")) {
      /** @type {import("@eox/map").EOxMap} */ (element).map.dispose();
    }
    render(nothing, host);
  }

  function loadBatch(start) {
    const batch = batched ? pending.slice(start, start + size) : pending;
    if (!batch.length) return;
    render(
      batch.map(
        ({ layer, index }) => html`
          <eox-map
            class="map-view-item ${!batched && config.selectedPreview === index
              ? "selected-map"
              : ""}"
            data-index=${index}
            .projection=${projection}
            .layers=${layer.layers}
            .center=${layer.center ?? center}
            .zoom=${layer.zoom ?? zoom}
            prevent-scroll
          ></eox-map>
        `,
      ),
      host,
    );

    // Let the newly connected maps initialize before requesting a render.
    setTimeout(() => {
      if (
        timelapse.timelapseComponent !== dialog ||
        timelapse.exportConfig !== config
      )
        return;
      let remaining = batch.length;
      snapshotGenerator(timelapse, (index) => {
        if (!batched) return;
        if (index === config.selectedPreview)
          timelapse.handleSelectedPreview(index);
        if (--remaining) return;
        // Finish the OpenLayers render event before disposing its map.
        queueMicrotask(() => {
          if (timelapse.timelapseComponent !== dialog) return;
          releaseMaps();
          loadBatch(start + batch.length);
        });
      });
    });
  }

  loadBatch(0);
  return releaseMaps;
}
