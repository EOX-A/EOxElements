import TimelapseProjectionStory from "../../stories/timelapse-projection.js";

/** Frames without a center or zoom should inherit the projected view over Germany. */
export default function exportProjectedTimelapse() {
  const tile = { fixture: "./map/test/fixtures/tiles/osm/0/0/0.png" };
  cy.intercept("https://*.openstreetmap.org/**", tile);
  cy.intercept("https://services.sentinel-hub.com/**", tile);
  cy.mount(TimelapseProjectionStory.render());

  cy.get("eox-timecontrol-timelapse").shadow().find("button").click();
  cy.get(".export-images img").should("have.length", 2);
  cy.get(".map-view-item")
    .should("have.length", 2)
    .each(([frame], index) => {
      const view = frame.map.getView();
      expect(view.getProjection().getCode()).to.equal("EPSG:3035");
      expect(view.getCenter()).to.deep.equal([4321000, 3210000]);
      expect(view.getZoom()).to.equal(6);
      const wind = frame.getLayerById("AWS_VIS_WIND_V_10M").getSource();
      expect(wind.getParams().TIME).to.equal(
        ["2022-12-05", "2023-04-10"][index],
      );
    });
}
