import { TEST_SELECTORS } from "../../src/enums";

export default function forwardFitView() {
  cy.get(TEST_SELECTORS.drawTools).then(([drawtools]) => {
    const parse = cy.stub();
    const map = drawtools.eoxMap;
    map.parseTextToFeature = parse;
    const geometry = '{"type":"FeatureCollection","features":[]}';
    const options = { fitView: false };

    drawtools.handleFeatureChange(geometry, true, false, false, options);

    expect(parse).to.have.been.calledOnceWithExactly(
      geometry,
      drawtools.drawLayer,
      map,
      true,
      false,
      false,
      options,
    );
  });
}
