import { html } from "lit";
import { transformExtent } from "ol/proj";

export default function preserveSpatialViewport() {
  const schema = {
    type: "object",
    properties: {
      area: {
        type: "array",
        format: "bounding-box",
        options: { drawtools: { for: "eox-map#linked" } },
      },
    },
  };
  const initialArea = [10, 10, 20, 20];
  const updatedArea = [30, 30, 40, 40];

  cy.mount(html`
    <eox-map
      id="linked"
      .center=${[0, 0]}
      .zoom=${4}
      style="height: 300px;"
    ></eox-map>
    <eox-jsonform
      .schema=${schema}
      .value=${{ area: initialArea }}
    ></eox-jsonform>
  `);

  /** @param {number[]} area */
  const assertArea = (area) => {
    cy.get("eox-jsonform")
      .shadow()
      .find("eox-drawtools")
      .should(([drawtools]) => {
        const features = drawtools.drawLayer?.getSource().getFeatures();
        expect(features).to.have.length(1);
        const [feature] = features;
        const extent = transformExtent(
          feature.getGeometry().getExtent(),
          "EPSG:3857",
          "EPSG:4326",
        );
        extent.forEach((value, i) =>
          expect(value).to.be.closeTo(area[i], 1e-8),
        );
      });
  };

  assertArea(initialArea);
  cy.get("eox-map#linked").then(([map]) => {
    const view = map.map.getView();
    const [x, y] = view.getCenter();
    expect(x).to.be.closeTo(0, 0.001);
    expect(y).to.be.closeTo(0, 0.001);
    expect(view.getZoom()).to.equal(4);
    view.setCenter([1000000, -1000000]);
  });

  cy.get("eox-jsonform").then(([form]) => {
    form.editor.setValue({ area: updatedArea });
  });
  assertArea(updatedArea);
  cy.get("eox-map#linked").then(([map]) => {
    const view = map.map.getView();
    expect(view.getCenter()).to.deep.equal([1000000, -1000000]);
    expect(view.getZoom()).to.equal(4);
  });
}
