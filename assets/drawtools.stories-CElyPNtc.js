import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{d as t,t as n}from"./lit-Dt0tyVZI.js";var r,i,a;function o(){return(o=e((()=>{r=[{type:`Tile`,source:{type:`OSM`}}],i=[{type:`Vector`,background:`lightgrey`,properties:{id:`regions`},source:{type:`Vector`,url:`https://openlayers.org/data/vector/ecoregions.json`,format:`GeoJSON`,attributions:`Regions: @ openlayers.org`},style:{"stroke-color":`black`,"stroke-width":1,"fill-color":`darkgrey`}}],a=`width: 400px; height: 300px;`})))()}var s;function c(){return(c=e((()=>{n(),o(),s={args:{for:`eox-map#primary`,allowModify:!1,multipleFeatures:!1,type:`Polygon`,drawupdate:e=>console.log(e),storyAdditionalComponents:{"eox-map":{id:`primary`,style:a,layers:r}}},render:e=>t`
    <eox-drawtools
      for=${e.for}
      .allowModify=${e.allowModify}
      .multipleFeatures=${e.multipleFeatures}
      .type=${e.type}
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      style=${e.storyAdditionalComponents[`eox-map`].style}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var ee;function l(){return(l=e((()=>{n(),o(),ee={args:{for:`eox-map#drawTypes`,"multiple-features":!0,"allow-modify":!0,type:`Box`,storyAdditionalComponents:{"eox-map":{id:`drawTypes`,layers:r,style:a}}},render:e=>t`
    <eox-drawtools
      for=${e.for}
      ?multiple-features=${e[`multiple-features`]}
      ?allow-modify=${e[`allow-modify`]}
      type="${e.type}"
    ></eox-drawtools>
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      style=${e.storyAdditionalComponents[`eox-map`].style}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var u;function d(){return(d=e((()=>{n(),o(),u={args:{for:`eox-map#multi`,multipleFeatures:!0,storyAdditionalComponents:{"eox-map":{id:`multi`,style:a,layers:r}},drawupdate:e=>{console.log(`drawupdate`,e.detail)}},render:e=>t`
    <eox-drawtools
      for="${e.for}"
      ?multiple-features="${e.multipleFeatures}"
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id="${e.storyAdditionalComponents[`eox-map`].id}"
      style="${e.storyAdditionalComponents[`eox-map`].style}"
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var f;function p(){return(p=e((()=>{n(),o(),f={args:{for:`eox-map#modify`,multipleFeatures:!0,allowModify:!0,storyAdditionalComponents:{"eox-map":{id:`modify`,style:a,layers:r}},drawupdate:e=>{console.log(`drawupdate`,e.detail)}},render:e=>t`
    <eox-drawtools
      for="${e.for}"
      ?multiple-features="${e.multipleFeatures}"
      ?allow-modify="${e.allowModify}"
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id="${e.storyAdditionalComponents[`eox-map`].id}"
      style="${e.storyAdditionalComponents[`eox-map`].style}"
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var m;function h(){return(h=e((()=>{n(),o(),m={args:{for:`eox-map#list`,multipleFeatures:!0,showList:!0,featureName:`Polygon`,storyAdditionalComponents:{"eox-map":{id:`list`,style:a,layers:r}},drawupdate:e=>{console.log(`drawupdate`,e.detail)}},render:e=>t`
    <eox-drawtools
      for="${e.for}"
      ?multiple-features="${e.multipleFeatures}"
      ?show-list="${e.showList}"
      feature-name="${e.featureName}"
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id="${e.storyAdditionalComponents[`eox-map`].id}"
      style="${e.storyAdditionalComponents[`eox-map`].style}"
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var g;function _(){return(_=e((()=>{n(),o(),g={args:{for:`eox-map#import`,"multiple-features":!0,"import-features":!0,"show-editor":!0,"show-list":!0,storyAdditionalComponents:{"eox-map":{id:`import`,style:`width:100%; height:400px;`,layers:r}}},render:e=>t`
    <eox-drawtools
      for=${e.for}
      ?multiple-features=${e[`multiple-features`]}
      ?import-features=${e[`import-features`]}
      ?show-editor=${e[`show-editor`]}
      ?show-list=${e[`show-list`]}
    ></eox-drawtools>
    <button
      @click=${e=>{let t=e.currentTarget.previousElementSibling,n=JSON.stringify({type:`Feature`,geometry:{type:`Point`,coordinates:[16.37,48.21]},properties:{}});t.handleFeatureChange(n,!0,!1,!1,{fitView:!1})}}
    >
      Load geometry without moving the map
    </button>
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
      style=${e.storyAdditionalComponents[`eox-map`].style}
    ></eox-map>
  `}})))()}var v;function y(){return(y=e((()=>{n(),o(),v={args:{for:`eox-map#select`,multipleFeatures:!1,type:`Polygon`,layerId:`regions`,drawupdate:e=>{console.log(`drawUpdate:`,e.detail)},storyAdditionalComponents:{"eox-map":{id:`select`,style:a,layers:i}}},render:e=>t`
    <eox-drawtools
      for="${e.for}"
      .multipleFeatures=${e.multipleFeatures}
      .type=${e.type}
      layer-id="${e.layerId}"
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id="${e.storyAdditionalComponents[`eox-map`].id}"
      style="${e.storyAdditionalComponents[`eox-map`].style}"
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var b;function x(){return(x=e((()=>{n(),o(),b={args:{for:`eox-map#multi-select`,allowModify:!1,multipleFeatures:!0,type:`Box`,layerId:`regions`,showList:!0,featureName:`Region`,featureNameKey:`ECO_NAME`,featureStyles:{layer:{"fill-color":`#16A105A0`,"stroke-color":`#16A105`,"stroke-width":2.5},hover:{"fill-color":`#19B806A0`,"stroke-color":`#19B806`,"stroke-width":2.5}},drawupdate:e=>{console.log(`drawUpdate:`,e.detail)},storyAdditionalComponents:{"eox-map":{id:`multi-select`,style:a,layers:i}}},render:e=>t`
    <eox-drawtools
      for="${e.for}"
      .allowModify=${e.allowModify}
      .multipleFeatures=${e.multipleFeatures}
      .type=${e.type}
      layer-id="${e.layerId}"
      ?show-list=${e.showList}
      .featureStyles=${e.featureStyles}
      .featureName=${e.featureName}
      .featureNameKey=${e.featureNameKey}
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id="${e.storyAdditionalComponents[`eox-map`].id}"
      style="${e.storyAdditionalComponents[`eox-map`].style}"
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var S;function C(){return(C=e((()=>{n(),o(),S={args:{for:`eox-map#programmatic-select`,multipleFeatures:!0,type:`Polygon`,layerId:`regions`,showList:!0,featureName:`Region`,featureNameKey:`ECO_NAME`,featureStyles:{layer:{"fill-color":`#16A105A0`,"stroke-color":`#16A105`,"stroke-width":2.5}},drawupdate:e=>{console.log(`drawUpdate:`,e.detail)},storyAdditionalComponents:{"eox-map":{id:`programmatic-select`,style:a,layers:i}}},render:e=>t`
    <div style="margin-bottom: 8px; display: flex; gap: 8px;">
      <button
        @click=${()=>{document.querySelector(`eox-drawtools[for="eox-map#programmatic-select"]`)?.selectFeatures([`East Siberian taiga`,`Boreal forests/taiga`],{featureProperty:`ECO_NAME`})}}
      >
        Select Regions Programmatically
      </button>
      <button
        @click=${()=>{document.querySelector(`eox-drawtools[for="eox-map#programmatic-select"]`)?.selectFeatures([])}}
      >
        Clear Selection
      </button>
    </div>
    <eox-drawtools
      for="${e.for}"
      .multipleFeatures=${e.multipleFeatures}
      .type=${e.type}
      layer-id="${e.layerId}"
      ?show-list=${e.showList}
      .featureStyles=${e.featureStyles}
      .featureName=${e.featureName}
      .featureNameKey=${e.featureNameKey}
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id="${e.storyAdditionalComponents[`eox-map`].id}"
      style="${e.storyAdditionalComponents[`eox-map`].style}"
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var w;function T(){return(T=e((()=>{n(),o(),w={args:{id:`feature-projection`,for:`eox-map#feature-projection-map`,projection:`EPSG:3857`,type:`Box`,drawupdate:e=>{console.log(`extent of the created feature in ${e.target?.projection}`,e.detail?.[0]?.getGeometry().getExtent())},storyAdditionalComponents:{"eox-map":{id:`feature-projection-map`,style:a,layers:r}}},render:e=>t`
    <eox-drawtools
      id=${e.id}
      for=${e.for}
      projection=${e.projection}
      type=${e.type}
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
      style=${e.storyAdditionalComponents[`eox-map`].style}
    ></eox-map>
  `}})))()}var E;function D(){return(D=e((()=>{n(),o(),E={args:{id:`feature-projection`,for:`eox-map#formats`,type:`Box`,format:`feature`,multipleFeatures:!0,drawupdate:e=>{console.log(`returned values in ${e.target?.format} format `,e.detail)},storyAdditionalComponents:{"eox-map":{id:`formats`,style:a,layers:r}}},render:e=>t`
    <eox-drawtools
      id=${e.id}
      for=${e.for}
      ?multiple-features=${e.multipleFeatures}
      type=${e.type}
      format=${e.format}
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
      style=${e.storyAdditionalComponents[`eox-map`].style}
    ></eox-map>
  `}})))()}var O;function k(){return(k=e((()=>{n(),o(),O={args:{continuous:!0,for:`eox-map#continuous`,storyAdditionalComponents:{"eox-map":{id:`continuous`,layers:r,style:a}}},render:e=>t`
    <!-- Render eox-map component with ID "continuous" -->
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      style=${e.storyAdditionalComponents[`eox-map`].style}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>

    <!-- Initialize eox-drawtools for the eox-map with ID "continuous" -->
    <eox-drawtools
      for="${e.for}"
      continuous=${e.continuous}
    ></eox-drawtools>
  `}})))()}var A;function j(){return(j=e((()=>{n(),o(),A={args:{for:`eox-map#css-var-override`,"multiple-features":!0,"show-list":!0,style:`--primary: #ffa55c; --error: #00ff00;`,storyAdditionalComponents:{"eox-map":{id:`css-var-override`,layers:r,style:a}}},render:e=>t`
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      style=${e.storyAdditionalComponents[`eox-map`].style}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
    <eox-drawtools
      for=${e.for}
      ?multiple-features=${e[`multiple-features`]}
      ?show-list=${e[`show-list`]}
      style=${e.style}
    ></eox-drawtools>
  `}})))()}var M;function N(){return(N=e((()=>{n(),o(),M={args:{for:`eox-map#unstyled`,multipleFeatures:!0,showList:!0,unstyled:!0,storyAdditionalComponents:{"eox-map":{id:`unstyled`,style:a,layers:r}},drawupdate:e=>{console.log(`drawupdate`,e.detail)}},render:e=>t`
    <eox-drawtools
      for="${e.for}"
      ?multiple-features="${e.multipleFeatures}"
      ?show-list="${e.showList}"
      .unstyled=${e.unstyled}
      @drawupdate=${e.drawupdate}
    ></eox-drawtools>
    <eox-map
      id="${e.storyAdditionalComponents[`eox-map`].id}"
      style="${e.storyAdditionalComponents[`eox-map`].style}"
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var P;function F(){return(F=e((()=>{n(),o(),P={args:{for:`eox-map#measure`,allowModify:!0,multipleFeatures:!0,measure:!0,type:`Polygon`,storyAdditionalComponents:{"eox-map":{id:`measure`,style:a,layers:r}}},render:e=>t`
    <eox-drawtools
      for=${e.for}
      .allowModify=${e.allowModify}
      .multipleFeatures=${e.multipleFeatures}
      .measure=${e.measure}
      .type=${e.type}
    ></eox-drawtools>
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      style=${e.storyAdditionalComponents[`eox-map`].style}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}function I(){return(I=e((()=>{c(),l(),d(),p(),h(),_(),y(),x(),C(),T(),D(),k(),j(),N(),F()})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function te(){return(te=e((()=>{I(),L={title:`Elements/eox-drawtools`,tags:[`autodocs`],component:`eox-drawtools`,argTypes:{format:{control:{type:`select`},options:[`geojson`,`wkt`,`feature`]},type:{control:{type:`select`},options:[`Polygon`,`Box`,`Point`,`Circle`,`LineString`]}}},R=s,z=u,B=f,V=ee,H=m,U=O,W=g,G=v,K=b,q=S,J=w,Y=E,X=A,Z=P,Q=M,$=[`Primary`,`MultiPolygon`,`ModifyFeatures`,`DrawType`,`MultiPolygonWithList`,`ContinuousDrawing`,`ImportFeaturesWithEditor`,`SelectFeature`,`MultiFeaturesSelect`,`ProgrammaticFeatureSelect`,`FeaturesProjection`,`Formats`,`CSSVariableOverride`,`Measure`,`Unstyled`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`PrimaryStory`,...R.parameters?.docs?.source},description:{story:`Primary story showcasing basic usage.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`MultiPolygonStory`,...z.parameters?.docs?.source},description:{story:"By setting the `multiple-features` attribute or `multipleFeatures` property to `true`,\nmultiple polygons can be drawn.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`ModifyFeaturesStory`,...B.parameters?.docs?.source},description:{story:"By setting the `allow-modify` attribute or `allowModify` property,\nthe user can modify features after drawing.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`DrawTypeStory`,...V.parameters?.docs?.source},description:{story:"The `type` attribute/property controls which drawing type is enabled\n(defaults to `Polygon`). It supports `Polygon`, `Box`, `Point`, `Circle` and `LineString`.\nInside the Storybook Controls panel, you can try changing the type and see that the draw button\nchanges its shape and a different draw type is enabled.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`MultiPolygonWithListStory`,...H.parameters?.docs?.source},description:{story:"By setting the `show-list` attribute or `showList` property to `true`,\na list of the drawn features will be populated.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`ContinuousDrawingStory`,...U.parameters?.docs?.source},description:{story:"By setting the `continuous` attribute/property to `true`,\nthe user can draw continuously one polygon at a time without removing the last polygon manually.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`ImportFeaturesWithEditorStory`,...W.parameters?.docs?.source},description:{story:'By setting the `show-editor` attribute/property to `true`, `eox-drawtools` displays a text editor to\nmanually edit drawn features (displayed in `GeoJSON` format) or paste features in `GeoJSON` format;\nby setting the `import-features` attribute/property, it allows users to\ndrag-and-drop features in `GeoJSON` format (onto the text editor) or upload (via the upload button)\nfeature files in `GeoJSON`, `TopoJSON` and `KML` format.\n\nTo load geometry programmatically without changing the map center or zoom,\npass `{ fitView: false }` as the last argument to `handleFeatureChange`.\nLeave the option unset for the usual fit-on-import behavior.\n\n```js\nconst drawtools = document.querySelector(\'eox-drawtools[for="eox-map#import"]\');\nawait drawtools.updateComplete;\nconst geometry = JSON.stringify({\n  type: "Feature",\n  geometry: { type: "Point", coordinates: [16.37, 48.21] },\n  properties: {},\n});\ndrawtools.handleFeatureChange(geometry, true, false, false, { fitView: false });\n```',...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`SelectFeatureStory`,...G.parameters?.docs?.source},description:{story:"Setting `layer-id` attribute or `layerId` property enables selection of features on the specified layer.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`MultiFeaturesSelectStory`,...K.parameters?.docs?.source},description:{story:"Showcasing the combination of `multiple-features`, `show-list` and `layer-id` attributes or properties, allowing the selection of multiple features.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`ProgrammaticFeatureSelectStory`,...q.parameters?.docs?.source},description:{story:'Use `selectFeatures(values, { featureProperty })` to programmatically select or restore features from the configured `layer-id` layer (waiting automatically if the Vector or VectorTile layer is still loading) without attributing the change as user activity. Pass an empty array or `null` to clear the selection.\n\n```js\nconst drawtools = document.querySelector(\'eox-drawtools[for="eox-map#programmatic-select"]\');\nawait drawtools.updateComplete;\ndrawtools.selectFeatures(["East Siberian taiga"], {\n  featureProperty: "ECO_NAME",\n});\n```',...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`FeaturesProjectionStory`,...J.parameters?.docs?.source},description:{story:"The `projection` attribute/property controls in which projection the drawn features are emitted\n(defaults to `EPSG:3857`). It supports any projections that is registered for `eox-map`(by default `EPSG:3857`\nand `EPSG:4326`, but other projections can be registered - see the corresponding stories of `eox-map`).\nIt does not necessarily need to match the map's view projection.\nInside the Storybook Controls panel, you can try changing the projection from `EPSG:3857` to `EPSG:4326` and see\nthat the `console.log` writes the emitted feature in `EPSG:4326`.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`FormatStory`,...Y.parameters?.docs?.source},description:{story:"The `format` attribute/property controls in which format the drawn features are emitted\n(defaults to `feature`). It supports `feature` (feature as emitted by OpenLayers), `geojson` (GeoJSON representation)\nand `wkt` (Well-Known Text / WKT representation).\nInside the Storybook Controls panel, you can try changing the projection from `feature` to something else and see\nthat the `console.log` writes the emitted feature in a different format.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`CSSVariableOverrideStory`,...X.parameters?.docs?.source},description:{story:'Override css variable directly using styles. This example demonstrates how applying the style\n`"--primary: #ffa55c; --error: #00ff00;"` to the `eox-drawtools` element changes the color of the\ndraw button (which uses `--primary`) and the delete/discard button (which uses `--error`).',...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`MeasureStory`,...Z.parameters?.docs?.source},description:{story:"By setting the `measure` attribute or property to `true`, the element displays\narea/line measurement for the drawn features.\nThe measurement logic automatically calculates the area for polygons and circles,\nand the length for line segments. These values are updated in real-time as the\ngeometry is modified and are displayed as text labels on the map features.\nThe `measure` property is also added to the properties of the emitted feature.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`UnstyledStory`,...Q.parameters?.docs?.source},description:{story:"By setting the `unstyled` attribute or property, the element has no styling applied.",...Q.parameters?.docs?.description}}}})))()}te();export{X as CSSVariableOverride,U as ContinuousDrawing,V as DrawType,J as FeaturesProjection,Y as Formats,W as ImportFeaturesWithEditor,Z as Measure,B as ModifyFeatures,K as MultiFeaturesSelect,z as MultiPolygon,H as MultiPolygonWithList,R as Primary,q as ProgrammaticFeatureSelect,G as SelectFeature,Q as Unstyled,$ as __namedExportsOrder,L as default};