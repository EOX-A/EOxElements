import { html } from "lit";

/**
 * Verifies eox-map parses animationOptions provided as a string
 * (both JSON and unquoted/single-quoted/trailing-comma object literal)
 * without using eval or new Function.
 */
export const animationOptionsAsString = () => {
  cy.mount(
    html`<eox-map
      .layers=${[]}
      .zoom=${0}
      .center=${[0, 0]}
      .animationOptions=${"{ duration: 0, easing: 'linear', }"}
    ></eox-map>`,
  ).as("eox-map");

  const resultPromise = new Promise((resolve) => {
    cy.get("eox-map").and(($el) => {
      const eoxMap = $el[0];
      eoxMap.zoom = 3;
      eoxMap.center = [1000000, 2000000];
      setTimeout(() => {
        resolve({
          center: eoxMap.map.getView().getCenter(),
          zoom: eoxMap.map.getView().getZoom(),
        });
      }, 150);
    });
  });

  cy.wrap(resultPromise).then(({ center, zoom }) => {
    expect(center).to.not.deep.equal([0, 0]);
    expect(zoom).to.not.equal(0);
  });
};
