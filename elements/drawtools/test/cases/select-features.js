import Feature from "ol/Feature";
import GeometryCollection from "ol/geom/GeometryCollection.js";
import Point from "ol/geom/Point.js";
import VectorSource from "ol/source/Vector.js";
import { TEST_SELECTORS, STORIES_VECTOR_LAYERS } from "../../src/enums";

const { drawTools, list } = TEST_SELECTORS;

export default function selectFeaturesProgrammatically() {
  const regionFeatures = [
    new Feature({
      id: "reg-1",
      ECO_NAME: "Alpine conifer",
      geometry: new Point([10, 47]),
    }),
    new Feature({
      id: "reg-2",
      ECO_NAME: "Pannonian mixed",
      geometry: new Point([16, 48]),
    }),
  ];
  regionFeatures[0].setId("reg-1");
  regionFeatures[1].setId("reg-2");
  const vectorSource = new VectorSource({ features: regionFeatures });

  cy.get("mock-map").then(([map]) => {
    map.layers = STORIES_VECTOR_LAYERS;
    const baseGetLayerById = map.getLayerById.bind(map);
    map.getLayerById = (id) => ({
      ...baseGetLayerById(id),
      getSource: () => vectorSource,
    });
  });

  cy.get(drawTools).then(([el]) => {
    el.multipleFeatures = true;
    el.featureNameKey = "ECO_NAME";
    el.setAttribute("layer-id", "regions");
    el.addEventListener("drawupdate", cy.stub().as("programmaticDrawUpdate"));
    el.selectFeatures(["reg-2"], { featureProperty: "id" });
  });

  cy.get("@programmaticDrawUpdate")
    .should("be.calledOnce")
    .its("firstCall.args.0")
    .should((evt) => {
      expect(evt.isUser).to.equal(false);
      expect(evt.detail).to.have.length(1);
      expect(evt.detail[0].get("ECO_NAME")).to.equal("Pannonian mixed");
    });

  cy.get(drawTools)
    .shadow()
    .find(list)
    .find("li .title")
    .should("have.text", "Pannonian mixed");
}

export function selectFeaturesClearAndGeometryEdgeCases() {
  const geomCollectionFeature = new Feature({
    id: "gc-1",
    ECO_NAME: "Geometry collection",
    geometry: new GeometryCollection([new Point([16, 48])]),
  });
  geomCollectionFeature.setId("gc-1");
  const vectorSource = new VectorSource({ features: [geomCollectionFeature] });

  cy.get("mock-map").then(([map]) => {
    map.layers = STORIES_VECTOR_LAYERS;
    const baseGetLayerById = map.getLayerById.bind(map);
    map.getLayerById = (id) => ({
      ...baseGetLayerById(id),
      getSource: () => vectorSource,
    });
  });

  cy.get(drawTools).then(([el]) => {
    el.multipleFeatures = true;
    el.featureNameKey = "ECO_NAME";
    el.setAttribute("layer-id", "regions");
    el.addEventListener("drawupdate", cy.stub().as("edgeDrawUpdate"));
    el.selectFeatures(["gc-1"], { featureProperty: "id" });
  });

  cy.get("@edgeDrawUpdate")
    .should("be.calledOnce")
    .its("firstCall.args.0")
    .should((evt) => {
      expect(evt.isUser).to.equal(false);
      expect(evt.detail).to.have.length(1);
      expect(evt.detail[0].getId()).to.equal("gc-1");
    });

  cy.get(drawTools).then(([el]) => {
    el.selectFeatures([]);
  });

  cy.get("@edgeDrawUpdate")
    .should("be.calledTwice")
    .its("secondCall.args.0")
    .should((evt) => {
      expect(evt.isUser).to.equal(false);
      expect(evt.detail).to.have.length(0);
    });
}
