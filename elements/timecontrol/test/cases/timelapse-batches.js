import TimelapseBatchesStory from "../../stories/timelapse-batches.js";

/** Verify opt-in batching, preview order and GIF export after reopening the dialog. */
export default function exportTimelapseBatches() {
  cy.intercept(
    /https:\/\/(?:[\w.]+\.openstreetmap\.org|services\.sentinel-hub\.com)\//,
    {
      fixture: "./map/test/fixtures/tiles/wms/wms0.png",
      headers: { "access-control-allow-origin": "*" },
    },
  );
  cy.mount(TimelapseBatchesStory.render());
  cy.get("eox-timecontrol-timelapse")
    .shadow()
    .find("button")
    .should("be.enabled");

  const batches = [];
  cy.get("eox-timecontrol-timelapse").then(([timelapse]) => {
    const size = timelapse.mapBatchSize;
    expect(size).to.equal(2);

    // Only positive integers enable batching.
    timelapse.removeAttribute("map-batch-size");
    for (const value of [null, "", "0", "-1", "1.5", "invalid"]) {
      if (value !== null) timelapse.setAttribute("map-batch-size", value);
      timelapse.generateExport({ mapLayers: [{ layers: [] }, { layers: [] }] });
      expect(
        timelapse.timelapseComponent.querySelectorAll("eox-map"),
      ).to.have.length(2);
      timelapse.handleExportClose();
    }

    // Interrupt a single-map batch before starting the five-frame export.
    timelapse.mapBatchSize = 1;
    timelapse.handleExport();
    const dialog = timelapse.timelapseComponent;
    expect(dialog.querySelectorAll("eox-map")).to.have.length(1);
    timelapse.handleExportClose();
    expect(dialog.querySelectorAll("eox-map")).to.have.length(0);

    timelapse.mapBatchSize = size;
    timelapse.handleExport();
    const host = timelapse.timelapseComponent.querySelector(".export-maps");
    expect(host.clientHeight, "map rendering area").to.be.greaterThan(0);
    const recordBatch = () => {
      const maps = [...host.querySelectorAll("eox-map")];
      if (!maps.length) return;
      const loaded = timelapse.exportConfig.mapLayers.filter(
        (frame) => frame.img,
      ).length;
      batches.push({
        loaded,
        indices: maps.map((map) => Number(map.dataset.index)),
      });
    };
    recordBatch();
    const observer = new MutationObserver(recordBatch);
    observer.observe(host, { childList: true });

    cy.get(".timecontrol-export-status").should(
      "contain",
      "(5/5) — Ready to export",
    );
    cy.get(".map-view eox-map")
      .should("not.exist")
      .then(() => {
        observer.disconnect();
        expect(batches).to.deep.equal([
          { loaded: 0, indices: [0, 1] },
          { loaded: 2, indices: [2, 3] },
          { loaded: 4, indices: [4] },
        ]);
      });
  });

  cy.get("eox-timecontrol-timelapse").then(([timelapse]) => {
    const frames = timelapse.exportConfig.mapLayers;
    const dates = frames.map((frame) => frame.layers[1].source.params.TIME);
    expect(dates).to.deep.equal([
      "2022-12-05",
      "2023-01-05",
      "2023-02-05",
      "2023-03-05",
      "2023-04-05",
    ]);
    cy.get(".export-images span").should(($labels) => {
      expect(
        [...$labels].map((label) => label.textContent.trim()),
      ).to.deep.equal(dates);
    });

    cy.get(".export-images img").eq(3).click();
    cy.get(".map-view img").should("have.attr", "src", frames[3].img);
    cy.clock();
    cy.get(".timecontrol-export-play-pause").click();
    cy.tick(1000);
    cy.get(".selected-preview span").should("have.text", dates[4]);
    cy.get(".timecontrol-export-play-pause").click();
    cy.clock().then((clock) => clock.restore());
  });

  cy.window().then((win) => {
    cy.stub(win.HTMLAnchorElement.prototype, "click").as("download");
  });
  cy.get(".timecontrol-export .export-btn").click();
  cy.get("@download", { timeout: 15000 }).should("have.been.calledOnce");
  cy.get(".timecontrol-export-status").should("contain", "GIF export complete");
}
