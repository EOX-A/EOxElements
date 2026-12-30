import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{d as t,t as n}from"./lit-98sSmjy8.js";import{ot as ee,t as te}from"./helpers-CSpj_-_n.js";import{t as r}from"./color-legend-element-9SLO5iWf.js";import{n as ne,t as re}from"./main-CaX2ThzX.js";var ie,ae;function oe(){return(oe=e((()=>{ie={ship_class:`nis`,type_of_ice:`standard`,type_of_visualisation:`polaris`,combined_prop:`polaris_standard_pc_nis_rio`},ae={variables:ie,"fill-color":[`case`,[`==`,[`var`,`type_of_visualisation`],`WMO Concentration`],[`match`,[`get`,`wmo_concentration`],`Ice Free`,[0,100,255,1],`Open Water (< 1/10 ice)`,[150,200,255,1],`Bergy Water`,[150,200,255,1],`1/10`,[140,255,159,1],`2/10`,[140,255,159,1],`3/10`,[140,255,159,1],`4/10`,[255,255,0,1],`5/10`,[255,255,0,1],`6/10`,[255,255,0,1],`7/10`,[255,125,7,1],`8/10`,[255,125,7,1],`9/10`,[255,0,0,1],`10/10`,[255,0,0,1],`9/10 to 10/10 ice, 9+/10`,[255,0,0,1],`Unknown/Undetermined`,[255,255,255,1],[255,255,255,1]],[`==`,[`var`,`type_of_visualisation`],`WMO Stage of Development`],[`match`,[`get`,`wmo_stage_of_development`],`Ice Free`,[0,100,255,1],`Brash Ice`,[0,0,0,0],`No stage of development`,[0,0,0,0],`New Ice`,[240,210,250,1],`Nilas Ice Rind (<10 cm)`,[255,100,255,1],`Young Ice (10 to 30 cm)`,[0,0,0,0],`Grey Ice`,[135,60,215,1],`Grey-White Ice`,[220,80,235,1],`First Year Ice (>30 cm) or Brash Ice`,[255,255,0,1],`Thin First Year Ice (30 to 70 cm)`,[155,210,0,1],`Medium First Year Ice (70 to 120 cm)`,[0,200,20,1],`Thick First Year Ice (>120 cm)`,[0,120,0,1],`Old Ice`,[180,100,50,1],`Second-Year Ice`,[255,120,10,1],`Multi-Year Ice`,[200,0,0,1],`Bergy Water`,[255,255,255,1],`Unknown/Undetermined`,[255,255,255,1],[0,0,0,0]],[`==`,[`var`,`type_of_visualisation`],`polaris`],[`case`,[`==`,[`get`,`polygon_type`],`Ice Free`],[0,100,255],[`==`,[`get`,[`var`,`combined_prop`]],`RIO > 20: Normal Operation`],[54,122,74,1],[`==`,[`get`,[`var`,`combined_prop`]],`>= 10 RIO < 20: Normal Operation`],[62,150,85,1],[`==`,[`get`,[`var`,`combined_prop`]],`>= 0 RIO < 10: Normal Operation`],[102,188,118,1],[`==`,[`get`,[`var`,`combined_prop`]],`>= -10 RIO < 0: Operation subject to special consideration`],[252,251,1,1],[`==`,[`get`,[`var`,`combined_prop`]],`>= -20 RIO < -10: Operation subject to special consideration`],[227,108,9,1],[`==`,[`get`,[`var`,`combined_prop`]],`RIO < -20: Operation subject to special consideration`],[188,1,6,1],[`==`,[`get`,[`var`,`combined_prop`]],`<= -10 RIO < 0: Elevated operational risk`],[252,251,1,1],[0,0,0,1]],[0,0,0,0]],"stroke-color":`black`,"stroke-width":1}})))()}var i,a,o,s,c,l,u,d,f,p,se,ce,m,h,g,le,ue,de,fe,pe,me,he,ge,_e,_,ve,ye;function v(){return(v=e((()=>{oe(),i=`https://services.sentinel-hub.com/ogc/wms/0635c213-17a1-48ee-aef7-9d1731695a54`,a=e=>`//tiles.maps.eox.at/wmts/1.0.0/${e}/default/g/{z}/{y}/{x}.jpg`,o=e=>({type:`Tile`,properties:{title:`EOxCloudless ${e}`},source:{type:`XYZ`,url:a(`s2cloudless-${e}_3857`),attribution:`EOxCloudless <a href="https://cloudless.eox.at" target="_blank" rel="noreferrer">https://cloudless.eox.at</a> by <a href="https://eox.at" target="_blank">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data ${e})`}}),s=`width: 350px;`,c=`width: 400px; height: 300px; margin-left: 7px;`,l={wind:{type:`Tile`,properties:{id:`WIND`,title:`WIND`},source:{type:`TileWMS`,url:i,params:{LAYERS:`AWS_VIS_WIND_V_10M`}}},no2:{type:`Tile`,properties:{id:`NO2`,title:`NO2`},source:{type:`TileWMS`,url:i,params:{LAYERS:`AWS_NO2-VISUALISATION`}}}},u={type:`Vector`,properties:{title:`Regions`,id:`regions`,description:`Ecological regions of the earth.`},source:{type:`Vector`,url:`https://openlayers.org/data/vector/ecoregions.json`,format:`GeoJSON`,attributions:`Regions: @ openlayers.org`}},d={type:`WebGLTile`,properties:{id:`s2`,layerControlExclusive:!0,title:`EOxCloudless 2024 Exploitation Ready`},style:{variables:{red:1,green:2,blue:3,redMax:3e3,greenMax:3e3,blueMax:3e3},color:[`array`,[`/`,[`band`,[`var`,`red`]],[`var`,`redMax`]],[`/`,[`band`,[`var`,`green`]],[`var`,`greenMax`]],[`/`,[`band`,[`var`,`blue`]],[`var`,`blueMax`]],1],gamma:1.1},source:{type:`GeoTIFF`,normalize:!1,attributions:`EOxCloudless <a href="https://cloudless.eox.at" target="_blank" rel="noreferrer">https://cloudless.eox.at</a> by <a href="https://eox.at" target="_blank">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2024)`,sources:[{url:`https://cloudlessdownloads.eox.at/api/public/dl/jvu06wnt/exploitation-ready-epsg-4326/exploitation-ready_eoxcloudless-sentinel-2-2024_zoom-1_4bands_16bit.tif`}]}},f={type:`Tile`,properties:{id:`osm`,title:`Open Street Map`,layerControlExclusive:!0},visible:!1,opacity:.5,source:{type:`OSM`}},p={type:`Tile`,properties:{id:`terrain-light`,title:`Terrain Light`},source:{type:`XYZ`,url:a(`terrain-light_3857`)}},se=o(`2019`),ce=o(`2020`),m=o(`2021`),h=[{type:`Group`,properties:{id:`group1`,title:`Background Layers`},layers:[f,d]},{type:`Group`,properties:{id:`group2`,title:`Data Layers`,layerControlExpand:!0,description:`# Hello world`},layers:[l.wind,l.no2,u]}],g={type:`Tile`,properties:{id:`customId`,title:`Tile XYZ`,layerControlToolsExpand:!0,layerConfig:{schema:{type:`object`,properties:{vminmax:{type:`object`,properties:{vmin:{type:`number`,minimum:0,maximum:10,format:`range`},vmax:{type:`number`,minimum:0,maximum:10,format:`range`}},format:`minmax`},cbar:{type:`string`,enum:[`rain`,`temperature`]}}}}},source:{type:`XYZ`,url:`https://reccap2.api.brockmann-consult.de/api/tiles/cop28~reccap2-9x108x139-0.0.1.zarr/deforested_biomass/{z}/{y}/{x}?crs=EPSG:3857&time=2018-01-01T00:00:00Z&vmin=0&vmax=3&cbar=rain`}},le={variables:{vmin:0,vmax:500,crop:`Maize`,vstat:`average`},"fill-color":[`case`,[`==`,[`get`,`water_need`,[`var`,`crop`],[`var`,`vstat`]],`N/A`],[253,231,37,.25],[`interpolate`,[`linear`],[`/`,[`-`,[`get`,`water_need`,[`var`,`crop`],[`var`,`vstat`]],[`var`,`vmin`]],[`var`,`vmax`]],0,[68,1,84,1],.06666666666666667,[70,23,103,1],.13333333333333333,[71,44,122,1],.2,[65,63,131,1],.26666666666666666,[59,81,139,1],.3333333333333333,[52,97,141,1],.4,[44,113,142,1],.4666666666666667,[39,129,142,1],.5333333333333333,[33,144,141,1],.6,[39,173,129,1],.6666666666666666,[66,187,114,1],.7333333333333333,[92,200,99,1],.8,[131,210,75,1],.8666666666666667,[170,220,50,1],.9333333333333333,[212,226,44,1],1,[253,231,37,1]]],"stroke-color":`black`,"stroke-width":1},ue={type:`object`,title:`Data configuration`,properties:{crop:{title:`Crop`,type:`string`,enum:[`Maize`,`Soybean`,`Sunflower`,`Wheat`],default:`Maize`},vstat:{title:`Statistical value`,type:`string`,enum:[`average`,`best`,`worst`],default:`average`},vminmax:{title:`Dynamic range`,description:`Water need [mm]`,type:`object`,properties:{vmin:{type:`number`,minimum:0,maximum:800,format:`range`,default:0},vmax:{type:`number`,minimum:0,maximum:800,format:`range`,default:500}},format:`minmax`}}},de={type:`Vector`,source:{type:`Vector`,url:`/cropomhusc.json`,format:{type:`GeoJSON`,dataProjection:`EPSG:3035`}},properties:{id:`id`,title:`Crop Yield Vector Example`,layerConfig:{schema:ue,style:le}}},fe={type:`style`,legend:{title:`Global horizontal irradiation`,range:[`rgba(253, 231, 37, 1)`,`rgba(33, 144, 141, 1)`,`rgba(68, 1, 84, 1)`],domainProperties:[`vmin`,`vmax`]},schema:{type:`object`,title:`Data configuration`,properties:{settlementDistance:{type:`number`,minimum:0,maximum:5e3,format:`range`,default:0},vminmax:{title:`Global horizontal irradiation`,description:`[kWh/m²/day]`,type:`object`,properties:{vmin:{type:`number`,minimum:0,maximum:5,format:`range`,default:2,step:.001},vmax:{type:`number`,minimum:0,maximum:5,format:`range`,default:5}},format:`minmax`}}}},pe={variables:{vmin:2,vmax:5,settlementDistance:0},color:[`case`,[`all`,[`>`,[`band`,1],1],[`>=`,[`band`,2],[`var`,`settlementDistance`]]],[`interpolate`,[`linear`],[`/`,[`-`,[`band`,1],[`var`,`vmin`]],[`-`,[`var`,`vmax`],[`var`,`vmin`]]],0,[68,1,84,1],.067,[70,23,103,1],.133,[71,44,122,1],.2,[65,63,131,1],.266,[59,81,139,1],.333,[52,97,141,1],.4,[44,113,142,1],.467,[39,129,142,1],.533,[33,144,141,1],.6,[39,173,129,1],.666,[66,187,114,1],.733,[92,200,99,1],.8,[131,210,75,1],.867,[170,220,50,1],.933,[212,226,44,1],1,[253,231,37,1]],[`color`,0,0,0,0]]},me={type:`Vector`,source:{type:`FlatGeoBuf`,url:`https://eox-gtif-public.s3.eu-central-1.amazonaws.com/EOX/polaris/202408131425_CapeFarewell_RIC-processed.fgb`,format:`GeoJSON`},properties:{id:`Polaris_algorithm_dmi_demo;:;2024-08-13T00:00:00Z;:;0`,title:`Polaris Results demo`,layerConfig:{schema:{type:`object`,title:`Data configuration`,properties:{type_of_visualisation:{title:`Type of Visualisation`,type:`string`,enum:[`polaris`,`WMO Concentration`,`WMO Stage of Development`,`AIRSS Ice Numeral Go/No Go`],options:{enum_titles:[`POLARIS`,`WMO Concentration`,`WMO Stage of Development`,`AIRSS Ice Numeral Go/No Go`]},default:`polaris`},ship_class:{title:`Ship Class`,type:`string`,enum:[`pc_1`,`pc_2`,`pc_3`,`pc_4`,`pc_5`,`pc_6`,`pc_7`,`pc_ias`,`pc_ia`,`pc_ib`,`pc_ic`,`pc_nis`],options:{enum_titles:[`PC1`,`PC2`,`PC3`,`PC4`,`PC5`,`PC6`,`PC7`,`PC IA Super`,`PC IA`,`PC IB`,`PC IC`,`PC NIS`]},default:`pc_nis`},type_of_ice:{title:`Type of Ice (decayed/standard)`,type:`string`,enum:[`standard`,`decayed`],default:`standard`},combined_prop:{type:`string`,template:`{{vis}}_{{ice}}_{{ship}}_rio`,options:{hidden:!0},watch:{vis:`type_of_visualisation`,ice:`type_of_ice`,ship:`ship_class`}}}},type:`style`,legend:[{title:`Total concentration colour code standard`,range:[`#367a4a`,`#3e9655`,`#66bc76`,`#fcfb01`,`#e36c09`,`#bc0106`,`#fcfb01`],domain:[`RIO > 20: Normal Operation`,`>= 10 RIO < 20: Normal Operation`,`>= 0 RIO < 10: Normal Operation`,`>= -10 RIO < 0: Operation subject to special consideration`,`>= -20 RIO < -10: Operation subject to special consideration`,`RIO < -20: Operation subject to special consideration`,`<= -10 RIO < 0: Elevated operational risk`],scaleType:`categorical`,markType:`circle`,boundTo:{key:`type_of_visualisation`,value:`polaris`}},{title:`WMO Concentration`,range:[`#8cff9f`,`#ffff00`,`#ff7d07`,`#ff0000`],domain:[`1 - 3`,`4 - 6`,`7 - 9`,`10`],scaleType:`categorical`,markType:`circle`,boundTo:{key:`type_of_visualisation`,value:`WMO Concentration`}}],style:ae,layerLegend:{title:`Total concentration colour code standard`,range:[`#367a4a`,`#3e9655`,`#66bc76`,`#fcfb01`,`#e36c09`,`#bc0106`,`#fcfb01`],domain:[`RIO > 20: Normal Operation`,`>= 10 RIO < 20: Normal Operation`,`>= 0 RIO < 10: Normal Operation`,`>= -10 RIO < 0: Operation subject to special consideration`,`>= -20 RIO < -10: Operation subject to special consideration`,`RIO < -20: Operation subject to special consideration`,`<= -10 RIO < 0: Elevated operational risk`],scaleType:`categorical`,markType:`circle`}}}},he={type:`Tile`,properties:{id:`jaxa-wms-smc`,title:`JAXA WMS`,layerControlToolsExpand:!0,layerConfig:{legend:{domain:[0,300,600,750,900,1200,1500],range:[`#9f409f`,`#2187f9`,`#76f6ff`,`#99e599`,`#f6fc81`,`#ff8a7f`,`#8b0b0b`],scaleType:`continuous`,tickFormat:`.0f`,title:`mgC/m²/day`},schema:{type:`object`,properties:{TIME:{type:`string`,title:`Time`,enum:[`2022-01-01T00:00:00.000Z`,`2022-02-01T00:00:00.000Z`,`2022-03-01T00:00:00.000Z`,`2022-04-01T00:00:00.000Z`,`2022-05-01T00:00:00.000Z`,`2022-06-01T00:00:00.000Z`],default:`2022-01-01T00:00:00.000Z`}}}}},source:{type:`TileWMS`,url:`https://gpwmap.jaxa.jp/wms`,params:{LAYERS:`EODASH:SMC-GCOMW-World-Monthly`,TIME:`2022-01-01T00:00:00.000Z`}}},ge={type:`Tile`,properties:{id:`copernicus-wmts`,title:`Copernicus Marine WMTS`,layerControlToolsExpand:!0,layerConfig:{schema:{type:`object`,properties:{cmap:{type:`string`,title:`Colormap`,enum:[`speed`,`thermal`,`ice`],default:`speed`},vminmax:{type:`object`,title:`Range`,properties:{vmin:{type:`number`,title:`Min`,default:0,format:`range`},vmax:{type:`number`,title:`Max`,default:24,format:`range`}},format:`minmax`},style:{type:`string`,template:`cmap:{{cmap}},vectorStyle:solidAndVector,range:{{vminmax.vmin}}/{{vminmax.vmax}}`,watch:{cmap:`cmap`,vminmax:`vminmax`},options:{hidden:!0}}},options:{removeProperties:[`cmap`,`vminmax`]}}}},source:{type:`WMTSCapabilities`,url:`https://wmts.marine.copernicus.eu/teroWmts/WIND_GLO_PHY_CLIMATE_L4_MY_012_003/cmems_obs-wind_glo_phy_my_l4_P1M_202411?request=GetCapabilities&service=WMTS`,layer:`WIND_GLO_PHY_CLIMATE_L4_MY_012_003/cmems_obs-wind_glo_phy_my_l4_P1M_202411/wind`,dimensions:{elevation:0,style:`cmap:speed,vectorStyle:solidAndVector,range:0/24`}}},_e={type:`WebGLTile`,style:pe,properties:{id:`solar-energy-cog-example`,title:`Solar Energy COG Example`,layerConfig:fe},source:{type:`GeoTIFF`,normalize:!1,sources:[{url:`https://eox-gtif-public.s3.eu-central-1.amazonaws.com/DHI/v2/SolarPowerPotential_Annual_COG_clipped_3857_fixed.tif`},{url:`https://eox-gtif-public.s3.eu-central-1.amazonaws.com/DHI/WSF_EucDist_Austria_3857_COG_fix.tif`}]}},_={type:`Tile`,properties:{id:`lz83t24tf72212zcxq6`,title:`vessel_density_cargo`,layerControlExpand:!0,layerControlToolsExpand:!0,layerLegend:{title:`total ships presence time per squared km`,domain:[.5,150],range:[`#C3EBDC`,`#0ADC00`,`#FEF500`,`#F29300`,`#800303`]},layerDatetime:{play:!1,slider:!0,currentStep:`2021-03-01`,displayFormat:`DD.MM.YYYY`,showUTC:!0,controlValues:`2022-12-01.2022-11-01.2022-10-01.2022-09-01.2022-08-01.2022-07-01.2022-06-01.2022-05-01.2022-04-01.2022-03-01.2022-02-01.2022-01-01.2021-12-01.2021-11-01.2021-10-01.2021-09-01.2021-08-01.2021-07-01.2021-06-01.2021-05-01.2021-04-01.2021-03-01.2021-02-01.2021-01-01.2020-12-01.2020-11-01.2020-10-01.2020-09-01.2020-08-01.2020-07-01.2020-06-01.2020-05-01.2020-04-01.2020-03-01.2020-02-01.2020-01-01.2019-12-01.2019-11-01.2019-10-01.2019-09-01.2019-08-01.2019-07-01.2019-06-01.2019-05-01.2019-04-01.2019-03-01.2019-02-01.2019-01-01.2018-12-01.2018-11-01.2018-10-01.2018-09-01.2018-08-01.2018-07-01.2018-06-01.2018-05-01.2018-04-01.2018-03-01.2018-02-01.2018-01-01.2017-12-01.2017-11-01.2017-10-01.2017-09-01.2017-08-01.2017-07-01.2017-06-01.2017-05-01.2017-04-01.2017-03-01.2017-02-01.2017-01-01`.split(`.`)}},source:{type:`TileWMS`,url:`https://services.sentinel-hub.com/ogc/wms/0635c213-17a1-48ee-aef7-9d1731695a54`,params:{LAYERS:[`AWS_VIS_VESSELDENSITY_CARGO`],TILED:!0,TIME:`2021-03-01T00:00:00Z`}}},ve={type:`Tile`,properties:{id:`esdl-dynamic`,title:`Dynamic Legends Layer`,layerControlExpand:!0,layerControlToolsExpand:!0,layerConfig:{type:`tileUrl`,legend:{title:`Dynamic Legend`,rangeProperty:`cbar`,domainProperties:[`vmin`,`vmax`],tickFormat:`.2f`},schema:{type:`object`,properties:{vminmax:{title:`Range`,type:`object`,properties:{vmin:{type:`number`,minimum:0,maximum:1,step:.01,format:`range`,default:0},vmax:{type:`number`,minimum:0,maximum:1,step:.01,format:`range`,default:1}},format:`minmax`},cbar:{title:`Colormap`,type:`string`,enum:[`magma`,`viridis`,`plasma`,`plasma_r`],default:`plasma_r`}}}}},source:{type:`XYZ`,url:`https://api.earthsystemdatalab.net/api/tiles/hydrology/SM/{z}/{y}/{x}?crs=EPSG:3857&time=2022-06-15T00:00:00Z&vmin=0&vmax=1&cbar=plasma_r`}},ye={type:`Tile`,properties:{id:`N9_OMI_trno2-COG`,title:`Nitrogen Dioxide from OMI (Yearly)`,layerControlExpand:!0,layerControlToolsExpand:!0,layerConfig:{type:`tileUrl`,legend:{title:`NO2 [10^14 molecules/cm²]`,scaleType:`continuous`,rangeProperty:`colormap_name`,domainProperties:[`vmin`,`vmax`],displayUnitMultiplier:1e-14},schema:{type:`object`,properties:{vminmax:{type:`object`,title:`Value Range`,format:`minmax`,options:{displayUnitMultiplier:1e-14},properties:{vmin:{type:`number`,format:`range`,minimum:0,default:0,step:2e13},vmax:{type:`number`,format:`range`,maximum:464e13,default:37e14,step:2e13}}},rescale:{type:`string`,template:`{{vminmax.vmin}},{{vminmax.vmax}}`,watch:{vminmax:`vminmax`},options:{hidden:!0}},colormap_name:{type:`string`,title:`Colormap`,default:`magma`,enum:[`magma`,`viridis`,`plasma`]}},required:[`vminmax`]}}},source:{type:`XYZ`,url:`https://openveda.cloud/api/raster/cog/tiles/WebMercatorQuad/{z}/{x}/{y}?url=s3://veda-data-store/OMI_trno2-COG/OMI_trno2_0.10x0.10_2022_Col3_V4.tif&bidx=1&colormap_name=magma&rescale=0,37e14&resampling_method=nearest`}}})))()}function y(){return(y=e((()=>{v()})))()}var be;function xe(){return(xe=e((()=>{n(),y(),be={args:{style:s,storyAdditionalComponents:{"eox-map":{style:c,zoom:3,layers:h}}},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol .style=${e.style}></eox-layercontrol>
      <eox-map
        .style=${e.storyAdditionalComponents[`eox-map`].style}
        .zoom=${e.storyAdditionalComponents[`eox-map`].zoom}
        .layers=${e.storyAdditionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var b,Se;function Ce(){return(Ce=e((()=>{n(),v(),b=(e,t=!0)=>({...e,properties:{...e.properties,layerControlExclusive:!0},visible:t}),Se={args:{style:s,for:`eox-map#exclusive`,storyAdditionalComponents:{"eox-map":{style:c,layers:[b(m,!1),b(p)],id:`exclusive`}}},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol
        .for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <eox-map
        id=${e.storyAdditionalComponents[`eox-map`].id}
        .style=${e.storyAdditionalComponents[`eox-map`].style}
        .layers=${e.storyAdditionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var x,we;function Te(){return(Te=e((()=>{n(),y(),x=e=>({...e,properties:{...e.properties,layerControlOptional:!0},visible:!1}),we={args:{style:s,for:`eox-map#optional`,storyAdditionalComponents:{"eox-map":{style:c,layers:[p,x(se),x(ce),x(m)],id:`optional`}}},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol
        .for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <eox-map
        id=${e.storyAdditionalComponents[`eox-map`].id}
        .style=${e.storyAdditionalComponents[`eox-map`].style}
        .layers=${e.storyAdditionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var Ee;function De(){return(De=e((()=>{n(),v(),Ee={args:{for:`eox-map#expanded`,storyAdditionalComponents:{"eox-map":{style:c,layers:[{type:`Group`,properties:{title:`Layer group`,layerControlExpand:!0},layers:[{...m,visible:!1}]},p],id:`expanded`}},style:s},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol
        .for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <eox-map
        id=${e.storyAdditionalComponents[`eox-map`].id}
        .style=${e.storyAdditionalComponents[`eox-map`].style}
        .layers=${e.storyAdditionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var S;function C(){return(C=e((()=>{n(),r(),y(),S={args:{for:`eox-map#tools`,tools:[`info`],"datetime:updated":e=>{e.detail.layer.getSource().updateParams({TIME:e.detail.datetime})},storyAdditionalComponents:{"eox-map":{style:c,layers:[p,g,u,_],id:`tools`}},style:s},render:e=>t`
    <p>Default tools: info, opacity, datetime, config, remove, sort</p>
    <p>
      Available tools: info, opacity, config, datetime (time), legend, sort,
      remove
    </p>
    <p>Toggle tools using the Controls panel.</p>
    <eox-layercontrol
      .for=${e.for}
      .tools=${e.tools}
      .style=${e.style}
      @datetime:updated=${e[`datetime:updated`]}
    ></eox-layercontrol>
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      .style=${e.storyAdditionalComponents[`eox-map`].style}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var w;function T(){return(T=e((()=>{n(),y(),w={args:{tools:[`config`],for:`eox-map#config`,storyAdditionalComponents:{"eox-map":{center:[-7e6,-5e5],zoom:4,style:c,layers:[p,ge,he,g],id:`config`}},storyCodeBefore:`import "@eox/jsonform"`,style:s},render:e=>t`
    <eox-layercontrol
      .tools=${e.tools}
      .for=${e.for}
      .style=${e.style}
    ></eox-layercontrol>
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      .center=${e.storyAdditionalComponents[`eox-map`].center}
      .zoom=${e.storyAdditionalComponents[`eox-map`].zoom}
      .style=${e.storyAdditionalComponents[`eox-map`].style}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var E;function Oe(){return(Oe=e((()=>{n(),r(),te(),y(),ee(`EPSG:3035`,`+proj=laea +lat_0=52 +lon_0=10 +x_0=4321000 +y_0=3210000 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs +type=crs`),E={args:{tools:[`config`],for:`eox-map#config-styles`,storyAdditionalComponents:{"eox-map":{center:[-1856051,8501749],zoom:3,style:c,layers:[p,me,de,_e],id:`config-styles`}},style:s},render:e=>t`
    <eox-layercontrol
      .tools=${e.tools}
      .for=${e.for}
      .style=${e.style}
    ></eox-layercontrol>
    <hr />
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      .center=${e.storyAdditionalComponents[`eox-map`].center}
      .zoom=${e.storyAdditionalComponents[`eox-map`].zoom}
      .style=${e.storyAdditionalComponents[`eox-map`].style}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var ke;function Ae(){return(Ae=e((()=>{n(),y(),ke={args:{for:`eox-map#datetime`,"datetime:updated":e=>{e.detail.layer.getSource().updateParams({TIME:e.detail.datetime})},additionalComponents:{"eox-map":{center:[2e6,8e6],zoom:4,style:c,layers:[p,_],id:`datetime`}},style:s,tools:[`datetime`]},render:e=>t`
    <eox-layercontrol
      .tools=${e.tools}
      for=${e.for}
      .style=${e.style}
      @datetime:updated=${e[`datetime:updated`]}
    ></eox-layercontrol>
    <hr />
    <eox-map
      id=${e.additionalComponents[`eox-map`].id}
      .center=${e.additionalComponents[`eox-map`].center}
      .zoom=${e.additionalComponents[`eox-map`].zoom}
      .style=${e.additionalComponents[`eox-map`].style}
      .layers=${e.additionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var je;function Me(){return(Me=e((()=>{n(),r(),y(),je={args:{additionalComponents:{"eox-map":{center:[2e6,8e6],zoom:4,style:c,layers:[p,_],id:`legend`}},style:s,tools:[`legend`],for:`eox-map#legend`},render:e=>t`
    <eox-layercontrol
      .tools=${e.tools}
      for=${e.for}
      .style=${e.style}
    ></eox-layercontrol>
    <hr />
    <eox-map
      id=${e.additionalComponents[`eox-map`].id}
      .center=${e.additionalComponents[`eox-map`].center}
      .zoom=${e.additionalComponents[`eox-map`].zoom}
      .style=${e.additionalComponents[`eox-map`].style}
      .layers=${e.additionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var Ne,Pe,Fe,Ie,D;function Le(){return(Le=e((()=>{Ne=[`#000004`,`#180f3d`,`#440f76`,`#721f81`,`#9e2f7f`,`#cd4071`,`#f1605d`,`#fd9567`,`#fec98d`,`#fcfdbf`],Pe=[`#440154`,`#482878`,`#3e4989`,`#31688e`,`#26828e`,`#1f9e89`,`#35b779`,`#6ece58`,`#b5de2b`,`#fde725`],Fe=[`#0d0887`,`#46039f`,`#7201a8`,`#9c179e`,`#bd3786`,`#d8576b`,`#ed7953`,`#fb9f3a`,`#fdca26`,`#f0f921`],Ie=[`#f0f921`,`#fdca26`,`#fb9f3a`,`#ed7953`,`#d8576b`,`#bd3786`,`#9c179e`,`#721f81`,`#46039f`,`#0d0887`],D={magma:Ne,viridis:Pe,plasma:Fe,plasma_r:Ie}})))()}var O;function k(){return(k=e((()=>{n(),r(),Le(),y(),O={args:{additionalComponents:{"eox-map":{center:[0,48e5],zoom:6,style:c,layers:[p,ve],id:`legend-dynamic`}},style:s,colormapRegistry:D,tools:[`legend`,`config`],for:`eox-map#legend-dynamic`},render:e=>t`
    <eox-layercontrol
      .tools=${e.tools}
      for=${e.for}
      .style=${e.style}
      .colormapRegistry=${e.colormapRegistry}
    ></eox-layercontrol>
    <hr />
    <eox-map
      id=${e.additionalComponents[`eox-map`].id}
      .center=${e.additionalComponents[`eox-map`].center}
      .zoom=${e.additionalComponents[`eox-map`].zoom}
      .style=${e.additionalComponents[`eox-map`].style}
      .layers=${e.additionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var Re,ze;function Be(){return(Be=e((()=>{n(),y(),Re=e=>({...e,properties:{...e.properties,layerControlHide:!0}}),ze={args:{for:`eox-map#hidden`,storyAdditionalComponents:{"eox-map":{style:c,layers:[p,Re(u)],id:`hidden`}},style:s},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol
        .for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <eox-map
        id=${e.storyAdditionalComponents[`eox-map`].id}
        .style=${e.storyAdditionalComponents[`eox-map`].style}
        .layers=${e.storyAdditionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var Ve;function He(){return(He=e((()=>{n(),y(),Ve={args:{idProperty:`id`,titleProperty:`title`,unstyled:!1,addExternalLayers:!0,for:`eox-map#external`,additionalComponents:{"eox-map":{style:c,zoom:3,layers:h,id:`external`}},style:s},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol
        .idProperty=${e.idProperty}
        .titleProperty=${e.titleProperty}
        .unstyled=${e.unstyled}
        .addExternalLayers=${e.addExternalLayers}
        for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <eox-map
        .id=${e.additionalComponents[`eox-map`].id}
        .style=${e.additionalComponents[`eox-map`].style}
        .zoom=${e.additionalComponents[`eox-map`].zoom}
        .layers=${e.additionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var A,Ue;function We(){return(We=e((()=>{n(),y(),A=(e,t)=>({...e,properties:{...e.properties,layerControlExclusive:!0},...t}),Ue={args:{for:`eox-map#zoomstate`,showLayerZoomState:!0,additionalComponents:{"eox-map":{style:c,zoom:1,layers:[A(l.wind,{maxZoom:9}),A(u,{minZoom:2})],id:`zoomstate`}},style:s},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol
        .showLayerZoomState=${e.showLayerZoomState}
        for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <eox-map
        id=${e.additionalComponents[`eox-map`].id}
        .style=${e.additionalComponents[`eox-map`].style}
        .zoom=${e.additionalComponents[`eox-map`].zoom}
        .layers=${e.additionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var Ge;function Ke(){return(Ke=e((()=>{n(),y(),Ge={args:{for:`eox-map#unstyled`,unstyled:!0,additionalComponents:{"eox-map":{style:c,zoom:3,layers:h,id:`unstyled`}},style:s},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol
        .unstyled=${e.unstyled}
        for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <eox-map
        id=${e.additionalComponents[`eox-map`].id}
        .style=${e.additionalComponents[`eox-map`].style}
        .zoom=${e.additionalComponents[`eox-map`].zoom}
        .layers=${e.additionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var qe;function Je(){return(Je=e((()=>{n(),r(),y(),qe={args:{idProperty:`id`,titleProperty:`title`,toolsAsList:!0,tools:[`info`,`opacity`,`config`,`datetime`,`legend`,`sort`,`remove`],for:`eox-map#tools-as-list`,"datetime:updated":e=>{e.detail.layer.getSource().updateParams({TIME:e.detail.datetime})},storyAdditionalComponents:{"eox-map":{style:c,zoom:3,layers:[...h,_],id:`tools-as-list`}},style:s},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol
        .idProperty=${e.idProperty}
        .titleProperty=${e.titleProperty}
        .toolsAsList=${e.toolsAsList}
        .tools=${e.tools}
        .for=${e.for}
        .style=${e.style}
        @datetime:updated=${e[`datetime:updated`]}
      ></eox-layercontrol>
      <eox-map
        id=${e.storyAdditionalComponents[`eox-map`].id}
        .style=${e.storyAdditionalComponents[`eox-map`].style}
        .zoom=${e.storyAdditionalComponents[`eox-map`].zoom}
        .layers=${e.storyAdditionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var Ye;function Xe(){return(Xe=e((()=>{n(),r(),y(),Ye={args:{for:`eox-map#tools-auto-expand`,tools:[`info`,`opacity`],toolsAutoExpand:!0,"datetime:updated":e=>{e.detail.layer.getSource().updateParams({TIME:e.detail.datetime})},storyAdditionalComponents:{"eox-map":{style:c,layers:[p,g,u,_],id:`tools-auto-expand`}},style:s},render:e=>t`
    <eox-layercontrol
      .for=${e.for}
      .tools=${e.tools}
      .toolsAutoExpand=${e.toolsAutoExpand}
      .style=${e.style}
      @datetime:updated=${e[`datetime:updated`]}
    ></eox-layercontrol>
    <eox-map
      id=${e.storyAdditionalComponents[`eox-map`].id}
      .style=${e.storyAdditionalComponents[`eox-map`].style}
      .layers=${e.storyAdditionalComponents[`eox-map`].layers}
    ></eox-map>
  `}})))()}var Ze,Qe;function $e(){return($e=e((()=>{n(),y(),Ze=[{type:`Group`,properties:{id:`group1`,title:`Background Layers`},layers:[f,d]},{type:`Group`,properties:{id:`group2`,title:`Data Layers`,layerControlExpand:!0,description:`# Hello world`},layers:[{...u,color:`#007bcb`},{...l.no2,color:`#008397`},{...l.wind,color:`#008955`}]}],Qe={args:{idProperty:`id`,titleProperty:`title`,unstyled:!1,for:`epxmap#color`,additionalComponents:{"eox-map":{style:c,zoom:3,layers:Ze,id:`color`}},style:s},render:e=>t`
    <div style="display: flex">
      <eox-layercontrol
        .idProperty=${e.idProperty}
        .titleProperty=${e.titleProperty}
        .unstyled=${e.unstyled}
        for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <eox-map
        id=${e.additionalComponents[`eox-map`].id}
        .style=${e.additionalComponents[`eox-map`].style}
        .zoom=${e.additionalComponents[`eox-map`].zoom}
        .layers=${e.additionalComponents[`eox-map`].layers}
      ></eox-map>
    </div>
  `}})))()}var et,j,M,tt;function nt(){return(nt=e((()=>{n(),y(),ne(),re(),et=`https://s3.explorer.eopf.copernicus.eu/esa-zarr-sentinel-explorer-fra/tests-output/sentinel-1-grd-rtc-staging/s1-rtc-28RBS.zarr/descending`,j={enum:[1,2],options:{enum_titles:[`VV (Band 1)`,`VH (Band 2)`]}},M={type:`number`,minimum:.01,maximum:1,default:.4,step:.01,format:`range`},tt={parameters:{layout:`padded`},args:{for:`eox-map#geozarr`,storyAdditionalComponents:{"eox-map":{center:[-1989200,3310600],zoom:9,style:c,layers:[{type:`Tile`,properties:{id:`osm`,title:`OpenStreetMap`},source:{type:`OSM`}},{type:`WebGLTile`,properties:{id:`sentinel-1-rtc`,title:`Sentinel-1 RTC GeoZarr`,layerControlExpand:!0,layerControlToolsExpand:!0,layerConfig:{type:`style`,style:!0,autofill:!1,schema:{type:`object`,title:`Visualization Settings`,properties:{red:{title:`Red Channel`,type:`number`,default:1,...j},green:{title:`Green Channel`,type:`number`,default:2,...j},blue:{title:`Blue Channel`,type:`number`,default:1,...j},redMax:{title:`Red Max`,...M,default:.4},greenMax:{title:`Green Max`,...M,maximum:.5,default:.1,step:.005},blueMax:{title:`Blue Max`,...M,default:.4},gamma:{title:`Gamma Correction`,type:`number`,minimum:.5,maximum:3,default:1.2,step:.1,format:`range`}}}}},source:{type:`GeoZarr`,url:et,bands:[`vv`,`vh`]},style:{variables:{red:1,green:2,blue:1,redMax:.4,greenMax:.1,blueMax:.4,gamma:1.2},gamma:[`var`,`gamma`],color:[`color`,[`interpolate`,[`linear`],[`band`,[`var`,`red`]],0,0,[`var`,`redMax`],255],[`interpolate`,[`linear`],[`band`,[`var`,`green`]],0,0,[`var`,`greenMax`],255],[`interpolate`,[`linear`],[`band`,[`var`,`blue`]],0,0,[`var`,`blueMax`],255]]}}],id:`geozarr`}},storyCodeBefore:`import "@eox/jsonform";
import "@eox/timecontrol";`,style:s,tools:[`datetime`,`config`,`opacity`],initDate:[`first`]},render:e=>t`
    <div style="display: flex; gap: 16px; width: 100%;">
      <eox-layercontrol
        .tools=${e.tools}
        for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
        <eox-map
          id=${e.storyAdditionalComponents[`eox-map`].id}
          .center=${e.storyAdditionalComponents[`eox-map`].center}
          .zoom=${e.storyAdditionalComponents[`eox-map`].zoom}
          style="width: 100%; height: 500px;"
          .layers=${e.storyAdditionalComponents[`eox-map`].layers}
        ></eox-map>
        <eox-timecontrol .initDate=${e.initDate} for=${e.for}>
          <eox-timecontrol-date .navigation=${!0}></eox-timecontrol-date>
          <eox-timecontrol-picker
            .showDots=${!0}
            .popup=${!0}
          ></eox-timecontrol-picker>
          <eox-timecontrol-slider style="width: 100%;"></eox-timecontrol-slider>
        </eox-timecontrol>
      </div>
    </div>
  `}})))()}var rt,it,at;function ot(){return(ot=e((()=>{n(),y(),te(),ne(),re(),ee(`EPSG:6932`,`+proj=laea +lat_0=-90 +lon_0=0 +x_0=0 +y_0=0 +datum=WGS84 +units=m +no_defs +type=crs`,[-445e4,-445e4,445e4,445e4]),rt=`https://s3.waw4-1.cloudferro.com/EarthCODE/OSCAssets/med_cubes/ocean-med-biophysics.zarr`,it={variables:{min:0,max:40},color:[`interpolate`,[`linear`],[`band`,1],[`var`,`min`],[`color`,0,210,255,[`band`,2]],[`+`,[`var`,`min`],[`*`,[`-`,[`var`,`max`],[`var`,`min`]],1/3]],[`color`,254,217,118,[`band`,2]],[`+`,[`var`,`min`],[`*`,[`-`,[`var`,`max`],[`var`,`min`]],2/3]],[`color`,253,141,60,[`band`,2]],[`var`,`max`],[`color`,189,0,38,[`band`,2]]]},at={parameters:{layout:`padded`},args:{for:`eox-map#geozarr-multiband`,storyAdditionalComponents:{"eox-map":{center:[0,0],zoom:2,style:c,layers:[{type:`Tile`,properties:{id:`arctic-basemap`,title:`Natural Earth I Shaded Relief (Arctic Portal WMS)`,role:`base`},source:{type:`TileWMS`,url:`https://geoserver.arcticportal.org/geoserver/ows`,params:{LAYERS:`basemap:NE_Drape`,TILED:!0,VERSION:`1.1.1`,TRANSPARENT:!0,SRS:`EPSG:4326`},serverType:`geoserver`,crossOrigin:`anonymous`}},{type:`WebGLTile`,properties:{id:`sea-ice-cube`,title:`Mediterranean Biophysics GeoZarr`,layerControlExpand:!0,layerControlToolsExpand:!0,layerConfig:{type:`style`,style:!0,autofill:!0}},source:{type:`GeoZarr`,crossOrigin:`anonymous`,url:rt,bands:[]},style:it}],id:`geozarr-multiband`}},storyCodeBefore:`import "@eox/jsonform";
import "@eox/timecontrol";
import { registerProjection } from "@eox/map/src/helpers";

const crs = "+proj=laea +lat_0=-90 +lon_0=0 +x_0=0 +y_0=0 +datum=WGS84 +units=m +no_defs +type=crs";
registerProjection("EPSG:6932", crs, [
  -4450000,
  -4450000,
  4450000,
  4450000,
]);`,style:s,tools:[`datetime`,`config`,`opacity`],initDate:[`first`]},render:e=>t`
    <div style="display: flex; gap: 16px; width: 100%;">
      <eox-layercontrol
        .tools=${e.tools}
        for=${e.for}
        .style=${e.style}
      ></eox-layercontrol>
      <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
        <eox-map
          id=${e.storyAdditionalComponents[`eox-map`].id}
          .center=${e.storyAdditionalComponents[`eox-map`].center}
          .zoom=${e.storyAdditionalComponents[`eox-map`].zoom}
          .projection=${e.storyAdditionalComponents[`eox-map`].projection}
          style="width: 100%; height: 500px;"
          .layers=${e.storyAdditionalComponents[`eox-map`].layers}
        ></eox-map>
        <eox-timecontrol .initDate=${e.initDate} for=${e.for}>
          <eox-timecontrol-date .navigation=${!0}></eox-timecontrol-date>
          <eox-timecontrol-picker
            .showDots=${!0}
            .popup=${!0}
          ></eox-timecontrol-picker>
          <eox-timecontrol-slider style="width: 100%;"></eox-timecontrol-slider>
        </eox-timecontrol>
      </div>
    </div>
  `}})))()}function st(){return(st=e((()=>{xe(),Ce(),Te(),De(),C(),T(),Oe(),Ae(),Me(),k(),Be(),He(),We(),Ke(),Je(),Xe(),$e(),nt(),ot()})))()}var N,ct;function lt(){return(lt=e((()=>{y(),v(),k(),{args:N}=O,ct={...O,args:{...N,additionalComponents:{"eox-map":{...N.additionalComponents[`eox-map`],center:[0,0],zoom:1,layers:[p,ye],id:`scaled-raster-legend`}},for:`eox-map#scaled-raster-legend`}}})))()}var ut,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,dt;function ft(){return(ft=e((()=>{st(),lt(),ut={title:`Elements/eox-layercontrol`,tags:[`autodocs`],component:`eox-layercontrol`,parameters:{componentSubtitle:`Manage and configure OpenLayers map layers`,layout:`centered`},argTypes:{tools:{control:{type:`multi-select`},options:[`info`,`opacity`,`config`,`datetime`,`legend`,`sort`,`remove`]}}},P=be,F=Se,I=we,L=Ee,R=S,z=w,B=E,V=ke,H=je,U=O,W=ct,G=ze,K=Ve,q=Ue,J=qe,Y=Ye,X=Qe,Z=Ge,Q=tt,$=at,dt=[`Primary`,`ExclusiveLayers`,`OptionalLayers`,`ExpandedLayers`,`Tools`,`LayerConfig`,`LayerStylesConfig`,`LayerDateTime`,`LayerLegend`,`LayerLegendDynamic`,`ScaledRasterLegend`,`HiddenLayers`,`AddExternalLayer`,`LayerZoomState`,`ToolsAsList`,`ToolsAutoExpand`,`ColoredLayers`,`Unstyled`,`GeoZarr`,`GeoZarrMultiband`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`PrimaryStory`,...P.parameters?.docs?.source},description:{story:"Basic usage of eox-layercontrol. It shows that also with a `for` attribute,\nit automatically connects to the first `eox-map` it finds in the DOM.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`ExclusiveLayersStory`,...F.parameters?.docs?.source},description:{story:"Demonstrates mutually exclusive layers. By setting the `layerControlExclusive` property on map layers, only one layer can be visualized at a time. Useful for toggling between base layers or other exclusive datasets. The example shows two layers, only one of which can be active at a time.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`OptionalLayersStory`,...I.parameters?.docs?.source},description:{story:"Demonstrates optional layers. By setting the `layerControlOptional` property, layers are initially hidden from the main layer list and appear in a selection interface. Users can add optional layers to the list manually, and removing a layer returns it to the optional pool. This is useful for large datasets or overlays that should not clutter the main view.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`ExpandedLayersStory`,...L.parameters?.docs?.source},description:{story:"Shows how to pre-expand layers in the control. By setting the `layerControlExpand` property, the corresponding layer dropdown is opened by default, making its details and tools immediately visible. This is useful for highlighting important layers or groups.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`ToolsStory`,...R.parameters?.docs?.source},description:{story:"Demonstrates the use of layer tools. The layer control accepts a `tools` array, enabling extra functionalities such as info, opacity, config, datetime (time), legend, sort, and remove. This example shows how to configure and display these tools for each layer.\nIn the Controls panel, try toggling different combinations of tools to see how the layer control adapts.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`LayerConfigStory`,...z.parameters?.docs?.source},description:{story:'Shows the config tool in action. The "config" tool reads settings from the `layerConfig` property and renders a form based on a provided JSON schema, allowing users to update source URL parameters and other settings. Requires the `@eox/jsonform` package for form rendering.\nThis example demonstrates `layerConfig.type: "tileUrl"` , with a top level special option `removeProperties` in the schema that describes a list of parameter keys whose initial tile URL values are dropped, so they are not carried over as start values into the form updates.',...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`LayerStylesConfigStory`,...B.parameters?.docs?.source},description:{story:`Demonstrates layer style configuration. The "styles" tool allows users to modify layer appearance, such as color and opacity, using a dedicated interface. Useful for customizing the look and feel of map layers interactively.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`layerDatetimeStory`,...V.parameters?.docs?.source},description:{story:'Shows how to modify layer time properties. By adding the "datetime" tool, users can interact with time-based layers, adjusting the current step, available values, and playback controls. The `layerDatetime` property passes configuration options to the time control.',...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`layerLegendStory`,...H.parameters?.docs?.source},description:{story:'Demonstrates dynamic color legends for layers. The "legend" tool reads configuration from the `layerLegend` property and creates a color legend based on value ranges and domains. Supports partial configuration of the color-legend-element. Useful for visualizing data ranges and categories.',...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`layerLegendDynamicStory`,...U.parameters?.docs?.source},description:{story:"Demonstrates dynamic color legends that update when the layer configuration changes. Using `rangeProperty` and `domainProperties`, the legend reacts to slider changes and colormap selection. Also defines the property `colormapRegistry` on the LayerControl with externally supplied ranges for given colormap.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`scaledRasterLegendStory`,...W.parameters?.docs?.source},description:{story:`Demonstrates a dynamic legend and value slider with scaled units using the N9_OMI_trno2-COG collection.
The displayUnitMultiplier scales raw scientific values (0 to 3.7e15) down to user-friendly units
(0 to 37 in 10^14 molecules/cm²) on the slider and legend, while the underlying OpenLayers XYZ tile URL
preserves the raw parameters.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`HiddenLayersStory`,...G.parameters?.docs?.source},description:{story:"Shows how to hide layers from the control. By setting the `layerControlHide` property, layers are excluded from the layer control UI but may still be rendered on the map. Useful for background or technical layers that should not be user-managed.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`addExternalLayerStory`,...K.parameters?.docs?.source},description:{story:`Demonstrates adding external layers. The control can be configured to allow users to add WMS, XYZ, or import JSON layers dynamically. This example shows the interface for external layer addition and integration.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`layerZoomStateStory`,...q.parameters?.docs?.source},description:{story:"Shows zoom-based layer state. Layers can be configured with `minZoom` and `maxZoom` properties, and the control will indicate their visibility state based on the current map zoom. The color change state is visible when `showLayerZoomState` is enabled.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`toolsAsListStory`,...J.parameters?.docs?.source},description:{story:"Shows tools rendered as a list instead of tabs. By enabling the `toolsAsList` property, the tools section is displayed as a vertical list, which can be useful for compact or mobile layouts.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`toolsAutoExpandStory`,...Y.parameters?.docs?.source},description:{story:"Demonstrates the `toolsAutoExpand` property. When enabled, toggling a layer's visibility automatically expands or collapses its tools section. Additionally, the manual tools toggle button is hidden, as the visibility checkbox takes over its role.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`layerColorStory`,...X.parameters?.docs?.source},description:{story:`Demonstrates color swatches for layers. Shows how to define and display custom colors for layers, useful for thematic mapping and visual differentiation of datasets.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`unstyledStory`,...Z.parameters?.docs?.source},description:{story:"Demonstrates the unstyled version of the element. By setting the `unstyled` property, the layer control is rendered without default styles, allowing for custom styling and integration into different design systems.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`geozarrStory`,...Q.parameters?.docs?.source},description:{story:'Demonstrates multi-dimensional GeoZarr layer support in eox-layercontrol. Connects to zarr.json and GeoZarr dimensions to dynamically populate time controls, band/variable selection, and value ranges.\n\nWhen the store has a time axis, `eox-map` sets up the layer\'s `layerDatetime` (for the "datetime" tool) and `timeControlValues` (for `eox-timecontrol`) from it. Both properties follow the same rules:\n- Not set: filled from the store\'s time axis.\n- `false`: not set up.\n- Set by the client: kept. A `timeControlValues` list stays as given. A `layerDatetime` object keeps its options, gets `controlValues` and `sliceMap` from the store, and opens the slice whose date matches `currentStep` exactly, otherwise the earliest slice.\n\nUpdating a layer with the same `id` runs the time setup again only when the update changes the source, `layerDatetime` or `timeControlValues`. The current `currentStep` stays unless the update sets another one.\n\nThe "datetime" tool shows once `layerDatetime` has `controlValues`.',...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`geozarrMultibandStory`,...$.parameters?.docs?.source},description:{story:`Demonstrates dynamic multi-band, multi-dimensional GeoZarr datacube controls with eox-layercontrol and eox-timecontrol.

Visualizes the Sea Ice GeoZarr datacube in a polar stereographic projection (EPSG:6932).
Shows how selecting a band (e.g. Sea Surface Salinity, Floes Density, Sea Ice Thickness) dynamically switches
the active band, updates the layerConfig min and max ranges from the variable's valid_range (falling back to defaults when omitted),
and seamlessly updates the timeline in both eox-layercontrol and eox-timecontrol.

\`\`\`html
<div style="display: flex; gap: 16px;">
  <eox-layercontrol for="eox-map#geozarr-multiband" tools='["datetime","config","opacity"]'></eox-layercontrol>
  <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
    <eox-map id="geozarr-multiband" projection="EPSG:6932"></eox-map>
    <eox-timecontrol for="eox-map#geozarr-multiband">
      <eox-timecontrol-date navigation="true"></eox-timecontrol-date>
      <eox-timecontrol-picker showDots="true" popup="true"></eox-timecontrol-picker>
      <eox-timecontrol-slider></eox-timecontrol-slider>
    </eox-timecontrol>
  </div>
</div>
\`\`\``,...$.parameters?.docs?.description}}}})))()}ft();export{K as AddExternalLayer,X as ColoredLayers,F as ExclusiveLayers,L as ExpandedLayers,Q as GeoZarr,$ as GeoZarrMultiband,G as HiddenLayers,z as LayerConfig,V as LayerDateTime,H as LayerLegend,U as LayerLegendDynamic,B as LayerStylesConfig,q as LayerZoomState,I as OptionalLayers,P as Primary,W as ScaledRasterLegend,R as Tools,J as ToolsAsList,Y as ToolsAutoExpand,Z as Unstyled,dt as __namedExportsOrder,ut as default};