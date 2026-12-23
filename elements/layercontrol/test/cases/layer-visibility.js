import { html } from "lit";
import Map from "ol/Map.js";
import View from "ol/View.js";
import TileLayer from "ol/layer/Tile.js";
import LayerGroup from "ol/layer/Group.js";

/** Checkbox state follows layer visibility changes made outside the control. */
export const layerVisibilityExternalUpdateTest = () => {
  const map = new Map({
    view: new View({ center: [0, 0], zoom: 3 }),
    controls: [],
    interactions: [],
  });
  const layer = new TileLayer({});
  const group = new LayerGroup({ layers: [new TileLayer({})] });
  cy.mount(
    html`<eox-layercontrol-layer
        .layer=${layer}
        .map=${map}
      ></eox-layercontrol-layer>
      <eox-layercontrol-layer
        .layer=${group}
        .layerType=${"group"}
        .map=${map}
      ></eox-layercontrol-layer>`,
  );
  cy.get("eox-layercontrol-layer").then(async ([row, groupRow]) => {
    await row.updateComplete;
    await groupRow.updateComplete;
    const input = row.renderRoot.querySelector("input");
    const groupInput = groupRow.renderRoot.querySelector("input");
    expect(input.checked).to.equal(true);
    expect(groupInput.checked).to.equal(true);

    layer.setVisible(false);
    group.setVisible(false);
    await row.updateComplete;
    await groupRow.updateComplete;
    expect(input.checked).to.equal(false);
    expect(groupInput.checked).to.equal(false);

    layer.setVisible(true);
    await row.updateComplete;
    expect(input.checked).to.equal(true);
    row.remove();
    groupRow.remove();
    map.dispose();
  });
};
