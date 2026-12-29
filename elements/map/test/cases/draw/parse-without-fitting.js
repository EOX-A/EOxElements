import { html } from "lit";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";

export default function parseWithoutFitting() {
  cy.mount(html`<eox-map .center=${[0, 0]} .zoom=${4}></eox-map>`);

  cy.get("eox-map").then(([map]) => {
    const geometry = JSON.stringify({
      type: "Feature",
      geometry: { type: "Point", coordinates: [5, 5] },
    });
    const source = new VectorSource();
    const layer = new VectorLayer({ source });
    const view = map.map.getView();
    const center = view.getCenter();
    const fit = cy.spy(view, "fit");
    const onFeatures = cy.spy();
    map.addEventListener("addfeatures", onFeatures);

    map.parseTextToFeature(geometry, layer, map, true, false, false, {
      fitView: false,
    });
    expect(source.getFeatures()).to.have.length(1);
    expect(onFeatures).to.have.been.calledOnce;
    expect(fit).not.to.have.been.called;
    expect(view.getCenter()).to.deep.equal(center);

    map.parseTextToFeature(geometry, layer, map, true, false);
    expect(fit).to.have.been.calledOnce;

    // WKT and explicit dataProjection override (e.g. small Web Mercator coordinates near [0, 0])
    map.parseTextToFeature("POINT(100 100)", layer, map, true, false, false, {
      fitView: false,
      dataProjection: "EPSG:3857",
    });
    expect(source.getFeatures()).to.have.length(1);
    expect(
      source.getFeatures()[0].getGeometry().getCoordinates(),
    ).to.deep.equal([100, 100]);
    expect(fit).to.have.been.calledOnce;
  });
}
