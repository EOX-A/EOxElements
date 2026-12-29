import { html } from "lit";
import { STORIES_LAYER_COPERNICUS_WMTS } from "../../src/enums/stories";

export function wmtsRasterRangeRoundTripTest() {
  const story = structuredClone(STORIES_LAYER_COPERNICUS_WMTS);
  const { source: sourceConfig, properties } = story;
  const config = properties.layerConfig;
  config.schema.properties.vminmax.options = { displayUnitMultiplier: 10 };
  config.schema.properties.vminmax.properties.vmin.step = 1;
  config.legend = {
    domainProperties: ["vmin", "vmax"],
    range: ["#fff", "#00f"],
    displayUnitMultiplier: 10,
  };
  cy.intercept("GET", sourceConfig.url, {
    headers: { "content-type": "application/xml" },
    body: `<Capabilities xmlns="http://www.opengis.net/wmts/1.0" xmlns:ows="http://www.opengis.net/ows/1.1" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.0.0">
      <ows:OperationsMetadata>
        <ows:Operation name="GetTile"><ows:DCP><ows:HTTP><ows:Get xlink:href="https://example.com/wmts?">
          <ows:Constraint name="GetEncoding"><ows:AllowedValues><ows:Value>KVP</ows:Value></ows:AllowedValues></ows:Constraint>
        </ows:Get></ows:HTTP></ows:DCP></ows:Operation>
      </ows:OperationsMetadata>
      <Contents><Layer>
        <ows:Identifier>${sourceConfig.layer}</ows:Identifier>
        <Style isDefault="true"><ows:Identifier>default</ows:Identifier></Style><Format>image/png</Format>
        <TileMatrixSetLink><TileMatrixSet>WebMercator</TileMatrixSet></TileMatrixSetLink>
      </Layer><TileMatrixSet>
        <ows:Identifier>WebMercator</ows:Identifier><ows:SupportedCRS>urn:ogc:def:crs:EPSG::3857</ows:SupportedCRS>
        <TileMatrix><ows:Identifier>0</ows:Identifier><ScaleDenominator>559082264.0287178</ScaleDenominator>
          <TopLeftCorner>-20037508.342789244 20037508.342789244</TopLeftCorner>
          <TileWidth>256</TileWidth><TileHeight>256</TileHeight><MatrixWidth>1</MatrixWidth><MatrixHeight>1</MatrixHeight>
        </TileMatrix>
      </TileMatrixSet></Contents></Capabilities>`,
  });
  cy.intercept("GET", "https://example.com/wmts?*", { statusCode: 204 });
  cy.mount(html`<eox-map .layers=${[story]}></eox-map>`);
  const getLayer = ($map) => $map[0].getLayerById(properties.id);
  const params = (source) =>
    new URL(source.getTileUrlFunction()([0, 0, 0])).searchParams;
  const mountPanel = (layer) =>
    cy.mount(html`
      <eox-layercontrol-layerconfig .layer=${layer} .layerConfig=${config}>
      </eox-layercontrol-layerconfig>
    `);
  const panel = () => cy.get("eox-layercontrol-layerconfig").shadow();
  const form = () => panel().find("eox-jsonform");
  const minHandle = () =>
    form().find("tc-range-slider").shadow().find('[role="slider"]').first();
  const assertRange = (min, cmap) => {
    form().should(([$form]) => {
      expect($form.value.vminmax).to.deep.equal({ vmin: min, vmax: 24 });
      expect($form.value.cmap).to.equal(cmap);
    });
    minHandle().should("have.attr", "aria-valuetext", String(min * 10));
    panel()
      .find("color-legend")
      .should(([$legend]) =>
        expect($legend.domain).to.deep.equal([min * 10, 240]),
      );
  };

  cy.get("eox-map").should(($map) => {
    const source = getLayer($map).getSource();
    expect(source.getUrls()).to.have.length(1);
    expect(params(source).get("style")).to.equal(sourceConfig.dimensions.style);
    expect(source.getParams().style).to.equal(sourceConfig.dimensions.style);
  });
  cy.get("eox-map").then(($map) => {
    const layer = getLayer($map);
    const source = layer.getSource();
    mountPanel(layer);
    assertRange(0, "speed");
    form().find('select[name="root[cmap]"]').select("thermal");
    minHandle().focus();
    minHandle().trigger("keydown", {
      eventConstructor: "KeyboardEvent",
      key: "ArrowRight",
      force: true,
    });
    assertRange(1, "thermal");
    panel().should(() => {
      const query = params(source);
      expect(query.get("Request")).to.equal("GetTile");
      expect(query.get("style")).to.equal(
        "cmap:thermal,vectorStyle:solidAndVector,range:1/24",
      );
      expect(query.get("elevation")).to.equal("0");
    });
    cy.get("eox-layercontrol-layerconfig").then(([$panel]) => $panel.remove());
    mountPanel(layer);
    assertRange(1, "thermal");
  });
}
