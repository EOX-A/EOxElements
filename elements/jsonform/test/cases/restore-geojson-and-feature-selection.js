import { html } from "lit";
import { transformExtent } from "ol/proj";

export default function restoreGeojsonAndFeatureSelection() {
  const layers = [
    {
      type: "Vector",
      properties: { id: "admin-areas" },
      source: {
        type: "Vector",
        features: [
          {
            type: "Feature",
            id: "AT13",
            properties: { id: "AT13", name: "Vienna" },
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [16.2, 48.1],
                  [16.5, 48.1],
                  [16.5, 48.3],
                  [16.2, 48.3],
                  [16.2, 48.1],
                ],
              ],
            },
          },
          {
            type: "Feature",
            id: "AT12",
            properties: { id: "AT12", name: "Lower Austria" },
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [15.0, 47.8],
                  [16.0, 47.8],
                  [16.0, 48.5],
                  [15.0, 48.5],
                  [15.0, 47.8],
                ],
              ],
            },
          },
        ],
      },
    },
  ];

  const geojsonBboxFeature = {
    type: "Feature",
    properties: {},
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [11.0, 47.0],
          [14.0, 47.0],
          [14.0, 48.0],
          [11.0, 48.0],
          [11.0, 47.0],
        ],
      ],
    },
  };

  const schema = {
    type: "object",
    properties: {
      bbox: {
        type: "geojson",
        format: "bounding-box",
        default: geojsonBboxFeature,
        options: {
          autoStartSelection: false,
          drawtools: {
            for: "eox-map#restore-map",
            measure: true,
            projection: "EPSG:4326",
          },
        },
      },
      wktBox: {
        type: "wkt",
        format: "bounding-box",
        default: "POLYGON((5 5, 8 5, 8 7, 5 7, 5 5))",
        options: {
          autoStartSelection: false,
          drawtools: {
            for: "eox-map#restore-map",
            projection: "EPSG:4326",
          },
        },
      },
      wktMercatorNearOrigin: {
        type: "wkt",
        format: "point",
        default: "POINT(50 80)",
        options: {
          autoStartSelection: false,
          drawtools: {
            for: "eox-map#restore-map",
            projection: "EPSG:3857",
          },
        },
      },
      feature: {
        type: "array",
        format: "features",
        default: ["AT13"],
        options: {
          featureProperty: "id",
          drawtools: {
            for: "eox-map#restore-map",
            layerId: "admin-areas",
            featureNameKey: "name",
          },
        },
      },
    },
  };

  cy.mount(html`
    <eox-map
      id="restore-map"
      .center=${[15, 48]}
      .zoom=${6}
      .layers=${layers}
      style="height: 300px;"
    ></eox-map>
    <eox-jsonform .schema=${schema}></eox-jsonform>
  `);

  cy.get("eox-jsonform")
    .shadow()
    .find("eox-drawtools")
    .should("have.length", 4)
    .and(([bboxDraw, wktDraw, wktMercatorDraw, selectDraw]) => {
      const bboxFeatures = bboxDraw.drawnFeatures;
      expect(bboxFeatures).to.have.length(1);
      const bboxExtent = bboxFeatures[0].getGeometry().getExtent();
      [11, 47, 14, 48].forEach((val, idx) =>
        expect(bboxExtent[idx]).to.be.closeTo(val, 1e-6),
      );

      const wktFeatures = wktDraw.drawnFeatures;
      expect(wktFeatures).to.have.length(1);
      const wktExtent = transformExtent(
        wktDraw.drawLayer.getSource().getExtent(),
        "EPSG:3857",
        "EPSG:4326",
      );
      [5, 5, 8, 7].forEach((val, idx) =>
        expect(wktExtent[idx]).to.be.closeTo(val, 1e-6),
      );

      const mercatorLayerFeatures = wktMercatorDraw.drawLayer
        .getSource()
        .getFeatures();
      expect(mercatorLayerFeatures).to.have.length(1);
      expect(
        mercatorLayerFeatures[0].getGeometry().getCoordinates(),
      ).to.deep.equal([50, 80]);

      expect(selectDraw.drawnFeatures).to.have.length(1);
      expect(selectDraw.drawnFeatures[0].get("name")).to.equal("Vienna");
    });

  cy.get("eox-jsonform")
    .shadow()
    .find("eox-drawtools")
    .eq(3)
    .shadow()
    .find("eox-drawtools-list li .title")
    .should("have.text", "Vienna");
}

export function clearSelectionAndAutoDetectProjection() {
  const layers = [
    {
      type: "Vector",
      properties: { id: "admin-areas" },
      source: {
        type: "Vector",
        features: [
          {
            type: "Feature",
            id: "AT13",
            properties: { id: "AT13", name: "Vienna" },
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [16.2, 48.1],
                  [16.5, 48.1],
                  [16.5, 48.3],
                  [16.2, 48.3],
                  [16.2, 48.1],
                ],
              ],
            },
          },
        ],
      },
    },
  ];

  const schema = {
    type: "object",
    properties: {
      ewktPoint: {
        type: "wkt",
        format: "point",
        default: "SRID=3857;POINT(50 80)",
        options: {
          autoStartSelection: false,
          drawtools: {
            for: "eox-map#clear-auto-map",
          },
        },
      },
      feature: {
        type: "array",
        format: "features",
        default: ["AT13"],
        options: {
          featureProperty: "id",
          drawtools: {
            for: "eox-map#clear-auto-map",
            layerId: "admin-areas",
            featureNameKey: "name",
          },
        },
      },
    },
  };

  cy.mount(html`
    <eox-map
      id="clear-auto-map"
      .center=${[15, 48]}
      .zoom=${6}
      .layers=${layers}
      style="height: 300px;"
    ></eox-map>
    <eox-jsonform .schema=${schema}></eox-jsonform>
  `);

  cy.get("eox-jsonform")
    .shadow()
    .find("eox-drawtools")
    .should("have.length", 2)
    .and(([wktDraw, selectDraw]) => {
      const layerFeatures = wktDraw.drawLayer.getSource().getFeatures();
      expect(layerFeatures).to.have.length(1);
      expect(layerFeatures[0].getGeometry().getCoordinates()).to.deep.equal([
        50, 80,
      ]);
      expect(selectDraw.drawnFeatures).to.have.length(1);
    });

  cy.get("eox-jsonform").should(([form]) => {
    expect(form.editor?.ready).to.equal(true);
    expect(form.value?.feature).to.deep.equal(["AT13"]);
  });

  cy.get("eox-jsonform").then(([form]) => {
    form.value = { ...form.value, feature: null };
  });

  cy.get("eox-jsonform")
    .shadow()
    .find("eox-drawtools")
    .eq(1)
    .should(([selectDraw]) => {
      expect(selectDraw.drawnFeatures).to.have.length(0);
    });
}
