import{n as e,r as t,s as n,t as r}from"./rolldown-runtime-DJdMvP4l.js";import{a as i,d as a,h as o,l as s,n as c,o as l,t as u}from"./lit-98sSmjy8.js";import{_ as d,g as f,h as p,l as m,m as h,p as g,r as _,s as v,t as y,u as b}from"./live-BubmcAJv.js";import{$a as x,Er as S,Qa as ee,Tr as te,Za as C,aa as ne,ba as re,ca as ie,co as ae,eo as oe,er as se,gr as ce,hr as le,ia as ue,io as de,la as fe,lo as pe,no as me,ro as he,so as ge,tr as _e,uo as ve,ya as ye}from"./helpers-CSpj_-_n.js";import{a as be,i as xe,n as Se,o as Ce,r as we,t as Te}from"./getElement-mWGNPgQC.js";import{i as Ee,n as De,r as Oe,t as ke}from"./directive-C8K9qxm8.js";import{A as Ae,j as je,k as Me}from"./proj4-17fxcBDq.js";import{Qt as Ne,Zt as Pe}from"./TileEventType-8c4yTdgU.js";import{_ as Fe,m as Ie}from"./main-BZW3JF1K.js";var Le;function Re(){return(Re=e((()=>{s(),Oe(),g(),Le=ke(class extends De{constructor(){super(...arguments),this.key=i}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(h(e),this.key=t),n}})})))()}function ze(){return(ze=e((()=>{Re()})))()}var Be;function Ve(){return(Ve=e((()=>{Be=e=>{e.hoverInteraction=e.eoxMap.selectInteractions.SelectLayerHoverInteraction,e.clickInteraction=e.eoxMap.selectInteractions.SelectLayerClickInteraction;let t=()=>{e.requestUpdate()};e.hoverInteraction.selectStyleLayer.on(`change`,t),e.clickInteraction.selectStyleLayer.on(`change`,t)}})))()}var He;function Ue(){return(Ue=e((()=>{He=(e,t,n)=>{if(e.clickId===t)return;let r=n?[]:[t];e.hoverInteraction.highlightById(r)}})))()}var We;function Ge(){return(Ge=e((()=>{We=(e,t,n)=>{e.stopPropagation();let r=Number(e.target.getAttribute(`index`)),i=t.drawLayer.getSource().getFeatures()[r];t.drawLayer.getSource().removeFeature(i),t.drawnFeatures.splice(r,1),n.emitDrawnFeatures(!0),t.requestUpdate()}})))()}var Ke,qe;function Je(){return(Je=e((()=>{Ke={duration:750,padding:[20,20,20,20]},qe={type:`FeatureCollection`,features:[]}})))()}var Ye;function Xe(){return(Xe=e((()=>{Je(),Ye=(e,t)=>{let{clickId:n,drawLayer:r,olMap:i,clickInteraction:a}=t,o=a.getId(e);if(n===o){let e=r.getSource().getExtent();i.getView().fit(e,Ke),a.highlightById([])}else{let n=t.eoxMap.projection||`EPSG:3857`,r=t.eoxDrawTools.projection,s=e.clone().getGeometry().transform(r,n).getExtent();a.highlightById([o]),i.getView().fit(s,Ke)}t.requestUpdate()}})))()}var Ze;function Qe(){return(Qe=e((()=>{u(),ze(),Ge(),Ve(),Ue(),Xe(),Ze=class extends c{static properties={eoxDrawTools:{attribute:!1,state:!0},eoxMap:{attribute:!1,state:!0},olMap:{attribute:!1,state:!0},draw:{attribute:!1,state:!0},drawLayer:{attribute:!1,state:!0},drawnFeatures:{attribute:!1,state:!0,type:Array},featureName:{attribute:!1,state:!0,type:String},featureNameKey:{attribute:!1,state:!0,type:String},modify:{attribute:!1,state:!0},unstyled:{type:Boolean}};hoverInteraction;clickInteraction;hoverId;clickId;constructor(){super(),this.eoxDrawTools=null,this.eoxMap=null,this.olMap=null,this.draw=null,this.drawLayer=null,this.drawnFeatures=[],this.featureName=`Feature`,this.featureNameKey=null,this.modify=null,this.unstyled=!1}_handleDelete(e){We(e,this,this.eoxDrawTools),this.dispatchEvent(new CustomEvent(`changed`,{bubbles:!0}))}_handleFeatureSelectAndDeselect(e){Ye(e,this)}_handleHoverFeature(e,t=!1){He(this,e,t)}firstUpdated(){Be(this)}createRenderRoot(){return this}render(){this.hoverId=this.hoverInteraction?.selectedFids[0],this.clickId=this.clickInteraction?.selectedFids[0];let e=a`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>trash-can-outline</title>
      <path
        d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z"
      />
    </svg>`;return a`
      <ul class="list no-space">
        ${this.drawnFeatures.map((t,n)=>{let r=n+1,o=Object.values(this.eoxMap.selectInteractions)[0].getId(t),s=this.hoverId===o,c=this.clickId===o,l=s?`surface-container-low`:c?`fill`:i,u=this.featureNameKey?.split(`.`),d=t.get(this.featureNameKey)||u?.reduce((e,t)=>e?.[t],{...t.getProperties()})||`${this.featureName} ${r}`;return Le(r,a`
              <li
                class="${l} no-round"
                @mouseover=${()=>this._handleHoverFeature(o)}
                @mouseout=${()=>this._handleHoverFeature(o,!0)}
                @click="${()=>this._handleFeatureSelectAndDeselect(t)}"
              >
                <div class="max">
                  <span class="title">${d}</span>
                </div>
                <button
                  index=${n}
                  data-cy="deleteFeatureBtn"
                  class="transparent square small error-text front"
                  @click="${this._handleDelete}"
                >
                  ${this.unstyled?`x`:a`<i class="small">${e}</i>`}
                </button>
              </li>
            `)})}
      </ul>
    `}},customElements.define(`eox-drawtools-list`,Ze)})))()}var $e;function et(){return(et=e((()=>{$e=e=>{let{multipleFeatures:t,drawnFeatures:n,currentlyDrawing:r}=e;return{drawDisabled:!t&&n?.length>0||r,discardDisabled:!n?.length&&!r}}})))()}function tt(e){navigator.clipboard.writeText(e).then(function(){},function(e){console.error(`Could not copy text: `,e)})}var nt;function rt(){return(rt=e((()=>{fe(),nt=(e,t)=>new ie().writeFeaturesObject(e,t)})))()}var it;function at(){return(at=e((()=>{ne(),it=(e,t)=>new ue().writeFeatures(e,t)})))()}var ot;function st(){return(st=e((()=>{u(),et(),ot=class extends c{static properties={multipleFeatures:{attribute:!1,type:Boolean},drawnFeatures:{attribute:!1,state:!0,type:Array},currentlyDrawing:{attribute:!1,state:!0,type:Boolean},drawFunc:{attribute:!1,type:Object},select:{type:Boolean},importFeatures:{attribute:`import-features`,type:Boolean},showEditor:{attribute:`show-editor`,type:Boolean},geoJSON:{attribute:`geo-json`,type:String},type:{attribute:`type`,type:String},unstyled:{type:Boolean}};#e=!0;#t=!0;constructor(){super(),this.multipleFeatures=!1,this.drawnFeatures=[],this.importFeatures=!1,this.showEditor=!1,this.currentlyDrawing=!1,this.drawFunc=null,this.geoJSON=``,this.type=`Polygon`,this.unstyled=!1,this.select=!1}updateButtonStates(){let{drawDisabled:e,discardDisabled:t}=$e(this);this.#e=e,this.#t=t}createRenderRoot(){return this}render(){this.updateButtonStates();let e=this.currentlyDrawing?`drawing`:`draw`,t={Polygon:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <title>shape-polygon-plus</title>
        <path
          d="M17,15.7V13H19V17L10,21L3,14L7,5H11V7H8.3L5.4,13.6L10.4,18.6L17,15.7M22,5V7H19V10H17V7H14V5H17V2H19V5H22Z"
        />
      </svg>`,Point:a`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <title>vector-point-plus</title>
          <path
            d="M9 9V15H15V9H9M11 11H13V13H11V11M18 15V18H15V20H18V23H20V20H23V18H20V15H18Z"
          />
        </svg>
      `,Circle:a`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <title>shape-circle-plus</title>
          <path
            d="M11,19A6,6 0 0,0 17,13H19A8,8 0 0,1 11,21A8,8 0 0,1 3,13A8,8 0 0,1 11,5V7A6,6 0 0,0 5,13A6,6 0 0,0 11,19M19,5H22V7H19V10H17V7H14V5H17V2H19V5Z"
          />
        </svg>
      `,LineString:a`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <title>vector-polyline-plus</title>
          <path
            d="M2 3V9H4.95L6.95 15H6V21H12V16.41L17.41 11H22V5H16V9.57L10.59 15H9.06L7.06 9H8V3H2M4 5H6V7H4V5M18 7H20V9H18V7M18 15V18H15V20H18V23H20V20H23V18H20V15H18M8 17H10V19H8V17Z"
          />
        </svg>
      `,Box:a`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <title>shape-rectangle-plus</title>
          <path
            d="M19,6H22V8H19V11H17V8H14V6H17V3H19V6M17,17V14H19V19H3V6H11V8H5V17H17Z"
          />
        </svg>
      `},n=a`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>cursor-default-click</title>
      <path
        d="M10.76,8.69A0.76,0.76 0 0,0 10,9.45V20.9C10,21.32 10.34,21.66 10.76,21.66C10.95,21.66 11.11,21.6 11.24,21.5L13.15,19.95L14.81,23.57C14.94,23.84 15.21,24 15.5,24C15.61,24 15.72,24 15.83,23.92L18.59,22.64C18.97,22.46 19.15,22 18.95,21.63L17.28,18L19.69,17.55C19.85,17.5 20,17.43 20.12,17.29C20.39,16.97 20.35,16.5 20,16.21L11.26,8.86L11.25,8.87C11.12,8.76 10.95,8.69 10.76,8.69M15,10V8H20V10H15M13.83,4.76L16.66,1.93L18.07,3.34L15.24,6.17L13.83,4.76M10,0H12V5H10V0M3.93,14.66L6.76,11.83L8.17,13.24L5.34,16.07L3.93,14.66M3.93,3.34L5.34,1.93L8.17,4.76L6.76,6.17L3.93,3.34M7,10H2V8H7V10"
      />
    </svg>`,r=a`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>trash-can-outline</title>
      <path
        d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z"
      />
    </svg>`,o=a`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>pencil-outline</title>
      <path
        d="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z"
      />
    </svg>`,s=a`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>import</title>
      <path
        d="M14,12L10,8V11H2V13H10V16M20,18V6C20,4.89 19.1,4 18,4H6A2,2 0 0,0 4,6V9H6V6H18V18H6V15H4V18A2,2 0 0,0 6,20H18A2,2 0 0,0 20,18Z"
      />
    </svg>`,c=a`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>content-copy</title>
      <path
        d="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z"
      />
    </svg>`;return a`
      <nav>
        <slot></slot>
        <div class="max">
          <!-- Draw Button -->
          <button
            data-cy="drawBtn"
            class="transparent square primary-text no-margin small"
            title="${this.unstyled?this.select?`Select`:`Draw`:``}"
            ?disabled="${this.#e||i}"
            @click="${()=>this.drawFunc.start()}"
          >
            ${this.unstyled?e:a`
                  <i class="small"
                    >${this.select?n:t[this.type]}</i
                  >
                  <span class="tooltip bottom">
                    ${this.select?`Select`:`Draw`}
                  </span>
                `}
          </button>

          <!-- Discard Button -->
          <button
            data-cy="discardBtn"
            class="transparent square error-text no-margin small"
            title="${this.unstyled?`Discard`:``}"
            ?disabled="${this.#t||i}"
            @click="${()=>this.drawFunc.discard()}"
          >
            ${this.unstyled?`discard`:a`
                  <i class="small">${r}</i>
                  <span class="tooltip bottom">Discard</span>
                `}
          </button>
        </div>

        <!-- Editor Button -->
        ${m(this.showEditor,()=>a`
            <button
              data-cy="editorBtn"
              class="transparent circle primary-text no-margin small"
              title="${this.unstyled?`Edit features`:``}"
              @click=${()=>this.renderRoot.querySelector(`#editor`).classList.toggle(`hidden`)}
            >
              ${this.unstyled?`import`:a`
                    <i class="small">${o}</i>
                    <span class="tooltip bottom">Edit features</span>
                  `}
            </button>
          `)}

        <!-- Import Button -->
        ${m(this.importFeatures,()=>a`
            <!-- Import Input Field : Hidden -->
            <input
              type="file"
              id="import-file"
              style="display: none;"
              @change=${this.drawFunc.import}
            />

            <!-- Main Import Button -->
            <button
              data-cy="importBtn"
              class="transparent circle primary-text no-margin small"
              title="${this.unstyled?`Import features`:``}"
              @click=${()=>this.querySelector(`#import-file`).click()}
            >
              ${this.unstyled?`import`:a`
                    <i class="small">${s}</i>
                    <span class="tooltip bottom">Import features</span>
                  `}
            </button>
          `)}
      </nav>

      <!-- Geo JSON Wrapper -->
      ${m(this.showEditor,()=>a`
          <div id="editor" class="field border extra hidden">
            <!-- Geo JSON Editor -->
            <textarea
              style="font-family: monospace; font-size: small; line-height: 1.4; padding: 0.4rem;"
              @drop=${this.drawFunc.import}
              @input=${this.drawFunc.editor}
              .value=${this.geoJSON}
            ></textarea>

            <!-- Geo JSON Copy Button -->
            <button
              data-cy="copyBtn"
              class="circle absolute bottom right medium-margin aloha"
              style="z-index: 1"
              @click=${()=>tt(this.geoJSON)}
            >
              ${this.unstyled?`copy`:a`
                    <i class="tiny">${c}</i>
                    <span class="tooltip top">Copy</span>
                  `}
            </button>
          </div>
        `)}
    `}},customElements.define(`eox-drawtools-controller`,ot)})))()}var ct;function lt(){return(lt=e((()=>{be(),xe(),we(),ct=`
  ${Ce}
  :host {
    --padding: 0.5rem;
  }
  .drawtitle {
    padding-left: var(--padding);
    padding-right: var(--padding);
  }
  .hidden {
    display: none;
  }
`})))()}var ut;function dt(){return(dt=e((()=>{ut=(e,t=!1)=>{(()=>{if(e.emitDrawnFeatures(t),!e.multipleFeatures)e.draw?.setActive(!1),e.selectionEvents.removeSelectionEvent(),e.currentlyDrawing=!1;else if(e.continuous){if(!e.layerId)e.drawLayer.getSource().clear(),e.drawnFeatures=[];else{let t=e.drawLayer.getSource().getFeatures().at(-1);if(e.drawLayer.getSource().clear(),!t)return;e.drawLayer.getSource().addFeature(t),e.drawnFeatures=[t]}}})(),e.requestUpdate()}})))()}var ft;function pt(){return(pt=e((()=>{ft=e=>{e.drawLayer.set(`isDrawingEnabled`,!0),e.draw?.setActive(!0),e.selectionEvents.addSelectionEvent(),e.currentlyDrawing=!0,e.requestUpdate()}})))()}function mt(e,t,n){let r=e.findIndex(e=>e.properties.id===t);if(r!==-1)return e.splice(r,1,...n),e;for(let r of e)if(r.type===`Group`){let e=mt(r.layers,t,n);e?.length&&(r.layers=e)}return e}var ht;function gt(){return(gt=e((()=>{ht=(e,t,n)=>{if(!n||!t)return;let r=t.getLayerById(n),i=r?JSON.parse(JSON.stringify(r.get(`_jsonDefinition`))):null;if(!i){console.error(`Layer with id ${n} not found`);return}i.interactions=[{type:`select`,active:!1,options:{id:`SelectLayerHoverInteraction`,condition:`pointermove`,active:!1,style:e.featureStyles?.hover||{"fill-color":`rgba(0, 0, 0,0.0)`,"stroke-color":`#3399CC`,"stroke-width":2.5}}},{type:`select`,options:{id:`SelectLayerClickInteraction`,condition:`click`,multi:e.multipleFeatures,modify:e.allowModify,active:!1,style:e.featureStyles?.click||{"fill-color":`rgba(0, 0, 0,0.0)`,"stroke-color":`rgba(0, 0, 0,0.0)`}}}],t.addOrUpdateLayer(i),mt(t.layers,n,[i]);let a=e.draw;e.draw=t.selectInteractions.SelectLayerClickInteraction,a?.setActive(!1),t.selectInteractions.SelectLayerClickInteraction?.setActive(!1),t.selectInteractions.SelectLayerHoverInteraction?.setActive(!1)}})))()}var _t,vt;function yt(){return(yt=e((()=>{je(),_t=e=>{let t=e.getGeometry();if(!t)return;let n=``;if(t.getType()===`Polygon`||t.getType()===`MultiPolygon`){let e=Me(t);n=e>1e6?(e/1e6).toFixed(2)+` km²`:e.toFixed(2)+` m²`}else if(t.getType()===`LineString`||t.getType()===`MultiLineString`){let e=Ae(t);n=e>1e3?(e/1e3).toFixed(2)+` km`:e.toFixed(2)+` m`}else if(t.getType()===`Circle`){let e=t.getRadius(),r=Math.PI*e**2;n=r>1e6?(r/1e6).toFixed(2)+` km²`:r.toFixed(2)+` m²`}n&&e.get(`measure`)!==n&&e.set(`measure`,n)},vt=e=>{let t=e.drawLayer.getSource();t.on(`addfeature`,e=>{let t=e.feature;t&&(_t(t),t.getGeometry().on(`change`,()=>_t(t)))}),t.getFeatures().forEach(e=>{_t(e),e.getGeometry().on(`change`,()=>_t(e))})}})))()}var bt;function xt(){return(xt=e((()=>{dt(),gt(),yt(),Se(),bt=(e,t)=>{let n=Te(e.for),r=n.map,i=`0, 65, 112`;e.drawLayer=n.addOrUpdateLayer({zIndex:100,type:`Vector`,properties:{id:`drawLayer`,layerControlHide:!0,isDrawingEnabled:!1,multipleFeatures:t},source:{type:`Vector`},style:e.featureStyles?.layer||{"fill-color":`rgba(${i}, 0.1)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":2,"circle-radius":5,"circle-fill-color":`rgba(${i}, 1)`,...e.measure&&{"text-value":[`coalesce`,[`get`,`measure`],``],"text-fill-color":`rgba(${i}, 1)`,"text-stroke-color":`white`,"text-stroke-width":3,"text-font":`bold 14px sans-serif`,"text-overflow":!0}},interactions:[{type:`draw`,options:{active:!1,id:`drawInteraction`,type:e.type,modify:e.allowModify,stopClick:!0,style:e.featureStyles?.layer||{"fill-color":`rgba(${i}, 0.1)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":1,"stroke-line-dash":[7,3],"circle-radius":5,"circle-fill-color":`rgba(${i}, 1)`,...e.measure&&{"text-value":[`coalesce`,[`get`,`measure`],``],"text-fill-color":`rgba(${i}, 1)`,"text-stroke-color":`white`,"text-stroke-width":3,"text-font":`bold 14px sans-serif`,"text-overflow":!0}}}},...e.layerId?[]:[{type:`select`,options:{id:`SelectLayerHoverInteraction`,condition:`pointermove`,style:e.featureStyles?.hover||{"fill-color":`rgba(${i}, 0.2)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":2},tooltip:!1}},{type:`select`,options:{id:`SelectLayerClickInteraction`,condition:`click`,panIn:!0,style:e.featureStyles?.click||{"fill-color":`rgba(${i}, 0.2)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":2}}}]]}),e.draw=n.interactions.drawInteraction,e.modify=n.interactions.drawInteraction_modify,ht(e,n,e.layerId),e.measure&&vt(e);let a=()=>e.onModifyEnd(),o=t=>{let n=!!t?.isUser;ut(e,n)};return e.modify?.on(`modifyend`,a),e.measure&&e.draw&&typeof e.draw.on==`function`&&e.draw.on(`drawstart`,e=>{let t=e.feature;_t(t),t.getGeometry().on(`change`,()=>_t(t))}),n.addEventListener(`addfeatures`,o),{EoxMap:n,OlMap:r,reset:e=>{e.eoxMap&&e.drawLayer&&(e.drawLayer.getSource().clear(),e.eoxMap.map.removeLayer(e.drawLayer),e.modify?.un(`modifyend`,a),e.eoxMap.removeEventListener(`addfeatures`,o),e.layerId||(e.draw=null),e.modify=null)}}}})))()}var St;function Ct(){return(Ct=e((()=>{St=(e,t=!1)=>{e.drawnFeatures=[],e.draw?.setActive(!1),e.layerId&&e.selectionEvents.removeSelectionEvent(),e.drawLayer.getSource().clear(),e.geoJSON=null,e.emitDrawnFeatures(t),e.currentlyDrawing=!1,e.requestUpdate()}})))()}var wt;function Tt(){return(Tt=e((()=>{rt(),at(),wt=(e,t)=>{setTimeout(()=>{let n=e.drawLayer.getSource().getFeatures(),r=e.eoxMap.projection||`EPSG:3857`,i=e.projection,a=i?n.map(e=>{e=e.clone();let t=e.getGeometry().transform(r,i);return e.setGeometry(t),e}):n;e.setDrawnFeaturesInternal?e.setDrawnFeaturesInternal(a):e.drawnFeatures=a;let o;switch(e.format){case`geojson`:o=nt(e.drawnFeatures);break;case`wkt`:o=it(e.drawnFeatures);break;default:o=e.drawnFeatures}e.updateGeoJSON(),e.requestUpdate(),t(o)},0)}})))()}var Et;function Dt(){return(Dt=e((()=>{ye(),ve(),Et=e=>{let t=t=>{if(t?.detail.id!==`SelectLayerClickInteraction`||!t.detail.feature)return;typeof t.detail.feature.getGeometry().getCoordinates!=`function`&&(t.detail.feature=re(t.detail.feature)),e.drawLayer.getSource().addFeature(t.detail.feature);let n=ge(e.eoxMap,`addfeatures`,{detail:t.detail,activity:!1,action:`addfeatures`});n.isUser=!0};return{addSelectionEvent:()=>{e.layerId&&(e.eoxMap.selectInteractions.SelectLayerHoverInteraction?.setActive(!0),e.eoxMap.addEventListener(`select`,t))},removeSelectionEvent:()=>{let n=e.eoxMap.selectInteractions?.SelectLayerHoverInteraction;n&&(n.selectedFids=[],n?.setActive(!1)),e.eoxMap.removeEventListener(`select`,t)}}}})))()}function Ot(e,t){t&&(e.discardDrawing(),e.selectionEvents.removeSelectionEvent(),e.draw=t.interactions.drawInteraction,t.selectInteractions.SelectLayerClickInteraction.remove(),t.selectInteractions.SelectLayerHoverInteraction.remove())}var kt;function At(){return(At=e((()=>{gt(),kt=(e,t,n,r)=>{t&&(n?(r&&n!==r&&Ot(e,t),ht(e,t,n)):!n&&r&&Ot(e,t))}})))()}var jt;function Mt(){return(Mt=e((()=>{jt=e=>{e.currentlyDrawing&&(e.draw?.setActive(!1),e.currentlyDrawing=!1,e.requestUpdate())}})))()}var Nt;function Pt(){return(Pt=e((()=>{Mt(),Nt=(e,t)=>{e.key===`Escape`&&jt(t)}})))()}function Ft(e,t){let n=e.drawnFeatures.indexOf(t);n>-1&&It(e,n)}function It(e,t){if(t>-1&&t<e.drawnFeatures.length){let n=[...e.drawnFeatures];n.splice(t,1),e.drawnFeatures=n,e.emitDrawnFeatures()}}function Lt(e,t,n={}){e.cancelPendingSelection?.();let r=[t].flat().filter(e=>e!=null&&e!==``&&!(typeof e==`object`&&!Object.keys(e).length));if(!r.length){e.drawLayer?.getSource().clear(),e.drawnFeatures=[];return}let i=e.eoxMap,a=e.layerId?i?.getLayerById(e.layerId):void 0;if(!a||!i)return;let{featureProperty:o}=n,s=i.selectInteractions?.SelectLayerClickInteraction,c=e=>o?e.get(o):s?.getId?.(e)??e.getId?.()??e.get(`id`),l=(e,t)=>{if(typeof t!=`object`||!t){let n=c(e);return n!==void 0&&String(n)===String(t)}let n=t,r=typeof n.getProperties==`function`?n.getProperties():n.properties,i=o?r?.[o]??n[o]:n.id??r?.id;if(i!=null){let t=c(e);if(t!==void 0&&String(t)===String(i))return!0}let a=Object.entries(r??{}).filter(([e,t])=>e!==`geometry`&&(typeof t==`string`||typeof t==`number`||typeof t==`boolean`));return a.length>0&&a.every(([t,n])=>e.get(t)===n)},u=()=>{let e=`getSource`in a?a.getSource?.():null;if(e instanceof le)return e.getFeatures();if(a instanceof te&&i.map){let e=i.map.getSize();return e?.[0]&&e?.[1]&&a.getFeaturesInExtent(i.map.getView().calculateExtent(e))||[]}return[]},d=Array(r.length).fill(null),f=()=>{let t=u();if(!t.length)return!1;let n=!1;if(r.forEach((e,r)=>{if(d[r])return;let i=t.find(t=>l(t,e));i&&(d[r]=typeof i.getGeometry()?.getCoordinates==`function`?i.clone():re(i),n=!0)}),n&&e.drawLayer){let t=e.drawLayer.getSource();t.clear(),t.addFeatures(d.filter(Boolean)),ut(e,!1)}return d.every(Boolean)};if(f())return;let p=`getSource`in a?a.getSource?.():null,m=p instanceof le?p.on(`featuresloadend`,()=>{(!e.isConnected||f())&&h()}):i.map?.on(`rendercomplete`,()=>{(!e.isConnected||f())&&h()}),h=()=>{m&&Ne(m),e.cancelPendingSelection===h&&(e.cancelPendingSelection=null)};e.cancelPendingSelection=h,p instanceof le||i.map?.render()}function Rt(){return(Rt=e((()=>{Pe(),ye(),S(),ce(),dt()})))()}function zt(e,t){function n(e){e.preventDefault(),e.stopPropagation()}function r(e){e.srcElement.style.opacity=`0.4`}function i(e){e.srcElement.style.opacity=`1`}[`dragenter`,`dragover`,`dragleave`,`drop`].forEach(e=>{t.addEventListener(e,n,!1),[`dragenter`,`dragover`].includes(e)?t.addEventListener(e,r,!1):t.addEventListener(e,i,!1)}),t.addEventListener(`drop`,t=>Vt(t,e),!1)}function Bt(e){e.preventDefault(),e.stopPropagation()}function Vt(e,t){Bt(e);let n;n=`dataTransfer`in e&&e.dataTransfer?e.dataTransfer.files:e.target&&`files`in e.target?e.target.files:[],Array.from(n).forEach(e=>Ht(e,t)),e.target&&`value`in e.target&&(e.target.value=``)}function Ht(e,t){let n=new FileReader;n.readAsText(e),n.onloadend=function(){typeof n.result==`string`&&t.handleFeatureChange(n.result,!1,!0,!0)}}var Ut;function Wt(){return(Wt=e((()=>{u(),ve(),Qe(),st(),lt(),pt(),Mt(),xt(),Ct(),Tt(),Dt(),At(),Pt(),Rt(),Je(),Ut=class extends c{static get properties(){return{allowModify:{attribute:`allow-modify`,type:Boolean},for:{type:String},currentlyDrawing:{attribute:!1,state:!0,type:Boolean},continuous:{type:Boolean},draw:{attribute:!1,state:!0},drawLayer:{attribute:!1,state:!0},drawnFeatures:{attribute:!1,state:!0,type:Array},featureName:{attribute:`feature-name`,type:String},featureNameKey:{attribute:`feature-name-key`,type:String},layerId:{attribute:`layer-id`,type:String},featureStyles:{type:Object},modify:{attribute:!1,state:!0},multipleFeatures:{attribute:`multiple-features`,type:Boolean},measure:{type:Boolean},importFeatures:{attribute:`import-features`,type:Boolean},showEditor:{attribute:`show-editor`,type:Boolean},showList:{attribute:`show-list`,type:Boolean},projection:{type:String},noShadow:{attribute:`no-shadow`,type:Boolean},format:{type:String},type:{type:String},unstyled:{type:Boolean}}}#e;#t;#n;#r;#i=!1;#a;#o=[];#s=e=>Nt(e,this);constructor(){super(),this.allowModify=!1,this.for=`eox-map`,this.currentlyDrawing=!1,this.draw=null,this.drawLayer=null,this.layerId=``,this.featureName=`Feature`,this.featureNameKey=null,this.featureStyles=null,this.modify=null,this.multipleFeatures=!1,this.measure=!1,this.importFeatures=!1,this.showEditor=!1,this.showList=!1,this.projection=`EPSG:4326`,this.type=`Polygon`,this.selectionEvents=null,this.cancelPendingSelection=null,this.format=`feature`,this.unstyled=!1,this.noShadow=!1}set continuous(e){this.#a=e,e&&(this.multipleFeatures=!0)}get continuous(){return this.#a}setDrawnFeaturesInternal(e){this.#i=!0,this.drawnFeatures=e,this.#i=!1}set drawnFeatures(e){let t=this.#o;if(this.#o=e,this.drawLayer&&!this.#i){if(this.drawLayer.getSource().clear(),e?.length){let t=this.eoxMap?.projection||`EPSG:3857`,n=this.projection||`EPSG:4326`,r=e;t&&n&&t!==n&&(r=e.map(e=>{e=e.clone();let r=e.getGeometry().transform(n,t);return e.setGeometry(r),e})),this.drawLayer.getSource().addFeatures(r)}this.updateGeoJSON()}this.requestUpdate(`drawnFeatures`,t)}get drawnFeatures(){return this.#o}set layerId(e){kt(this,this.eoxMap,e,this.#r),this.#r=e}get layerId(){return this.#r}startDrawing(){ft(this)}stopDrawing(){jt(this)}discardDrawing(e=!1){St(this,e)}removeFeature(e){Ft(this,e)}removeFeatureByIndex(e){It(this,e)}selectFeatures(e,t){Lt(this,e,t)}handleFeatureChange(e,t=!1,n=!0,r=!1,i){this.eoxMap.parseTextToFeature(e||JSON.stringify(qe),this.drawLayer,this.eoxMap,t,n,r,i)}handleFilesChange(e){Vt(e,this)}onModifyEnd(){this.emitDrawnFeatures(!0)}updateGeoJSON(){this.#n=JSON.stringify(this.eoxMap.parseFeature(this.drawnFeatures)||qe,void 0,2)}emitDrawnFeatures(e=!1){wt(this,t=>{ge(this,`drawupdate`,{detail:t,activity:e,action:`drawupdate`})})}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}updateLayer(){this.resetLayer&&this.resetLayer(this);let{EoxMap:e,OlMap:t,reset:n}=bt(this,this.multipleFeatures);this.resetLayer=n,this.eoxMap=e,this.#t=t}firstUpdated(){this.updateLayer(),this.selectionEvents=Et(this),this.importFeatures&&zt(this,this.eoxMap),this.drawnFeatures?.length>0?this.drawnFeatures=[...this.drawnFeatures]:this.updateGeoJSON(),this.requestUpdate()}updated(e){((t=>e.has(t)&&e.get(t)!==void 0)(`for`)||e.has(`type`)&&e.get(`type`)!==this.type||e.has(`measure`)&&e.get(`measure`)!==this.measure)&&(this.updateLayer(),this.currentlyDrawing=!1)}get eoxMap(){return this.#e}set eoxMap(e){let t=this.#e;this.#e=e,this.requestUpdate(`eoxMap`,t)}connectedCallback(){if(super.connectedCallback(),document.addEventListener(`keydown`,this.#s),this.drawLayer&&this.eoxMap){let{reset:e}=bt(this,this.multipleFeatures);this.resetLayer=e}}disconnectedCallback(){super.disconnectedCallback(),this.cancelPendingSelection?.(),document.removeEventListener(`keydown`,this.#s),this.resetLayer?.(this)}render(){return a`
      <style>
        :host { display: block; }
        ${!this.unstyled&&ct}
      </style>

      <div class="drawtitle">
        <slot name="drawtitle"
          ><p><strong>Draw</strong></p></slot
        >
      </div>

      <!-- Controller Component -->
      <eox-drawtools-controller
        .drawFunc=${{start:()=>this.startDrawing(),discard:()=>this.discardDrawing(!0),editor:e=>this.handleFeatureChange(e.target.value,!0,!0,!0),import:e=>this.handleFilesChange(e)}}
        ?select=${!!this.layerId}
        .unstyled=${this.unstyled}
        .drawnFeatures=${this.drawnFeatures}
        .currentlyDrawing=${this.currentlyDrawing}
        .multipleFeatures=${this.multipleFeatures}
        .importFeatures=${this.importFeatures}
        .showEditor=${this.showEditor}
        .geoJSON=${this.#n}
        .type=${this.type}
      ></eox-drawtools-controller>

      <!-- List Component -->
      ${this.showList&&this.drawnFeatures?.length?a`<eox-drawtools-list
            .eoxDrawTools=${this}
            .eoxMap=${this.eoxMap}
            .olMap=${this.#t}
            .draw=${this.draw}
            .drawLayer=${this.drawLayer}
            .drawnFeatures=${this.drawnFeatures}
            .featureName=${this.featureName}
            .featureNameKey=${this.featureNameKey}
            .modify=${this.modify}
            .unstyled=${this.unstyled}
            @changed=${()=>{this.updateGeoJSON(),this.requestUpdate()}}
          ></eox-drawtools-list>`:i}
    `}},customElements.define(`eox-drawtools`,Ut)})))()}var Gt=r(((e,t)=>{var n=NaN,r=/^\s+|\s+$/g,i=/^[-+]0x[0-9a-f]+$/i,a=/^0b[01]+$/i,o=/^0o[0-7]+$/i,s=parseInt,c=typeof global==`object`&&global&&global.Object===Object&&global,l=typeof self==`object`&&self&&self.Object===Object&&self,u=c||l||Function(`return this`)(),d=Object.prototype.toString,f=Math.max,p=Math.min,m=function(){return u.Date.now()};function h(e){var t=typeof e;return!!e&&(t==`object`||t==`function`)}function g(e){return!!e&&typeof e==`object`}function _(e){return typeof e==`symbol`||g(e)&&d.call(e)==`[object Symbol]`}function v(e){if(typeof e==`number`)return e;if(_(e))return n;if(h(e)){var t=typeof e.valueOf==`function`?e.valueOf():e;e=h(t)?t+``:t}if(typeof e!=`string`)return e===0?e:+e;e=e.replace(r,``);var c=a.test(e);return c||o.test(e)?s(e.slice(2),c?2:8):i.test(e)?n:+e}t.exports=function(e,t,n){var r,i,a,o,s,c,l=0,u=!1,d=!1,g=!0;if(typeof e!=`function`)throw TypeError(`Expected a function`);t=v(t)||0,h(n)&&(u=!!n.leading,d=`maxWait`in n,a=d?f(v(n.maxWait)||0,t):a,g=`trailing`in n?!!n.trailing:g);function _(t){var n=r,a=i;return r=i=void 0,l=t,o=e.apply(a,n)}function y(e){return l=e,s=setTimeout(S,t),u?_(e):o}function b(e){var n=e-c,r=e-l,i=t-n;return d?p(i,a-r):i}function x(e){var n=e-c,r=e-l;return c===void 0||n>=t||n<0||d&&r>=a}function S(){var e=m();if(x(e))return ee(e);s=setTimeout(S,b(e))}function ee(e){return s=void 0,g&&r?_(e):(r=i=void 0,o)}function te(){var e=m(),n=x(e);if(r=arguments,i=this,c=e,n){if(s===void 0)return y(c);if(d)return s=setTimeout(S,t),_(c)}return s===void 0&&(s=setTimeout(S,t)),o}return te.cancel=function(){s!==void 0&&clearTimeout(s),l=0,r=c=i=s=void 0},te.flush=function(){return s===void 0?o:ee(m())},te}})),Kt,qt;function Jt(){return(Jt=e((()=>{s(),Oe(),g(),Kt=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},qt=ke(class extends De{constructor(e){if(super(e),e.type!==Ee.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=p(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],u,m,g=0,_=i.length-1,v=0,y=a.length-1;for(;g<=_&&v<=y;)if(i[g]===null)g++;else if(i[_]===null)_--;else if(s[g]===o[v])c[v]=d(i[g],a[v]),g++,v++;else if(s[_]===o[y])c[y]=d(i[_],a[y]),_--,y--;else if(s[g]===o[y])c[y]=d(i[g],a[y]),f(e,c[y+1],i[g]),g++,y--;else if(s[_]===o[v])c[v]=d(i[_],a[v]),f(e,i[g],i[_]),_--,v++;else if(u===void 0&&(u=Kt(o,v,y),m=Kt(s,g,_)),u.has(s[g])){if(u.has(s[_])){let t=m.get(o[v]),n=t===void 0?null:i[t];if(n===null){let t=f(e,i[g]);d(t,a[v]),c[v]=t}else c[v]=d(n,a[v]),f(e,i[g],n),i[t]=null;v++}else b(i[_]),_--}else b(i[g]),g++;for(;v<=y;){let t=f(e,c[y+1]);d(t,a[v]),c[v++]=t}for(;g<=_;){let e=i[g++];e!==null&&b(e)}return this.ut=o,h(e,c),l}})})))()}function Yt(){return(Yt=e((()=>{Jt()})))()}function Xt(e,t){return Zt(e,t,[]).join(``)}function Zt(e,t,n){if(e.nodeType===Ln.CDATA_SECTION||e.nodeType===Ln.TEXT)t?n.push(String(e.nodeValue).replace(/(\r\n|\r|\n)/g,``)):n.push(e.nodeValue);else for(var r=e.firstChild;r;r=r.nextSibling)Zt(r,t,n);return n}function Qt(e,t,n,r){for(var i=$t(t);i;i=en(i)){var a=e[i.namespaceURI||null];if(k(a)){var o=a[i.localName];k(o)&&o.call(r,i,n)}}}function $t(e){let t=e.firstElementChild||e.firstChild;for(;t&&t.nodeType!==Ln.ELEMENT;)t=t.nextSibling;return t}function en(e){let t=e.nextElementSibling||e.nextSibling;for(;t&&t.nodeType!==Ln.ELEMENT;)t=t.nextSibling;return t}function w(e,t,n){return tn(e,t,n)}function tn(e,t,n){for(var r=k(n)?n:{},i=0,a=e.length;i<a;++i)r[e[i]]=t;return r}function nn(e,t){return(function(n,r){var i=e.call(k(t)?t:this,n,r);k(i)&&r[r.length-1].push(i)})}function T(e,t,n,r,i){return r.push(e),Qt(t,n,r,i),r.pop()}function E(e,t,n){return(function(r,i){let a=e.call(k(n)?n:this,r,i);if(k(a)){var o=i[i.length-1],s=k(t)?t:r.localName;o[s]=a}})}function D(e,t,n){return(function(r,i){var a=e.call(k(n)?n:this,r,i);k(a)&&In(i[i.length-1],k(t)?t:r.localName,[]).push(a)})}function rn(e){return e.replace(zn,``)}function an(e){let t=/^\s*(true|1)|(false|0)\s*$/.exec(e);if(t)return k(t[1])||!1}function on(e){return sn(Xt(e,!1))}function sn(e){let t=/^\s*([+\-]?\d*\.?\d+(?:e[+\-]?\d+)?)\s*$/i.exec(e);if(t)return parseFloat(t[1])}function cn(e){return ln(Xt(e,!1))}function ln(e){let t=/^\s*(\d+)\s*$/.exec(e);if(t)return parseInt(t[1],10)}function O(e){return rn(Xt(e,!1))}function un(e){return e.getAttributeNS(Bn,`href`)}function dn(e,t){return T({},Yn,e,t)}function fn(e){return[sn(e.getAttribute(`minx`)),sn(e.getAttribute(`miny`)),sn(e.getAttribute(`maxx`)),sn(e.getAttribute(`maxy`))]}function pn(e,t){let n=fn(e),r=[sn(e.getAttribute(`resx`)),sn(e.getAttribute(`resy`))];return{crs:e.getAttribute(`CRS`)||e.getAttribute(`SRS`),extent:n,res:r}}function mn(e,t){let n=fn(e);if(k(n[0])&&k(n[1])&&k(n[2])&&k(n[3]))return n}function hn(e,t){return{min:parseFloat(e.getAttribute(`min`)),max:parseFloat(e.getAttribute(`max`))}}function gn(e,t){let n=T({},Xn,e,t);if(!k(n))return;let r=n.westBoundLongitude,i=n.southBoundLatitude,a=n.eastBoundLongitude,o=n.northBoundLatitude;if(k(r)&&k(i)&&k(a)&&k(o))return[r,i,a,o]}function _n(e,t){return T({},Hn,e,t)}function vn(e,t){return T({},Un,e,t)}function yn(e,t){return T({},Wn,e,t)}function bn(e,t){return T({},Gn,e,t)}function xn(e,t){return T({},Kn,e,t)}function Sn(e,t){return T([],qn,e,t)}function Cn(e,t){let n=an(e.getAttribute(`queryable`));return T({queryable:k(n)?n:!1},Jn,e,t)}function wn(e,t){var n=t[t.length-1];let r=T({},Jn,e,t);if(!k(r))return;let i=an(e.getAttribute(`queryable`));k(i)||(i=n.queryable),r.queryable=k(i)?i:!1;let a=ln(e.getAttribute(`cascaded`));k(a)||(a=n.cascaded),r.cascaded=a;let o=an(e.getAttribute(`opaque`));k(o)||(o=n.opaque),r.opaque=k(o)?o:!1;let s=an(e.getAttribute(`noSubsets`));k(s)||(s=n.noSubsets),r.noSubsets=k(s)?s:!1;let c=sn(e.getAttribute(`fixedWidth`));k(c)||(c=n.fixedWidth),r.fixedWidth=c;let l=sn(e.getAttribute(`fixedHeight`));k(l)||(l=n.fixedHeight),r.fixedHeight=l;let u=[`Style`,`CRS`,`AuthorityURL`];for(let e=0,t=u.length;e<t;e++){let t=u[e],i=n[t];if(k(i)){let e=In(r,t,[]);e=e.concat(i),r[t]=e}}let d=[`EX_GeographicBoundingBox`,`BoundingBox`,`Dimension`,`Attribution`,`MinScaleDenominator`,`MaxScaleDenominator`];for(let e=0,t=d.length;e<t;e++){let t=d[e];k(r[t])||(r[t]=n[t])}return r}function Tn(e,t){return{name:e.getAttribute(`name`),units:e.getAttribute(`units`),unitSymbol:e.getAttribute(`unitSymbol`),default:e.getAttribute(`default`),multipleValues:an(e.getAttribute(`multipleValues`)),nearestValue:an(e.getAttribute(`nearestValue`)),current:an(e.getAttribute(`current`)),values:O(e)}}function En(e,t){return T({},nr,e,t)}function Dn(e,t){return T({},Zn,e,t)}function On(e,t){return T({},$n,e,t)}function kn(e,t){return T({},er,e,t)}function An(e,t){return T({},Qn,e,t)}function jn(e,t){var n=En(e,t);if(k(n))return n.size=[ln(e.getAttribute(`width`)),ln(e.getAttribute(`height`))],n}function Mn(e,t){var n=En(e,t);if(k(n))return n.name=e.getAttribute(`name`),n}function Nn(e,t){var n=En(e,t);if(k(n))return n.type=e.getAttribute(`type`),n}function Pn(e,t){return T({},tr,e,t)}function Fn(e,t){return T([],rr,e,t)}var k,In,Ln,Rn,zn,Bn,A,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr,nr,rr,ir;function ar(){return(ar=e((()=>{k=e=>e!==void 0,In=(e,t,n)=>t in e?e[t]:e[t]=n,Ln={ELEMENT:1,ATTRIBUTE:2,TEXT:3,CDATA_SECTION:4,ENTITY_REFERENCE:5,ENTITY:6,PROCESSING_INSTRUCTION:7,COMMENT:8,DOCUMENT:9,DOCUMENT_TYPE:10,DOCUMENT_FRAGMENT:11,NOTATION:12},Rn=class{constructor(e){this._parser=new e}toDocument(e){return this._parser.parseFromString(e,`application/xml`)}getAllTextContent(e,t){return Xt(e,t).join(``)}},zn=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Bn=`http://www.w3.org/1999/xlink`,A=[null,`http://www.opengis.net/wms`],Vn=w(A,{Service:E(vn),Capability:E(_n)}),Hn=w(A,{Request:E(Dn),Exception:E(Sn),Layer:E(Cn)}),Un=w(A,{Name:E(O),Title:E(O),Abstract:E(O),KeywordList:E(Fn),OnlineResource:E(un),ContactInformation:E(yn),Fees:E(O),AccessConstraints:E(O),LayerLimit:E(cn),MaxWidth:E(cn),MaxHeight:E(cn)}),Wn=w(A,{ContactPersonPrimary:E(bn),ContactPosition:E(O),ContactAddress:E(xn),ContactVoiceTelephone:E(O),ContactFacsimileTelephone:E(O),ContactElectronicMailAddress:E(O)}),Gn=w(A,{ContactPerson:E(O),ContactOrganization:E(O)}),Kn=w(A,{AddressType:E(O),Address:E(O),City:E(O),StateOrProvince:E(O),PostCode:E(O),Country:E(O)}),qn=w(A,{Format:nn(O)}),Jn=w(A,{Name:E(O),Title:E(O),Abstract:E(O),KeywordList:E(Fn),CRS:D(O),SRS:D(O),EX_GeographicBoundingBox:E(gn),LatLonBoundingBox:E(mn),BoundingBox:D(pn),Dimension:D(Tn),Attribution:E(dn),AuthorityURL:D(Mn),Identifier:D(O),MetadataURL:D(Nn),DataURL:D(En),FeatureListURL:D(En),Style:D(Pn),MinScaleDenominator:E(on),MaxScaleDenominator:E(on),ScaleHint:E(hn),Layer:D(wn)}),Yn=w(A,{Title:E(O),OnlineResource:E(un),LogoURL:E(jn)}),Xn=w(A,{westBoundLongitude:E(on),eastBoundLongitude:E(on),southBoundLatitude:E(on),northBoundLatitude:E(on)}),Zn=w(A,{GetCapabilities:E(An),GetMap:E(An),GetFeatureInfo:E(An)}),Qn=w(A,{Format:D(O),DCPType:D(On)}),$n=w(A,{HTTP:E(kn)}),er=w(A,{Get:E(En),Post:E(En)}),tr=w(A,{Name:E(O),Title:E(O),Abstract:E(O),LegendURL:D(jn),StyleSheetURL:E(En),StyleURL:E(En)}),nr=w(A,{Format:E(O),OnlineResource:E(un)}),rr=w(A,{Keyword:nn(O)}),ir=class{constructor(e,t){!t&&typeof window<`u`&&(t=window.DOMParser),this.version=void 0,this._parser=new Rn(t),this._data=e}data(e){return this._data=e,this}toJSON(e){return e||=this._data,this.parse(e)}parse(e){return this.readFromDocument(this._parser.toDocument(e))}readFromDocument(e){for(let t=e.firstChild;t;t=t.nextSibling)if(t.nodeType==Ln.ELEMENT)return this.readFromNode(t);return null}readFromNode(e){return this.version=e.getAttribute(`version`),T({version:this.version},Vn,e,[])||null}}})))()}async function or(e){let t=new URL(e),n=t.searchParams;n.set(`SERVICE`,`WMS`),n.set(`REQUEST`,`GetCapabilities`);let r=t.toString(),i=await fetch(r);if(i.ok){let e=await i.text();return new ir(e).toJSON()}throw Error(`Error: ${i.status}`)}function sr(){return(sr=e((()=>{ar()})))()}function cr(e){return/\b(?:wms|ows)\b/i.test(e)?`TileWMS`:/{(?:z|x|y-?)}\/{(?:z|x|y-?)}\/{(?:z|x|y-?)}/i.test(e)?`XYZ`:!1}function lr(e){let t=/^(?:(?:https?|ftp):\/\/|\/\/)?(?:localhost|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}|(?:\w+[\w-]*\.)+\w+)(?::\d+)?(?:\/\S*)?$/.test(e),n=cr(e);return!!(e&&t&&n)}function ur(){return(ur=e((()=>{})))()}function dr(e){return e.replace(/(['"])?([a-zA-Z0-9_]+)(['"])?:/g,`"$2": `).replace(/,\s*}/g,`}`).replace(/,\s*]/g,`]`).replace(/\s*(\{|}|\[|\]|,)\s*/g,`$1`).replaceAll(`": //`,`://`)}function fr(e){try{return JSON.parse(dr(e)),!!e}catch{return!1}}function pr(){return(pr=e((()=>{})))()}function mr(e,t){let n=new URL(e).searchParams;return Object.entries(t).forEach(([e,t])=>{typeof t==`object`&&!Array.isArray(t)&&t!==null?Object.keys(t).forEach(e=>{n.set(e,t[e])}):Array.isArray(t)?(n.delete(e),t.forEach(t=>{n.append(e,t)})):n.set(e,t)}),`${e.split(`?`)[0]}?${n.toString()}`}function hr(e,t,n){return(t=Sr(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function gr(){return gr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},gr.apply(null,arguments)}function _r(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function vr(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?_r(Object(n),!0).forEach(function(t){hr(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):_r(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function yr(e,t){if(e==null)return{};var n,r,i=br(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}function br(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function xr(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Sr(e){var t=xr(e,`string`);return typeof t==`symbol`?t:t+``}function Cr(e){"@babel/helpers - typeof";return Cr=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Cr(e)}function wr(e){if(typeof window<`u`&&window.navigator)return!!navigator.userAgent.match(e)}function j(e,t,n){e.addEventListener(t,n,!di&&_i)}function M(e,t,n){e.removeEventListener(t,n,!di&&_i)}function Tr(e,t){if(t){if(t[0]===`>`&&(t=t.substring(1)),e)try{if(e.matches)return e.matches(t);if(e.msMatchesSelector)return e.msMatchesSelector(t);if(e.webkitMatchesSelector)return e.webkitMatchesSelector(t)}catch{return!1}return!1}}function Er(e){return e.host&&e!==document&&e.host.nodeType&&e.host!==e?e.host:e.parentNode}function N(e,t,n,r){if(e){n||=document;do{if(t!=null&&(t[0]===`>`?e.parentNode===n&&Tr(e,t):Tr(e,t))||r&&e===n)return e;if(e===n)break}while(e=Er(e))}return null}function P(e,t,n){e&&t&&(e.classList?e.classList[n?`add`:`remove`](t):e.className=((` `+e.className+` `).replace(vi,` `).replace(` `+t+` `,` `)+(n?` `+t:``)).replace(vi,` `))}function F(e,t,n){var r=e&&e.style;if(r){if(n===void 0)return document.defaultView&&document.defaultView.getComputedStyle?n=document.defaultView.getComputedStyle(e,``):e.currentStyle&&(n=e.currentStyle),t===void 0?n:n[t];!(t in r)&&t.indexOf(`webkit`)===-1&&(t=`-webkit-`+t),r[t]=n+(typeof n==`string`?``:`px`)}}function Dr(e,t){var n=``;if(typeof e==`string`)n=e;else do{var r=F(e,`transform`);r&&r!==`none`&&(n=r+` `+n)}while(!t&&(e=e.parentNode));var i=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix;return i&&new i(n)}function Or(e,t,n){if(e){var r=e.getElementsByTagName(t),i=0,a=r.length;if(n)for(;i<a;i++)n(r[i],i);return r}return[]}function kr(){return document.scrollingElement||document.documentElement}function I(e,t,n,r,i){if(e.getBoundingClientRect||e===window){var a,o,s,c,l,u,d;if(e!==window&&e.parentNode&&e!==kr()?(a=e.getBoundingClientRect(),o=a.top,s=a.left,c=a.bottom,l=a.right,u=a.height,d=a.width):(o=0,s=0,c=window.innerHeight,l=window.innerWidth,u=window.innerHeight,d=window.innerWidth),(t||n)&&e!==window&&(i||=e.parentNode,!di))do if(i&&i.getBoundingClientRect&&(F(i,`transform`)!==`none`||n&&F(i,`position`)!==`static`)){var f=i.getBoundingClientRect();o-=f.top+parseInt(F(i,`border-top-width`)),s-=f.left+parseInt(F(i,`border-left-width`)),c=o+a.height,l=s+a.width;break}while(i=i.parentNode);if(r&&e!==window){var p=Dr(i||e),m=p&&p.a,h=p&&p.d;p&&(o/=h,s/=m,d/=m,u/=h,c=o+u,l=s+d)}return{top:o,left:s,bottom:c,right:l,width:d,height:u}}}function Ar(e,t,n){for(var r=Fr(e,!0),i=I(e)[t];r;){var a=I(r)[n],o=void 0;if(o=n===`top`||n===`left`?i>=a:i<=a,!o)return r;if(r===kr())break;r=Fr(r,!1)}return!1}function jr(e,t,n,r){for(var i=0,a=0,o=e.children;a<o.length;){if(o[a].style.display!==`none`&&o[a]!==z.ghost&&(r||o[a]!==z.dragged)&&N(o[a],n.draggable,e,!1)){if(i===t)return o[a];i++}a++}return null}function Mr(e,t){for(var n=e.lastElementChild;n&&(n===z.ghost||F(n,`display`)===`none`||t&&!Tr(n,t));)n=n.previousElementSibling;return n||null}function L(e,t){var n=0;if(!e||!e.parentNode)return-1;for(;e=e.previousElementSibling;)e.nodeName.toUpperCase()!==`TEMPLATE`&&e!==z.clone&&(!t||Tr(e,t))&&n++;return n}function Nr(e){var t=0,n=0,r=kr();if(e)do{var i=Dr(e),a=i.a,o=i.d;t+=e.scrollLeft*a,n+=e.scrollTop*o}while(e!==r&&(e=e.parentNode));return[t,n]}function Pr(e,t){for(var n in e)if(e.hasOwnProperty(n)){for(var r in t)if(t.hasOwnProperty(r)&&t[r]===e[n][r])return Number(n)}return-1}function Fr(e,t){if(!e||!e.getBoundingClientRect)return kr();var n=e,r=!1;do if(n.clientWidth<n.scrollWidth||n.clientHeight<n.scrollHeight){var i=F(n);if(n.clientWidth<n.scrollWidth&&(i.overflowX==`auto`||i.overflowX==`scroll`)||n.clientHeight<n.scrollHeight&&(i.overflowY==`auto`||i.overflowY==`scroll`)){if(!n.getBoundingClientRect||n===document.body)return kr();if(r||t)return n;r=!0}}while(n=n.parentNode);return kr()}function Ir(e,t){if(e&&t)for(var n in t)t.hasOwnProperty(n)&&(e[n]=t[n]);return e}function Lr(e,t){return Math.round(e.top)===Math.round(t.top)&&Math.round(e.left)===Math.round(t.left)&&Math.round(e.height)===Math.round(t.height)&&Math.round(e.width)===Math.round(t.width)}function Rr(e,t){return function(){if(!yi){var n=arguments,r=this;n.length===1?e.call(r,n[0]):e.apply(r,n),yi=setTimeout(function(){yi=void 0},t)}}}function zr(){clearTimeout(yi),yi=void 0}function Br(e,t,n){e.scrollLeft+=t,e.scrollTop+=n}function Vr(e){var t=window.Polymer,n=window.jQuery||window.Zepto;return t&&t.dom?t.dom(e).cloneNode(!0):n?n(e).clone(!0)[0]:e.cloneNode(!0)}function Hr(e,t,n){var r={};return Array.from(e.children).forEach(function(i){if(N(i,t.draggable,e,!1)&&!i.animated&&i!==n){var a=I(i);r.left=Math.min(r.left??1/0,a.left),r.top=Math.min(r.top??1/0,a.top),r.right=Math.max(r.right??-1/0,a.right),r.bottom=Math.max(r.bottom??-1/0,a.bottom)}}),r.width=r.right-r.left,r.height=r.bottom-r.top,r.x=r.left,r.y=r.top,r}function Ur(){var e=[],t;return{captureAnimationState:function(){e=[],this.options.animation&&[].slice.call(this.el.children).forEach(function(t){if(F(t,`display`)!==`none`&&t!==z.ghost){e.push({target:t,rect:I(t)});var n=vr({},e[e.length-1].rect);if(t.thisAnimationDuration){var r=Dr(t,!0);r&&(n.top-=r.f,n.left-=r.e)}t.fromRect=n}})},addAnimationState:function(t){e.push(t)},removeAnimationState:function(t){e.splice(Pr(e,{target:t}),1)},animateAll:function(n){var r=this;if(!this.options.animation)clearTimeout(t),typeof n==`function`&&n();else{var i=!1,a=0;e.forEach(function(e){var t=0,n=e.target,o=n.fromRect,s=I(n),c=n.prevFromRect,l=n.prevToRect,u=e.rect,d=Dr(n,!0);d&&(s.top-=d.f,s.left-=d.e),n.toRect=s,n.thisAnimationDuration&&Lr(c,s)&&!Lr(o,s)&&(u.top-s.top)/(u.left-s.left)===(o.top-s.top)/(o.left-s.left)&&(t=Gr(u,c,l,r.options)),Lr(s,o)||(n.prevFromRect=o,n.prevToRect=s,t||=r.options.animation,r.animate(n,u,s,t)),t&&(i=!0,a=Math.max(a,t),clearTimeout(n.animationResetTimer),n.animationResetTimer=setTimeout(function(){n.animationTime=0,n.prevFromRect=null,n.fromRect=null,n.prevToRect=null,n.thisAnimationDuration=null},t),n.thisAnimationDuration=t)}),clearTimeout(t),i?t=setTimeout(function(){typeof n==`function`&&n()},a):typeof n==`function`&&n(),e=[]}},animate:function(e,t,n,r){if(r){F(e,`transition`,``),F(e,`transform`,``);var i=Dr(this.el),a=i&&i.a,o=i&&i.d,s=(t.left-n.left)/(a||1),c=(t.top-n.top)/(o||1);e.animatingX=!!s,e.animatingY=!!c,F(e,`transform`,`translate3d(`+s+`px,`+c+`px,0)`),this.forRepaintDummy=Wr(e),F(e,`transition`,`transform `+r+`ms`+(this.options.easing?` `+this.options.easing:``)),F(e,`transform`,`translate3d(0,0,0)`),typeof e.animated==`number`&&clearTimeout(e.animated),e.animated=setTimeout(function(){F(e,`transition`,``),F(e,`transform`,``),e.animated=!1,e.animatingX=!1,e.animatingY=!1},r)}}}}function Wr(e){return e.offsetWidth}function Gr(e,t,n,r){return Math.sqrt((t.top-e.top)**2+(t.left-e.left)**2)/Math.sqrt((t.top-n.top)**2+(t.left-n.left)**2)*r.animation}function Kr(e){var t=e.sortable,n=e.rootEl,r=e.name,i=e.targetEl,a=e.cloneEl,o=e.toEl,s=e.fromEl,c=e.oldIndex,l=e.newIndex,u=e.oldDraggableIndex,d=e.newDraggableIndex,f=e.originalEvent,p=e.putSortable,m=e.extraEventProperties;if(t||=n&&n[B],t){var h,g=t.options,_=`on`+r.charAt(0).toUpperCase()+r.substr(1);window.CustomEvent&&!di&&!fi?h=new CustomEvent(r,{bubbles:!0,cancelable:!0}):(h=document.createEvent(`Event`),h.initEvent(r,!0,!0)),h.to=o||n,h.from=s||n,h.item=i||n,h.clone=a,h.oldIndex=c,h.newIndex=l,h.oldDraggableIndex=u,h.newDraggableIndex=d,h.originalEvent=f,h.pullMode=p?p.lastPutMode:void 0;var v=vr(vr({},m),Si.getEventProperties(r,t));for(var y in v)h[y]=v[y];n&&n.dispatchEvent(h),g[_]&&g[_].call(t,h)}}function R(e){Kr(vr({putSortable:J,cloneEl:K,targetEl:H,rootEl:G,oldIndex:Di,oldDraggableIndex:Oi,newIndex:q,newDraggableIndex:ki},e))}function z(e,t){if(!(e&&e.nodeType&&e.nodeType===1))throw`Sortable: \`el\` must be an HTMLElement, not ${{}.toString.call(e)}`;this.el=e,this.options=t=gr({},t),e[B]=this;var n={group:null,sort:!0,disabled:!1,store:null,handle:null,draggable:/^[uo]l$/i.test(e.nodeName)?`>li`:`>*`,swapThreshold:1,invertSwap:!1,invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){return $i(e,this.options)},ghostClass:`sortable-ghost`,chosenClass:`sortable-chosen`,dragClass:`sortable-drag`,ignore:`a, img`,filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(e,t){e.setData(`Text`,t.textContent)},dropBubble:!1,dragoverBubble:!1,dataIdAttr:`data-id`,delay:0,delayOnTouchOnly:!1,touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,forceFallback:!1,fallbackClass:`sortable-fallback`,fallbackOnBody:!1,fallbackTolerance:0,fallbackOffset:{x:0,y:0},supportPointer:z.supportPointer!==!1&&`PointerEvent`in window&&(!mi||hi),emptyInsertThreshold:5};for(var r in Si.initializePlugins(this,e,n),n)!(r in t)&&(t[r]=n[r]);for(var i in na(t),this)i.charAt(0)===`_`&&typeof this[i]==`function`&&(this[i]=this[i].bind(this));this.nativeDraggable=!t.forceFallback&&Zi,this.nativeDraggable&&(this.options.touchStartThreshold=1),t.supportPointer?j(e,`pointerdown`,this._onTapStart):(j(e,`mousedown`,this._onTapStart),j(e,`touchstart`,this._onTapStart)),this.nativeDraggable&&(j(e,`dragover`,this),j(e,`dragenter`,this)),Ni.push(this.el),t.store&&t.store.get&&this.sort(t.store.get(this)||[]),gr(this,Ur())}function qr(e){e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),e.cancelable&&e.preventDefault()}function Jr(e,t,n,r,i,a,o,s){var c,l=e[B],u=l.options.onMove,d;return window.CustomEvent&&!di&&!fi?c=new CustomEvent(`move`,{bubbles:!0,cancelable:!0}):(c=document.createEvent(`Event`),c.initEvent(`move`,!0,!0)),c.to=t,c.from=e,c.dragged=n,c.draggedRect=r,c.related=i||t,c.relatedRect=a||I(t),c.willInsertAfter=s,c.originalEvent=o,e.dispatchEvent(c),u&&(d=u.call(l,c,o)),d}function Yr(e){e.draggable=!1}function Xr(){Ki=!1}function Zr(e,t,n){var r=I(jr(n.el,0,n.options,!0)),i=Hr(n.el,n.options,W),a=10;return t?e.clientX<i.left-a||e.clientY<r.top&&e.clientX<r.right:e.clientY<i.top-a||e.clientY<r.bottom&&e.clientX<r.left}function Qr(e,t,n){var r=I(Mr(n.el,n.options.draggable)),i=Hr(n.el,n.options,W),a=10;return t?e.clientX>i.right+a||e.clientY>r.bottom&&e.clientX>r.left:e.clientY>i.bottom+a||e.clientX>r.right&&e.clientY>r.top}function $r(e,t,n,r,i,a,o,s){var c=r?e.clientY:e.clientX,l=r?n.height:n.width,u=r?n.top:n.left,d=r?n.bottom:n.right,f=!1;if(!o){if(s&&Wi<l*i){if(!Hi&&(Vi===1?c>u+l*a/2:c<d-l*a/2)&&(Hi=!0),Hi)f=!0;else if(Vi===1?c<u+Wi:c>d-Wi)return-Vi}else if(c>u+l*(1-i)/2&&c<d-l*(1-i)/2)return ei(t)}return f||=o,f&&(c<u+l*a/2||c>d-l*a/2)?c>u+l/2?1:-1:0}function ei(e){return L(H)<L(e)?1:-1}function ti(e){for(var t=e.tagName+e.className+e.src+e.href+e.textContent,n=t.length,r=0;n--;)r+=t.charCodeAt(n);return r.toString(36)}function ni(e){qi.length=0;for(var t=e.getElementsByTagName(`input`),n=t.length;n--;){var r=t[n];r.checked&&qi.push(r)}}function ri(e){return setTimeout(e,0)}function ii(e){return clearTimeout(e)}function ai(){function e(){for(var e in this.defaults={scroll:!0,forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0},this)e.charAt(0)===`_`&&typeof this[e]==`function`&&(this[e]=this[e].bind(this))}return e.prototype={dragStarted:function(e){var t=e.originalEvent;this.sortable.nativeDraggable?j(document,`dragover`,this._handleAutoScroll):this.options.supportPointer?j(document,`pointermove`,this._handleFallbackAutoScroll):t.touches?j(document,`touchmove`,this._handleFallbackAutoScroll):j(document,`mousemove`,this._handleFallbackAutoScroll)},dragOverCompleted:function(e){var t=e.originalEvent;!this.options.dragOverBubble&&!t.rootEl&&this._handleAutoScroll(t)},drop:function(){this.sortable.nativeDraggable?M(document,`dragover`,this._handleAutoScroll):(M(document,`pointermove`,this._handleFallbackAutoScroll),M(document,`touchmove`,this._handleFallbackAutoScroll),M(document,`mousemove`,this._handleFallbackAutoScroll)),si(),oi(),zr()},nulling:function(){fa=ca=sa=la=pa=ua=da=null,Z.length=0},_handleFallbackAutoScroll:function(e){this._handleAutoScroll(e,!0)},_handleAutoScroll:function(e,t){var n=this,r=(e.touches?e.touches[0]:e).clientX,i=(e.touches?e.touches[0]:e).clientY,a=document.elementFromPoint(r,i);if(fa=e,t||this.options.forceAutoScrollFallback||fi||di||mi){ma(e,this.options,a,t);var o=Fr(a,!0);la&&(!pa||r!==ua||i!==da)&&(pa&&si(),pa=setInterval(function(){var a=Fr(document.elementFromPoint(r,i),!0);a!==o&&(o=a,oi()),ma(e,n.options,a,t)},10),ua=r,da=i)}else{if(!this.options.bubbleScroll||Fr(a,!0)===kr()){oi();return}ma(e,this.options,Fr(a,!1),!1)}}},gr(e,{pluginName:`scroll`,initializeByDefault:!0})}function oi(){Z.forEach(function(e){clearInterval(e.pid)}),Z=[]}function si(){clearInterval(pa)}function ci(){}function li(){}var ui,di,fi,pi,mi,hi,gi,_i,vi,yi,B,bi,xi,Si,Ci,V,H,U,W,G,wi,Ti,K,Ei,Di,q,Oi,ki,Ai,J,ji,Mi,Ni,Pi,Y,Fi,Ii,Li,Ri,zi,Bi,Vi,Hi,Ui,Wi,X,Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,ea,ta,na,ra,ia,aa,oa,Z,sa,ca,la,ua,da,fa,pa,ma,ha;function ga(){return(ga=e((()=>{ui=`1.15.7`,di=wr(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),fi=wr(/Edge/i),pi=wr(/firefox/i),mi=wr(/safari/i)&&!wr(/chrome/i)&&!wr(/android/i),hi=wr(/iP(ad|od|hone)/i),gi=wr(/chrome/i)&&wr(/android/i),_i={capture:!1,passive:!1},vi=/\s+/g,B=`Sortable`+new Date().getTime(),bi=[],xi={initializeByDefault:!0},Si={mount:function(e){for(var t in xi)xi.hasOwnProperty(t)&&!(t in e)&&(e[t]=xi[t]);bi.forEach(function(t){if(t.pluginName===e.pluginName)throw`Sortable: Cannot mount plugin ${e.pluginName} more than once`}),bi.push(e)},pluginEvent:function(e,t,n){var r=this;this.eventCanceled=!1,n.cancel=function(){r.eventCanceled=!0};var i=e+`Global`;bi.forEach(function(r){t[r.pluginName]&&(t[r.pluginName][i]&&t[r.pluginName][i](vr({sortable:t},n)),t.options[r.pluginName]&&t[r.pluginName][e]&&t[r.pluginName][e](vr({sortable:t},n)))})},initializePlugins:function(e,t,n,r){for(var i in bi.forEach(function(r){var i=r.pluginName;if(e.options[i]||r.initializeByDefault){var a=new r(e,t,e.options);a.sortable=e,a.options=e.options,e[i]=a,gr(n,a.defaults)}}),e.options)if(e.options.hasOwnProperty(i)){var a=this.modifyOption(e,i,e.options[i]);a!==void 0&&(e.options[i]=a)}},getEventProperties:function(e,t){var n={};return bi.forEach(function(r){typeof r.eventProperties==`function`&&gr(n,r.eventProperties.call(t[r.pluginName],e))}),n},modifyOption:function(e,t,n){var r;return bi.forEach(function(i){e[i.pluginName]&&i.optionListeners&&typeof i.optionListeners[t]==`function`&&(r=i.optionListeners[t].call(e[i.pluginName],n))}),r}},Ci=[`evt`],V=function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=n.evt,i=yr(n,Ci);Si.pluginEvent.bind(z)(e,t,vr({dragEl:H,parentEl:U,ghostEl:W,rootEl:G,nextEl:wi,lastDownEl:Ti,cloneEl:K,cloneHidden:Ei,dragStarted:zi,putSortable:J,activeSortable:z.active,originalEvent:r,oldIndex:Di,oldDraggableIndex:Oi,newIndex:q,newDraggableIndex:ki,hideGhostForTarget:ra,unhideGhostForTarget:ia,cloneNowHidden:function(){Ei=!0},cloneNowShown:function(){Ei=!1},dispatchSortableEvent:function(e){R({sortable:t,name:e,originalEvent:r})}},i))},ji=!1,Mi=!1,Ni=[],Hi=!1,Ui=!1,Gi=[],Ki=!1,qi=[],Ji=typeof document<`u`,Yi=hi,Xi=fi||di?`cssFloat`:`float`,Zi=Ji&&!gi&&!hi&&`draggable`in document.createElement(`div`),Qi=function(){if(Ji){if(di)return!1;var e=document.createElement(`x`);return e.style.cssText=`pointer-events:auto`,e.style.pointerEvents===`auto`}}(),$i=function(e,t){var n=F(e),r=parseInt(n.width)-parseInt(n.paddingLeft)-parseInt(n.paddingRight)-parseInt(n.borderLeftWidth)-parseInt(n.borderRightWidth),i=jr(e,0,t),a=jr(e,1,t),o=i&&F(i),s=a&&F(a),c=o&&parseInt(o.marginLeft)+parseInt(o.marginRight)+I(i).width,l=s&&parseInt(s.marginLeft)+parseInt(s.marginRight)+I(a).width;if(n.display===`flex`)return n.flexDirection===`column`||n.flexDirection===`column-reverse`?`vertical`:`horizontal`;if(n.display===`grid`)return n.gridTemplateColumns.split(` `).length<=1?`vertical`:`horizontal`;if(i&&o.float&&o.float!==`none`){var u=o.float===`left`?`left`:`right`;return a&&(s.clear===`both`||s.clear===u)?`vertical`:`horizontal`}return i&&(o.display===`block`||o.display===`flex`||o.display===`table`||o.display===`grid`||c>=r&&n[Xi]===`none`||a&&n[Xi]===`none`&&c+l>r)?`vertical`:`horizontal`},ea=function(e,t,n){var r=n?e.left:e.top,i=n?e.right:e.bottom,a=n?e.width:e.height,o=n?t.left:t.top,s=n?t.right:t.bottom,c=n?t.width:t.height;return r===o||i===s||r+a/2===o+c/2},ta=function(e,t){var n;return Ni.some(function(r){var i=r[B].options.emptyInsertThreshold;if(i&&!Mr(r)){var a=I(r),o=e>=a.left-i&&e<=a.right+i,s=t>=a.top-i&&t<=a.bottom+i;if(o&&s)return n=r}}),n},na=function(e){function t(e,n){return function(r,i,a,o){var s=r.options.group.name&&i.options.group.name&&r.options.group.name===i.options.group.name;if(e==null&&(n||s))return!0;if(e==null||e===!1)return!1;if(n&&e===`clone`)return e;if(typeof e==`function`)return t(e(r,i,a,o),n)(r,i,a,o);var c=(n?r:i).options.group.name;return e===!0||typeof e==`string`&&e===c||e.join&&e.indexOf(c)>-1}}var n={},r=e.group;r&&Cr(r)==`object`||(r={name:r}),n.name=r.name,n.checkPull=t(r.pull,!0),n.checkPut=t(r.put),n.revertClone=r.revertClone,e.group=n},ra=function(){!Qi&&W&&F(W,`display`,`none`)},ia=function(){!Qi&&W&&F(W,`display`,``)},Ji&&!gi&&document.addEventListener(`click`,function(e){if(Mi)return e.preventDefault(),e.stopPropagation&&e.stopPropagation(),e.stopImmediatePropagation&&e.stopImmediatePropagation(),Mi=!1,!1},!0),aa=function(e){if(H){e=e.touches?e.touches[0]:e;var t=ta(e.clientX,e.clientY);if(t){var n={};for(var r in e)e.hasOwnProperty(r)&&(n[r]=e[r]);n.target=n.rootEl=t,n.preventDefault=void 0,n.stopPropagation=void 0,t[B]._onDragOver(n)}}},oa=function(e){H&&H.parentNode[B]._isOutsideThisEl(e.target)},z.prototype={constructor:z,_isOutsideThisEl:function(e){!this.el.contains(e)&&e!==this.el&&(Bi=null)},_getDirection:function(e,t){return typeof this.options.direction==`function`?this.options.direction.call(this,e,t,H):this.options.direction},_onTapStart:function(e){if(e.cancelable){var t=this,n=this.el,r=this.options,i=r.preventOnFilter,a=e.type,o=e.touches&&e.touches[0]||e.pointerType&&e.pointerType===`touch`&&e,s=(o||e).target,c=e.target.shadowRoot&&(e.path&&e.path[0]||e.composedPath&&e.composedPath()[0])||s,l=r.filter;if(ni(n),!H&&!(/mousedown|pointerdown/.test(a)&&e.button!==0||r.disabled)&&!c.isContentEditable&&!(!this.nativeDraggable&&mi&&s&&s.tagName.toUpperCase()===`SELECT`)&&(s=N(s,r.draggable,n,!1),!(s&&s.animated)&&Ti!==s)){if(Di=L(s),Oi=L(s,r.draggable),typeof l==`function`){if(l.call(this,e,s,this)){R({sortable:t,rootEl:c,name:`filter`,targetEl:s,toEl:n,fromEl:n}),V(`filter`,t,{evt:e}),i&&e.preventDefault();return}}else if(l&&=l.split(`,`).some(function(r){if(r=N(c,r.trim(),n,!1))return R({sortable:t,rootEl:r,name:`filter`,targetEl:s,fromEl:n,toEl:n}),V(`filter`,t,{evt:e}),!0})){i&&e.preventDefault();return}(!r.handle||N(c,r.handle,n,!1))&&this._prepareDragStart(e,o,s)}}},_prepareDragStart:function(e,t,n){var r=this,i=r.el,a=r.options,o=i.ownerDocument,s;if(n&&!H&&n.parentNode===i){var c=I(n);if(G=i,H=n,U=H.parentNode,wi=H.nextSibling,Ti=n,Ai=a.group,z.dragged=H,Pi={target:H,clientX:(t||e).clientX,clientY:(t||e).clientY},Li=Pi.clientX-c.left,Ri=Pi.clientY-c.top,this._lastX=(t||e).clientX,this._lastY=(t||e).clientY,H.style[`will-change`]=`all`,s=function(){V(`delayEnded`,r,{evt:e}),z.eventCanceled?r._onDrop():(r._disableDelayedDragEvents(),!pi&&r.nativeDraggable&&(H.draggable=!0),r._triggerDragStart(e,t),R({sortable:r,name:`choose`,originalEvent:e}),P(H,a.chosenClass,!0))},a.ignore.split(`,`).forEach(function(e){Or(H,e.trim(),Yr)}),j(o,`dragover`,aa),j(o,`mousemove`,aa),j(o,`touchmove`,aa),a.supportPointer?(j(o,`pointerup`,r._onDrop),!this.nativeDraggable&&j(o,`pointercancel`,r._onDrop)):(j(o,`mouseup`,r._onDrop),j(o,`touchend`,r._onDrop),j(o,`touchcancel`,r._onDrop)),pi&&this.nativeDraggable&&(this.options.touchStartThreshold=4,H.draggable=!0),V(`delayStart`,this,{evt:e}),a.delay&&(!a.delayOnTouchOnly||t)&&(!this.nativeDraggable||!(fi||di))){if(z.eventCanceled){this._onDrop();return}a.supportPointer?(j(o,`pointerup`,r._disableDelayedDrag),j(o,`pointercancel`,r._disableDelayedDrag)):(j(o,`mouseup`,r._disableDelayedDrag),j(o,`touchend`,r._disableDelayedDrag),j(o,`touchcancel`,r._disableDelayedDrag)),j(o,`mousemove`,r._delayedDragTouchMoveHandler),j(o,`touchmove`,r._delayedDragTouchMoveHandler),a.supportPointer&&j(o,`pointermove`,r._delayedDragTouchMoveHandler),r._dragStartTimer=setTimeout(s,a.delay)}else s()}},_delayedDragTouchMoveHandler:function(e){var t=e.touches?e.touches[0]:e;Math.max(Math.abs(t.clientX-this._lastX),Math.abs(t.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()},_disableDelayedDrag:function(){H&&Yr(H),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},_disableDelayedDragEvents:function(){var e=this.el.ownerDocument;M(e,`mouseup`,this._disableDelayedDrag),M(e,`touchend`,this._disableDelayedDrag),M(e,`touchcancel`,this._disableDelayedDrag),M(e,`pointerup`,this._disableDelayedDrag),M(e,`pointercancel`,this._disableDelayedDrag),M(e,`mousemove`,this._delayedDragTouchMoveHandler),M(e,`touchmove`,this._delayedDragTouchMoveHandler),M(e,`pointermove`,this._delayedDragTouchMoveHandler)},_triggerDragStart:function(e,t){t||=e.pointerType==`touch`&&e,!this.nativeDraggable||t?this.options.supportPointer?j(document,`pointermove`,this._onTouchMove):t?j(document,`touchmove`,this._onTouchMove):j(document,`mousemove`,this._onTouchMove):(j(H,`dragend`,this),j(G,`dragstart`,this._onDragStart));try{document.selection?ri(function(){document.selection.empty()}):window.getSelection().removeAllRanges()}catch{}},_dragStarted:function(e,t){if(ji=!1,G&&H){V(`dragStarted`,this,{evt:t}),this.nativeDraggable&&j(document,`dragover`,oa);var n=this.options;!e&&P(H,n.dragClass,!1),P(H,n.ghostClass,!0),z.active=this,e&&this._appendGhost(),R({sortable:this,name:`start`,originalEvent:t})}else this._nulling()},_emulateDragOver:function(){if(Y){this._lastX=Y.clientX,this._lastY=Y.clientY,ra();for(var e=document.elementFromPoint(Y.clientX,Y.clientY),t=e;e&&e.shadowRoot&&(e=e.shadowRoot.elementFromPoint(Y.clientX,Y.clientY),e!==t);)t=e;if(H.parentNode[B]._isOutsideThisEl(e),t)do{if(t[B]){var n=void 0;if(n=t[B]._onDragOver({clientX:Y.clientX,clientY:Y.clientY,target:e,rootEl:t}),n&&!this.options.dragoverBubble)break}e=t}while(t=Er(t));ia()}},_onTouchMove:function(e){if(Pi){var t=this.options,n=t.fallbackTolerance,r=t.fallbackOffset,i=e.touches?e.touches[0]:e,a=W&&Dr(W,!0),o=W&&a&&a.a,s=W&&a&&a.d,c=Yi&&X&&Nr(X),l=(i.clientX-Pi.clientX+r.x)/(o||1)+(c?c[0]-Gi[0]:0)/(o||1),u=(i.clientY-Pi.clientY+r.y)/(s||1)+(c?c[1]-Gi[1]:0)/(s||1);if(!z.active&&!ji){if(n&&Math.max(Math.abs(i.clientX-this._lastX),Math.abs(i.clientY-this._lastY))<n)return;this._onDragStart(e,!0)}if(W){a?(a.e+=l-(Fi||0),a.f+=u-(Ii||0)):a={a:1,b:0,c:0,d:1,e:l,f:u};var d=`matrix(${a.a},${a.b},${a.c},${a.d},${a.e},${a.f})`;F(W,`webkitTransform`,d),F(W,`mozTransform`,d),F(W,`msTransform`,d),F(W,`transform`,d),Fi=l,Ii=u,Y=i}e.cancelable&&e.preventDefault()}},_appendGhost:function(){if(!W){var e=this.options.fallbackOnBody?document.body:G,t=I(H,!0,Yi,!0,e),n=this.options;if(Yi){for(X=e;F(X,`position`)===`static`&&F(X,`transform`)===`none`&&X!==document;)X=X.parentNode;X!==document.body&&X!==document.documentElement?(X===document&&(X=kr()),t.top+=X.scrollTop,t.left+=X.scrollLeft):X=kr(),Gi=Nr(X)}W=H.cloneNode(!0),P(W,n.ghostClass,!1),P(W,n.fallbackClass,!0),P(W,n.dragClass,!0),F(W,`transition`,``),F(W,`transform`,``),F(W,`box-sizing`,`border-box`),F(W,`margin`,0),F(W,`top`,t.top),F(W,`left`,t.left),F(W,`width`,t.width),F(W,`height`,t.height),F(W,`opacity`,`0.8`),F(W,`position`,Yi?`absolute`:`fixed`),F(W,`zIndex`,`100000`),F(W,`pointerEvents`,`none`),z.ghost=W,e.appendChild(W),F(W,`transform-origin`,Li/parseInt(W.style.width)*100+`% `+Ri/parseInt(W.style.height)*100+`%`)}},_onDragStart:function(e,t){var n=this,r=e.dataTransfer,i=n.options;V(`dragStart`,this,{evt:e}),z.eventCanceled?this._onDrop():(V(`setupClone`,this),z.eventCanceled||(K=Vr(H),K.removeAttribute(`id`),K.draggable=!1,K.style[`will-change`]=``,this._hideClone(),P(K,this.options.chosenClass,!1),z.clone=K),n.cloneId=ri(function(){V(`clone`,n),z.eventCanceled||(n.options.removeCloneOnHide||G.insertBefore(K,H),n._hideClone(),R({sortable:n,name:`clone`}))}),!t&&P(H,i.dragClass,!0),t?(Mi=!0,n._loopId=setInterval(n._emulateDragOver,50)):(M(document,`mouseup`,n._onDrop),M(document,`touchend`,n._onDrop),M(document,`touchcancel`,n._onDrop),r&&(r.effectAllowed=`move`,i.setData&&i.setData.call(n,r,H)),j(document,`drop`,n),F(H,`transform`,`translateZ(0)`)),ji=!0,n._dragStartId=ri(n._dragStarted.bind(n,t,e)),j(document,`selectstart`,n),zi=!0,window.getSelection().removeAllRanges(),mi&&F(document.body,`user-select`,`none`))},_onDragOver:function(e){var t=this.el,n=e.target,r,i,a,o=this.options,s=o.group,c=z.active,l=Ai===s,u=o.sort,d=J||c,f,p=this,m=!1;if(Ki)return;function h(o,s){V(o,p,vr({evt:e,isOwner:l,axis:f?`vertical`:`horizontal`,revert:a,dragRect:r,targetRect:i,canSort:u,fromSortable:d,target:n,completed:_,onMove:function(n,i){return Jr(G,t,H,r,n,I(n),e,i)},changed:v},s))}function g(){h(`dragOverAnimationCapture`),p.captureAnimationState(),p!==d&&d.captureAnimationState()}function _(r){return h(`dragOverCompleted`,{insertion:r}),r&&(l?c._hideClone():c._showClone(p),p!==d&&(P(H,J?J.options.ghostClass:c.options.ghostClass,!1),P(H,o.ghostClass,!0)),J!==p&&p!==z.active?J=p:p===z.active&&J&&(J=null),d===p&&(p._ignoreWhileAnimating=n),p.animateAll(function(){h(`dragOverAnimationComplete`),p._ignoreWhileAnimating=null}),p!==d&&(d.animateAll(),d._ignoreWhileAnimating=null)),(n===H&&!H.animated||n===t&&!n.animated)&&(Bi=null),!o.dragoverBubble&&!e.rootEl&&n!==document&&(H.parentNode[B]._isOutsideThisEl(e.target),!r&&aa(e)),!o.dragoverBubble&&e.stopPropagation&&e.stopPropagation(),m=!0}function v(){q=L(H),ki=L(H,o.draggable),R({sortable:p,name:`change`,toEl:t,newIndex:q,newDraggableIndex:ki,originalEvent:e})}if(e.preventDefault!==void 0&&e.cancelable&&e.preventDefault(),n=N(n,o.draggable,t,!0),h(`dragOver`),z.eventCanceled)return m;if(H.contains(e.target)||n.animated&&n.animatingX&&n.animatingY||p._ignoreWhileAnimating===n)return _(!1);if(Mi=!1,c&&!o.disabled&&(l?u||(a=U!==G):J===this||(this.lastPutMode=Ai.checkPull(this,c,H,e))&&s.checkPut(this,c,H,e))){if(f=this._getDirection(e,n)===`vertical`,r=I(H),h(`dragOverValid`),z.eventCanceled)return m;if(a)return U=G,g(),this._hideClone(),h(`revert`),z.eventCanceled||(wi?G.insertBefore(H,wi):G.appendChild(H)),_(!0);var y=Mr(t,o.draggable);if(!y||Qr(e,f,this)&&!y.animated){if(y===H)return _(!1);if(y&&t===e.target&&(n=y),n&&(i=I(n)),Jr(G,t,H,r,n,i,e,!!n)!==!1)return g(),y&&y.nextSibling?t.insertBefore(H,y.nextSibling):t.appendChild(H),U=t,v(),_(!0)}else if(y&&Zr(e,f,this)){var b=jr(t,0,o,!0);if(b===H)return _(!1);if(n=b,i=I(n),Jr(G,t,H,r,n,i,e,!1)!==!1)return g(),t.insertBefore(H,b),U=t,v(),_(!0)}else if(n.parentNode===t){i=I(n);var x=0,S,ee=H.parentNode!==t,te=!ea(H.animated&&H.toRect||r,n.animated&&n.toRect||i,f),C=f?`top`:`left`,ne=Ar(n,`top`,`top`)||Ar(H,`top`,`top`),re=ne?ne.scrollTop:void 0;Bi!==n&&(S=i[C],Hi=!1,Ui=!te&&o.invertSwap||ee),x=$r(e,n,i,f,te?1:o.swapThreshold,o.invertedSwapThreshold==null?o.swapThreshold:o.invertedSwapThreshold,Ui,Bi===n);var ie;if(x!==0){var ae=L(H);do ae-=x,ie=U.children[ae];while(ie&&(F(ie,`display`)===`none`||ie===W))}if(x===0||ie===n)return _(!1);Bi=n,Vi=x;var oe=n.nextElementSibling,se=!1;se=x===1;var ce=Jr(G,t,H,r,n,i,e,se);if(ce!==!1)return(ce===1||ce===-1)&&(se=ce===1),Ki=!0,setTimeout(Xr,30),g(),se&&!oe?t.appendChild(H):n.parentNode.insertBefore(H,se?oe:n),ne&&Br(ne,0,re-ne.scrollTop),U=H.parentNode,S!==void 0&&!Ui&&(Wi=Math.abs(S-I(n)[C])),v(),_(!0)}if(t.contains(H))return _(!1)}return!1},_ignoreWhileAnimating:null,_offMoveEvents:function(){M(document,`mousemove`,this._onTouchMove),M(document,`touchmove`,this._onTouchMove),M(document,`pointermove`,this._onTouchMove),M(document,`dragover`,aa),M(document,`mousemove`,aa),M(document,`touchmove`,aa)},_offUpEvents:function(){var e=this.el.ownerDocument;M(e,`mouseup`,this._onDrop),M(e,`touchend`,this._onDrop),M(e,`pointerup`,this._onDrop),M(e,`pointercancel`,this._onDrop),M(e,`touchcancel`,this._onDrop),M(document,`selectstart`,this)},_onDrop:function(e){var t=this.el,n=this.options;q=L(H),ki=L(H,n.draggable),V(`drop`,this,{evt:e}),U=H&&H.parentNode,q=L(H),ki=L(H,n.draggable),z.eventCanceled||(ji=!1,Ui=!1,Hi=!1,clearInterval(this._loopId),clearTimeout(this._dragStartTimer),ii(this.cloneId),ii(this._dragStartId),this.nativeDraggable&&(M(document,`drop`,this),M(t,`dragstart`,this._onDragStart)),this._offMoveEvents(),this._offUpEvents(),mi&&F(document.body,`user-select`,``),F(H,`transform`,``),e&&(zi&&(e.cancelable&&e.preventDefault(),!n.dropBubble&&e.stopPropagation()),W&&W.parentNode&&W.parentNode.removeChild(W),(G===U||J&&J.lastPutMode!==`clone`)&&K&&K.parentNode&&K.parentNode.removeChild(K),H&&(this.nativeDraggable&&M(H,`dragend`,this),Yr(H),H.style[`will-change`]=``,zi&&!ji&&P(H,J?J.options.ghostClass:this.options.ghostClass,!1),P(H,this.options.chosenClass,!1),R({sortable:this,name:`unchoose`,toEl:U,newIndex:null,newDraggableIndex:null,originalEvent:e}),G===U?q!==Di&&q>=0&&(R({sortable:this,name:`update`,toEl:U,originalEvent:e}),R({sortable:this,name:`sort`,toEl:U,originalEvent:e})):(q>=0&&(R({rootEl:U,name:`add`,toEl:U,fromEl:G,originalEvent:e}),R({sortable:this,name:`remove`,toEl:U,originalEvent:e}),R({rootEl:U,name:`sort`,toEl:U,fromEl:G,originalEvent:e}),R({sortable:this,name:`sort`,toEl:U,originalEvent:e})),J&&J.save()),z.active&&((q==null||q===-1)&&(q=Di,ki=Oi),R({sortable:this,name:`end`,toEl:U,originalEvent:e}),this.save())))),this._nulling()},_nulling:function(){V(`nulling`,this),G=H=U=W=wi=K=Ti=Ei=Pi=Y=zi=q=ki=Di=Oi=Bi=Vi=J=Ai=z.dragged=z.ghost=z.clone=z.active=null;var e=this.el;qi.forEach(function(t){e.contains(t)&&(t.checked=!0)}),qi.length=Fi=Ii=0},handleEvent:function(e){switch(e.type){case`drop`:case`dragend`:this._onDrop(e);break;case`dragenter`:case`dragover`:H&&(this._onDragOver(e),qr(e));break;case`selectstart`:e.preventDefault()}},toArray:function(){for(var e=[],t,n=this.el.children,r=0,i=n.length,a=this.options;r<i;r++)t=n[r],N(t,a.draggable,this.el,!1)&&e.push(t.getAttribute(a.dataIdAttr)||ti(t));return e},sort:function(e,t){var n={},r=this.el;this.toArray().forEach(function(e,t){var i=r.children[t];N(i,this.options.draggable,r,!1)&&(n[e]=i)},this),t&&this.captureAnimationState(),e.forEach(function(e){n[e]&&(r.removeChild(n[e]),r.appendChild(n[e]))}),t&&this.animateAll()},save:function(){var e=this.options.store;e&&e.set&&e.set(this)},closest:function(e,t){return N(e,t||this.options.draggable,this.el,!1)},option:function(e,t){var n=this.options;if(t===void 0)return n[e];var r=Si.modifyOption(this,e,t);n[e]=r===void 0?t:r,e===`group`&&na(n)},destroy:function(){V(`destroy`,this);var e=this.el;e[B]=null,M(e,`mousedown`,this._onTapStart),M(e,`touchstart`,this._onTapStart),M(e,`pointerdown`,this._onTapStart),this.nativeDraggable&&(M(e,`dragover`,this),M(e,`dragenter`,this)),Array.prototype.forEach.call(e.querySelectorAll(`[draggable]`),function(e){e.removeAttribute(`draggable`)}),this._onDrop(),this._disableDelayedDragEvents(),Ni.splice(Ni.indexOf(this.el),1),this.el=e=null},_hideClone:function(){if(!Ei){if(V(`hideClone`,this),z.eventCanceled)return;F(K,`display`,`none`),this.options.removeCloneOnHide&&K.parentNode&&K.parentNode.removeChild(K),Ei=!0}},_showClone:function(e){if(e.lastPutMode!==`clone`)this._hideClone();else if(Ei){if(V(`showClone`,this),z.eventCanceled)return;H.parentNode==G&&!this.options.group.revertClone?G.insertBefore(K,H):wi?G.insertBefore(K,wi):G.appendChild(K),this.options.group.revertClone&&this.animate(H,K),F(K,`display`,``),Ei=!1}}},Ji&&j(document,`touchmove`,function(e){(z.active||ji)&&e.cancelable&&e.preventDefault()}),z.utils={on:j,off:M,css:F,find:Or,is:function(e,t){return!!N(e,t,e,!1)},extend:Ir,throttle:Rr,closest:N,toggleClass:P,clone:Vr,index:L,nextTick:ri,cancelNextTick:ii,detectDirection:$i,getChild:jr,expando:B},z.get=function(e){return e[B]},z.mount=function(){var e=[...arguments];e[0].constructor===Array&&(e=e[0]),e.forEach(function(e){if(!e.prototype||!e.prototype.constructor)throw`Sortable: Mounted plugin must be a constructor function, not ${{}.toString.call(e)}`;e.utils&&(z.utils=vr(vr({},z.utils),e.utils)),Si.mount(e)})},z.create=function(e,t){return new z(e,t)},z.version=ui,Z=[],la=!1,ma=Rr(function(e,t,n,r){if(t.scroll){var i=(e.touches?e.touches[0]:e).clientX,a=(e.touches?e.touches[0]:e).clientY,o=t.scrollSensitivity,s=t.scrollSpeed,c=kr(),l=!1,u;ca!==n&&(ca=n,oi(),sa=t.scroll,u=t.scrollFn,sa===!0&&(sa=Fr(n,!0)));var d=0,f=sa;do{var p=f,m=I(p),h=m.top,g=m.bottom,_=m.left,v=m.right,y=m.width,b=m.height,x=void 0,S=void 0,ee=p.scrollWidth,te=p.scrollHeight,C=F(p),ne=p.scrollLeft,re=p.scrollTop;p===c?(x=y<ee&&(C.overflowX===`auto`||C.overflowX===`scroll`||C.overflowX===`visible`),S=b<te&&(C.overflowY===`auto`||C.overflowY===`scroll`||C.overflowY===`visible`)):(x=y<ee&&(C.overflowX===`auto`||C.overflowX===`scroll`),S=b<te&&(C.overflowY===`auto`||C.overflowY===`scroll`));var ie=x&&(Math.abs(v-i)<=o&&ne+y<ee)-(Math.abs(_-i)<=o&&!!ne),ae=S&&(Math.abs(g-a)<=o&&re+b<te)-(Math.abs(h-a)<=o&&!!re);if(!Z[d])for(var oe=0;oe<=d;oe++)Z[oe]||(Z[oe]={});(Z[d].vx!=ie||Z[d].vy!=ae||Z[d].el!==p)&&(Z[d].el=p,Z[d].vx=ie,Z[d].vy=ae,clearInterval(Z[d].pid),(ie!=0||ae!=0)&&(l=!0,Z[d].pid=setInterval(function(){r&&this.layer===0&&z.active._onTouchMove(fa);var t=Z[this.layer].vy?Z[this.layer].vy*s:0,n=Z[this.layer].vx?Z[this.layer].vx*s:0;(typeof u!=`function`||u.call(z.dragged.parentNode[B],n,t,e,fa,Z[this.layer].el)===`continue`)&&Br(Z[this.layer].el,n,t)}.bind({layer:d}),24))),d++}while(t.bubbleScroll&&f!==c&&(f=Fr(f,!1)));la=l}},30),ha=function(e){var t=e.originalEvent,n=e.putSortable,r=e.dragEl,i=e.activeSortable,a=e.dispatchSortableEvent,o=e.hideGhostForTarget,s=e.unhideGhostForTarget;if(t){var c=n||i;o();var l=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:t,u=document.elementFromPoint(l.clientX,l.clientY);s(),c&&!c.el.contains(u)&&(a(`spill`),this.onSpill({dragEl:r,putSortable:n}))}},ci.prototype={startIndex:null,dragStart:function(e){var t=e.oldDraggableIndex;this.startIndex=t},onSpill:function(e){var t=e.dragEl,n=e.putSortable;this.sortable.captureAnimationState(),n&&n.captureAnimationState();var r=jr(this.sortable.el,this.startIndex,this.options);r?this.sortable.el.insertBefore(t,r):this.sortable.el.appendChild(t),this.sortable.animateAll(),n&&n.animateAll()},drop:ha},gr(ci,{pluginName:`revertOnSpill`}),li.prototype={onSpill:function(e){var t=e.dragEl,n=e.putSortable||this.sortable;n.captureAnimationState(),t.parentNode&&t.parentNode.removeChild(t),n.animateAll()},drop:ha},gr(li,{pluginName:`removeOnSpill`}),z.mount(new ai),z.mount(li,ci)})))()}function _a(e,t,n,r){let i=[],a=null;e._sortable=z.create(e,{handle:`.drag-handle`,filter:`.drag-handle.disabled`,swapThreshold:.5,animation:150,easing:`cubic-bezier(1, 0, 0, 1)`,onStart:e=>{console.log(e),i=va(e)},onMove:e=>{a=e.related},onEnd:e=>ya(e,r,i,t,n,a)})}var va,ya;function ba(){return(ba=e((()=>{ga(),ve(),va=e=>{let t=e.item,n=Array.prototype.slice.call(t.parentNode.childNodes);return n=n.filter(e=>e.nodeType!=Node.ELEMENT_NODE||!e.classList.contains(`sortable-fallback`))},ya=(e,t,n,r,i,a)=>{let o=e.item.parentNode;for(let e of n)o.appendChild(e);if(e.oldIndex==e.newIndex)return;let s=r.getArray(),c=e.item.querySelector(`eox-layercontrol-layer`).layer.get(i),l=s.find(e=>e.get(i)===c),u=a.dataset.layer,d=s.find(e=>e.get(i)==u),f,p;for(f=0;f<s.length;f++)if(s[f]==l){r.removeAt(f);break}for(p=0;p<s.length;p++)if(s[p]===d){f>p?r.insertAt(p,l):r.insertAt(p+1,l);break}let m=pe(t,`eox-layercontrol`)||t;ae(m,`sort:layer`,{layer:c,oldIndex:e.oldIndex,newIndex:e.newIndex}),t.requestUpdate()}})))()}function xa(e,t,n,r){let i=e.getArray(),a=!1;i.forEach(e=>{let i=e.ol_uid;e.get(t)||(e.set(t,i),a=!0),e.get(n)||(e.set(n,`layer ${i}`),a=!0),a&&r.requestUpdate()})}function Sa(e,t,n){let r=[],i=(e,t,n)=>{r=[...r,...e.filter(e=>e.get(t)===n)];let a=e.filter(e=>e.getLayers);return a.length>0&&a.forEach(e=>i(e.getLayers().getArray(),t,n)),r};return i(e,t,n),r}function Ca(e,t,n){if(!e||!t)return!1;if(!Ta(e,n))return!0;let r=e.get(`minZoom`),i=e.get(`maxZoom`),a=t.getView().getZoom();return a>r&&a<i}function wa(){return(wa=e((()=>{Q()})))()}function Ta(e,t){let n=e.get(`minZoom`),r=e.get(`maxZoom`);return!(!t||n===-1/0&&r===1/0)}function Ea(e,t){if(e&&t)return e.getLayers?`group`:t.getInteractions().getArray().filter(e=>e.freehand_!==void 0).map(e=>e.source_)?.ol_uid?.includes(e.getSource?e.getSource()?.ol_uid:void 0)?`draw`:e.declutter_!==void 0||e.get(`type`)===`Vector`?`vector`:`raster`}var Da;function Oa(){return(Oa=e((()=>{Q(),_e(),Da=(e,t,n)=>{let r=t,i=n.layer.getSource(),a=n.layerConfig.schema?.options?.removeProperties??[],o={...e};return a.forEach(e=>delete o[e]),i.updateParams?i.updateParams(o):i.getTileUrlFunction&&i.getTileUrlFunction()&&(r||=i.getTileUrlFunction(),i instanceof se&&(i._updatedUrl=mr(i.getUrls()[0],e)),i.setTileUrlFunction((...t)=>{let n=new URL(r(...t));return a.forEach(e=>n.searchParams.delete(e)),mr(n.href,e)}),i.setKey(new Date().toISOString())),r}})))()}async function ka(e,t,n){let r=`updateStyleVariables`in t,i=`setStyle`in t,a=r?t.style_:n.style,o=ja(e);if(a&&(a.variables={...a.variables||{},...o}),r){let r=e?.variable??e?.band;if(r!==void 0&&r!==t.get(`_lastVariable`)){let i=await no(t,String(r)),s=i?.targetMin??to(t,String(r),n).targetMin,c=i?.targetMax??to(t,String(r),n).targetMax;(n?.autofill===!0||n?.schema?.autofill===!0||a?.variables?.min!==void 0||a?.variables?.max!==void 0||n?.schema?.properties?.min!==void 0||n?.schema?.properties?.max!==void 0)&&(de(e,n?.schema?.properties,s,c),o.min=s,o.max=c,a?.variables&&(a.variables.min=s,a.variables.max=c))}let i=t.get(`_geozarrDimensions`),s=t.getSource?t.getSource():null;if(s&&typeof s.updateDimensions==`function`&&i){let t={};for(let n of Object.keys(i))e[n]!==void 0&&(t[n]=me(i[n],e[n]));Object.keys(t).length>0&&s.updateDimensions(t)}t.updateStyleVariables(o)}else if(i&&a){let e=Aa(a);t.setStyle(e)}}function Aa(e){let t=e;if(`variables`in e){let n=JSON.stringify(e),{variables:r}=e;for(let e in r)n=typeof r[e]==`number`?n.replaceAll(`["var","${e}"]`,String(r[e])):n.replaceAll(`["var","${e}"]`,`"${r[e]}"`);t=JSON.parse(n)}return t}var ja;function Ma(){return(Ma=e((()=>{Q(),ja=e=>{let t={};for(let n in e)if(typeof e[n]==`object`&&e[n]!==null){let r=ja(e[n]);for(let e in r)t[e]=r?.[e]}else t[n]=e?.[n];return t}})))()}function Na(){return(Na=e((()=>{Oa(),Ma()})))()}function Pa(e){let{displayUnitMultiplier:t,...n}=e,r=n.domain;if(!Number.isFinite(t)||t<=0||t===1||!Array.isArray(r)||!r.every(e=>typeof e==`number`&&Number.isFinite(e)))return n;let i=r.map(e=>e*t);if(!i.every(Number.isFinite))return n;if(n.domain=i,Array.isArray(n.tickValues)&&n.tickValues.every(e=>typeof e==`number`)){let e=n.tickValues.map(e=>e*t);e.every(Number.isFinite)&&(n.tickValues=e)}return n.tickFormat===void 0&&i.length===2&&(n.tickFormat=oe([i[0],i[1]])),n}function Fa(){return(Fa=e((()=>{})))()}var Ia;function La(){return(La=e((()=>{Na(),Fa(),Ia=(e,t,n)=>{if(!e)return;let r=ja(t),i,a;return a=Array.isArray(e)?structuredClone(e):[structuredClone(e)],i=a.filter(e=>{if(!(`boundTo`in e))return!0;let t=e.boundTo.key,n=e.boundTo.value;return t in r&&r[t]==n}),i.length||(i=null),i?.map(e=>{if(delete e.boundTo,e.rangeProperty&&n){let t=r[e.rangeProperty],i=typeof t==`string`?t.toLowerCase():``,a=t&&(n[t]??n[i]??n[i.toUpperCase()]);a?(e.range=a,delete e.rangeProperty):t&&(e.range=[`#ffffff`,`#000000`])}let{domainProperties:t,...i}=e,a=Array.isArray(t)&&!(`domain`in i);a&&(i.domain=t.map(e=>r[e]));let o=Pa(i);return a&&o.tickFormat===void 0&&Array.isArray(o.domain)&&o.domain.length===2&&o.domain.every(e=>typeof e==`number`&&Number.isFinite(e))&&(o.tickFormat=oe([o.domain[0],o.domain[1]])),o}).filter(Boolean)}})))()}function Ra(e,t){if(!t)return null;let n={},r=!1,i=`updateStyleVariables`in e?e.styleVariables_||e.style_?.variables||e.get?.(`style`)?.variables:t.style?.variables;if((t.type===`style`||t.style)&&i)n={...i};else if(e.getSource()?.getParams?.())n={...e.getSource().getParams()},r=!0;else if(e.getSource()?.getTileUrlFunction?.())try{let t=e.getSource().getTileUrlFunction()([0,0,0]);if(t){let e=new URL(t,window.location.href);r=!0,n={};for(let[t,r]of e.searchParams.entries()){let i=e.searchParams.getAll(t);n[t]=i.length>1?i:r}}}catch(e){console.error(`Error parsing start values from tile URL`,e)}else return null;let a=t;n.min===void 0&&typeof a.min==`number`&&Number.isFinite(a.min)&&(n.min=a.min),n.max===void 0&&typeof a.max==`number`&&Number.isFinite(a.max)&&(n.max=a.max),n.bands===void 0&&a.bands!==void 0&&(n.bands=a.bands),n.band===void 0&&a.band!==void 0&&(n.band=a.band),n.variable===void 0&&(n.variable=a.variable??a.band??(Array.isArray(a.bands)&&a.bands.length>0?a.bands[0]:void 0)??e.get?.(`_lastVariable`));let o=Ba(t.schema),s=Object.keys(o).length?o:t.schema,c=Va(s,r?za(s,n):n,t.schema,e);return Object.keys(c).length?c:null}function za(e,t){let n=new Map(Object.entries(t));for(let[r,i]of Object.entries(e??{})){let a=t[r];if(typeof a!=`string`||typeof i.template!=`string`)continue;let o=/\{\{([^.{}]+)\.([^.{}]+)\}\}[,/][ \t]*\{\{\1\.([^.{}]+)\}\}/.exec(i.template);if(!o)continue;let[,s,c,l]=o,u=i.watch?.[s],d=e[u];if(d?.format!==`minmax`||c===l||d.properties?.[c]?.type!==`number`||d.properties?.[l]?.type!==`number`)continue;let f=i.template.split(/\{\{([^{}]+)\}\}/),p=f.filter((e,t)=>t%2==1),m=[...i.template.slice(0,o.index).matchAll(/\{\{[^{}]+\}\}/g)].length,h=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),g=f.map((e,t)=>t%2==0?h(e):`(.+?)`).join(``),_=RegExp(`^${g}$`).exec(a)?.slice(1);if(!_)continue;let[v,y]=_.slice(m,m+2);if(!v.trim()||!y.trim())continue;let[b,x]=[Number(v),Number(y)];!Number.isFinite(b)||!Number.isFinite(x)||b>x||(n.set(u,{[c]:b,[l]:x}),p.forEach((t,r)=>{let a=i.watch?.[t],o=_[r];!n.has(a)&&e[a]?.enum?.includes(o)&&n.set(a,o)}))}return Object.fromEntries(n)}function Ba(e,t=e,n=new Set){if(!e||typeof e!=`object`)return{};let r={};typeof e.$ref==`string`&&!n.has(e.$ref)&&(n.add(e.$ref),Object.assign(r,Ba(Ha(e.$ref,t),t,n)));for(let i of[`anyOf`,`oneOf`,`allOf`])if(Array.isArray(e[i]))for(let a of e[i])Object.assign(r,Ba(a,t,n));return Object.assign(r,e.properties)}function Va(e,t,n=e,r=null){let i={};for(let a in e){let o=e[a]?.type;if(o&&o!==`object`&&t[a]!==void 0){let e=[`number`,`integer`].includes(o)?Number(t[a]):t[a];i[a]=Number.isNaN(e)?t[a]:e}else if(a===`variable`&&o&&o!==`object`&&r){let t=r.getSource?r.getSource():null,n=r.get?.(`_lastVariable`)||(typeof t?.getBands==`function`?t.getBands():null)||t?.bands_||r.get?.(`_jsonDefinition`)?.source?.bands||r.get?.(`source`)?.bands,o=Array.isArray(n)&&n.length>0?n[0]:typeof n==`string`?n:void 0;o&&(!Array.isArray(e[a]?.enum)||e[a].enum.includes(o))?i[a]=o:e[a]?.default===void 0?Array.isArray(e[a]?.enum)&&e[a].enum.length>0&&(i[a]=e[a].enum[0]):i[a]=e[a].default}else if(o&&o!==`object`&&e[a]?.default!==void 0)i[a]=e[a].default;else if(o&&o!==`object`&&Array.isArray(e[a]?.enum)&&e[a].enum.length>0)i[a]=e[a].enum[0];else{let o=e[a]?.format===`minmax`&&t[a],s=Va(Ba(e[a],n),o&&typeof o==`object`&&!Array.isArray(o)?o:t,n,r);Object.keys(s).length>0&&(i[a]=s)}}return i}function Ha(e,t){if(e.startsWith(`#/`))return e.slice(2).split(`/`).reduce((e,t)=>e?.[t.replace(/~1/g,`/`).replace(/~0/g,`~`)],t)}function Ua(){return{dots:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <title>menu-down</title>
      <path d="M7,10L12,15L17,10H7Z" />
    </svg>`,info:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <title>information-outline</title>
      <path
        d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"
      />
    </svg>`,opacity:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <title>circle-opacity</title>
      <path
        d="M18 10V8H20V10H18M18 12V10H16V12H18M18 8V6H16V8H18M16 2.84V4H18C17.37 3.54 16.71 3.15 16 2.84M18 4V6H20C19.42 5.25 18.75 4.58 18 4M20 6V8H21.16C20.85 7.29 20.46 6.63 20 6M22 12C22 11.32 21.93 10.65 21.8 10H20V12H22M16 6V4H14V6H16M16 16H18V14H16V16M18 18H20L20 18V16H18V18M16 20H18L18 20V18H16V20M14 21.8C14.7 21.66 15.36 21.44 16 21.16V20H14V21.8M18 14H20V12H18V14M16 8H14V10H16V8M20 16H21.16C21.44 15.36 21.66 14.7 21.8 14H20V16M16 12H14V14H16V12M12 18V16H14V14H12V12H14V10H12V8H14V6H12V4H14V2.2C13.35 2.07 12.69 2 12 2C6.5 2 2 6.5 2 12S6.5 22 12 22V20H14V18H12M14 18H16V16H14V18Z"
      />
    </svg>`,config:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <title>tune</title>
      <path
        d="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z"
      />
    </svg>`,datetime:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <title>calendar-clock-outline</title>
      <path
        d="M6 1V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11.1C12.36 22.24 14.09 23 16 23C19.87 23 23 19.87 23 16C23 14.09 22.24 12.36 21 11.1V5C21 3.9 20.11 3 19 3H18V1H16V3H8V1M5 5H19V7H5M5 9H19V9.67C18.09 9.24 17.07 9 16 9C12.13 9 9 12.13 9 16C9 17.07 9.24 18.09 9.67 19H5M16 11.15C18.68 11.15 20.85 13.32 20.85 16C20.85 18.68 18.68 20.85 16 20.85C13.32 20.85 11.15 18.68 11.15 16C11.15 13.32 13.32 11.15 16 11.15M15 13V16.69L18.19 18.53L18.94 17.23L16.5 15.82V13Z"
      />
    </svg>`,legend:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <title>map-legend</title>
      <path
        d="M9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21L3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19.03 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3L20.34,3.03L15,5.1L9,3M8,5.45V17.15L5,18.31V6.46L8,5.45M10,5.47L14,6.87V18.53L10,17.13V5.47M19,5.7V17.54L16,18.55V6.86L19,5.7M7.46,6.3L5.57,6.97V9.12L7.46,8.45V6.3M7.46,9.05L5.57,9.72V11.87L7.46,11.2V9.05M7.46,11.8L5.57,12.47V14.62L7.46,13.95V11.8M7.46,14.55L5.57,15.22V17.37L7.46,16.7V14.55Z"
      />
    </svg>`,remove:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <title>delete-outline</title>
      <path
        d="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z"
      />
    </svg>`,sort:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <title>drag-horizontal-variant</title>
      <path d="M21 11H3V9H21V11M21 13H3V15H21V13Z" />
    </svg>`}}var Wa,Ga,Ka,qa,Ja;function Ya(){return(Ya=e((()=>{u(),Wa=(e,t)=>e?.filter(e=>[`remove`,`sort`].filter(e=>!t?.get(`layerControlDisable`)||e!==`sort`).includes(e)),Ga=(e,t)=>e?.filter(e=>{let n=!0;return[`remove`,`sort`].includes(e)&&(n=!1),e===`info`&&(n=t.get(`description`)),e===`config`&&(n=t.get(`layerConfig`)),e===`datetime`&&(n=t.get(`layerDatetime`)?.controlValues),e===`legend`&&(n=t.get(`layerLegend`)),n}),Ka=(e,t,n)=>a`
  <button
    slot="${e}-icon"
    class="no-margin transparent square primary-text small"
  >
    ${n?e:a`<i class="small primary-text">${t}</i>`}
  </button>
`,qa=(e,t)=>a`
  <button
    class="remove-icon no-margin transparent square small action"
    @click=${()=>{let{layer:t}=e;t?.set(`layerControlOptional`,!0),t?.setVisible(!1),e.dispatchEvent(new CustomEvent(`changed`,{detail:t,bubbles:!0}))}}
  >
    ${e.unstyled?`x`:a`<i class="small red-text">${t}</i>`}
  </button>
`,Ja=(e,t,n)=>a`
  <button
    class="sort-icon no-margin transparent square primary-text drag-handle small action ${e.layer.get(`layerControlDisable`)?`disabled`:``}"
    style="cursor: ns-resize;"
  >
    ${n?`═`:a`<i class="small primary-text">${t}</i>`}
  </button>
`})))()}var Xa;function Za(){return(Za=e((()=>{Xa=e=>{let t=[`layerControlHide`,`layerControlOptional`];return e?.getArray()?.filter(e=>t.every(t=>!e.get(t)))}})))()}function Qa(e,t){let n=e.get(`layerDatetime`)?.sliceMap;if(!n||!(t in n))return;let r=e.getSource?.();typeof r?.updateDimensions==`function`&&r.updateDimensions({time:n[t]})}function $a(e,t,n=!1){if(e.stopPropagation(),!n){let n=Object.assign(new CustomEvent(`datetime:updated`,{detail:e.detail,bubbles:!0,composed:!0}),{isUser:e.isUser===!0});t.dispatchEvent(n)}else ge(t,`datetime:updated`,{detail:e.detail,bubbles:!0,composed:!0,activity:e.isUser===!0,action:`datetime:updated`})}function eo(){return(eo=e((()=>{ve()})))()}function to(e,t,n){let r=(e?.get?e.get(`_geozarrVariables`):e?._geozarrVariables)?.[t],{min:i,max:a}=he(r?.valid_range,r?.visualization_range);return{targetMin:i,targetMax:a}}async function no(e,t){if(!e||!t)return;let n=e.getSource?e.getSource():null,r=e.get(`_geozarrSourceUrl`)||e.get(`_jsonDefinition`)?.source?.url||e.get(`source`)?.url||e.get(`_geozarrRootUrl`),i=n;if(n){if(typeof n.setBands==`function`)n.setBands([t]);else if(r&&n.constructor){let a=n.constructor,o=n.getProjection?.()||e.get(`_mapProjection`)||e.get(`_jsonDefinition`)?.source?.projection,s=n.dimensions_&&Object.keys(n.dimensions_).length>0?n.dimensions_:e.get(`_jsonDefinition`)?.source?.dimensions,c=e.get(`_geozarrVariables`)?.[t]?.dimensions,l;s&&(Array.isArray(c)?(l=Object.fromEntries(Object.entries(s).filter(([e])=>c.includes(e))),Object.keys(l).length===0&&(l=void 0)):l={...s});let u=new a({url:r,bands:[t],crossOrigin:`anonymous`,...o?{projection:o}:{},...l?{dimensions:l}:{}});e.setSource(u),i=u}}if(typeof i?.ready==`function`)try{await i.ready()}catch{}e.set(`_lastVariable`,t);let a=e.get(`bands`)||(Array.isArray(e.get(`_jsonDefinition`)?.source?.bands)?e.get(`_jsonDefinition`)?.source?.bands:null),o=Array.isArray(a)&&a.length>1?a:[t];e.get(`bands`)!==void 0&&e.set(`bands`,o),e.get(`band`)!==void 0&&e.set(`band`,t);let s=e.get(`layerConfig`),{targetMin:c,targetMax:l}=to(e,t,s),u=(e?.get?e.get(`_geozarrVariables`):e?._geozarrVariables)?.[t],d=u?.valid_range??u?.visualization_range,f=s?.autofill===!0||s?.schema?.autofill===!0,p=f||e.styleVariables_?.min!==void 0||e.styleVariables_?.max!==void 0||e.style_?.variables?.min!==void 0||e.style_?.variables?.max!==void 0||e.get?.(`style`)?.variables?.min!==void 0||e.get?.(`style`)?.variables?.max!==void 0||s?.schema?.properties?.min!==void 0||s?.schema?.properties?.max!==void 0;C(e,{variable:t,...p?{min:c,max:l}:{}});let m=s;if(s){let n;s.schema?.properties&&(n={...s.schema.properties},n.variable&&(n.variable={...n.variable,default:t}),n.band&&(n.band={...n.band,default:t}),n.bands&&(n.bands={...n.bands,default:n.bands.type===`array`?o:o[0]}),n.redMax||n.greenMax||n.blueMax||ee(n,c,l,d,f,!0)),m={...s,bands:o,band:t,...f||s.min!==void 0?{min:c}:{},...f||s.max!==void 0?{max:l}:{},schema:n?{...s.schema,properties:n}:s.schema},e.set(`layerConfig`,m)}if(i&&typeof i.getDimensions==`function`)try{let t=await i.getDimensions();if(t){let n={},r=e.get(`_geozarrDimensions`)||{};for(let[a,o]of Object.entries(t)){if(a===`time`||!o||o.size<=0)continue;let t=Array.isArray(r[a]?.coordinates)&&r[a].coordinates.length===o.size?r[a].coordinates:[];t.length===0&&typeof i.getValue==`function`&&(t=await Promise.all([...Array(o.size).keys()].map(async e=>{try{let t=await i.getValue(a,e);return typeof t==`bigint`?Number(t):t}catch{return e}})));let s={...o,coordinates:t};n[a]=s;let c=e.get(`layerConfig`)||m,l=c?.autofill===!0||c?.schema?.autofill===!0;if(c?.schema?.properties&&(c.schema.properties[a]!==void 0||l)){let t={...c.schema.properties};t[a]=x(a,s),m={...c,schema:{...c.schema,properties:t}},e.set(`layerConfig`,m)}typeof i.updateDimensions==`function`&&i.dimensions_?.[a]!==0&&i.updateDimensions({[a]:0})}let a=e.get(`layerConfig`)||m;if((a?.autofill===!0||a?.schema?.autofill===!0)&&a?.schema?.properties){let t=Object.keys(r).filter(e=>!(e in n)&&e in a.schema.properties);if(t.length>0){let n={...a.schema.properties};for(let e of t)delete n[e];m={...a,schema:{...a.schema,properties:n}},e.set(`layerConfig`,m)}}if(e.set(`_geozarrDimensions`,n),t?.time&&t.time.size>0){let n=t.time,r=e.get(`layerDatetime`)||{},a=Array.isArray(r.controlValues)&&r.controlValues.length===n.size&&r.sliceMap&&Object.keys(r.sliceMap).length===n.size,o=r.sliceMap,s=r.controlValues;if(!a){let{units:e}=n.attributes||{},t=0,r=1e3;if(e&&typeof e==`string`&&e.includes(` since `)){let n=e.split(` since `),i=n[1].trim();!i.includes(`T`)&&!i.includes(`Z`)&&(i=i.replace(` `,`T`)+`Z`),t=Date.parse(i)||0;let a=n[0].toLowerCase();a.includes(`day`)?r=864e5:a.includes(`nanosecond`)?r=1e-6:a.includes(`microsecond`)?r=.001:a.includes(`millisecond`)?r=1:a.includes(`second`)&&(r=1e3)}let a=e=>typeof e==`string`?new Date(e):new Date(t+Number(e)*r),c=await Promise.all([...Array(n.size).keys()].map(async e=>{let t=typeof i.getValue==`function`?await i.getValue(`time`,e):e;return{index:e,date:a(t)}}));c.sort((e,t)=>e.date.getTime()-t.date.getTime()),o={},s=c.map(e=>{let t=e.date.toISOString();return o[t]=e.index,t})}let c=r.currentStep&&s.includes(r.currentStep)?r.currentStep:s[0];if(!a||r.currentStep!==c){e.set(`layerDatetime`,{showUTC:!0,slider:!0,navigation:!0,...r,controlValues:s,sliceMap:o,currentStep:c});let t=s.map(e=>({date:e}));e.set(`timeControlValues`,t)}let l=o[c]??0;typeof i.updateDimensions==`function`&&i.dimensions_?.time!==l&&i.updateDimensions({time:l})}}}catch(e){console.warn(`Could not refresh GeoZarr dimensions for new band:`,e)}return{targetMin:c,targetMax:l}}function ro(){return(ro=e((()=>{})))()}function Q(){return(Q=e((()=>{sr(),ur(),pr(),ba(),wa(),La(),Ya(),Za(),eo(),ro()})))()}var io=r(((e,t)=>{var n=`Expected a function`,r=NaN,i=/^\s+|\s+$/g,a=/^[-+]0x[0-9a-f]+$/i,o=/^0b[01]+$/i,s=/^0o[0-7]+$/i,c=parseInt,l=typeof global==`object`&&global&&global.Object===Object&&global,u=typeof self==`object`&&self&&self.Object===Object&&self,d=l||u||Function(`return this`)(),f=Object.prototype.toString,p=Math.max,m=Math.min,h=function(){return d.Date.now()};function g(e,t,r){var i,a,o,s,c,l,u=0,d=!1,f=!1,g=!0;if(typeof e!=`function`)throw TypeError(n);t=b(t)||0,_(r)&&(d=!!r.leading,f=`maxWait`in r,o=f?p(b(r.maxWait)||0,t):o,g=`trailing`in r?!!r.trailing:g);function v(t){var n=i,r=a;return i=a=void 0,u=t,s=e.apply(r,n)}function y(e){return u=e,c=setTimeout(ee,t),d?v(e):s}function x(e){var n=e-l,r=e-u,i=t-n;return f?m(i,o-r):i}function S(e){var n=e-l,r=e-u;return l===void 0||n>=t||n<0||f&&r>=o}function ee(){var e=h();if(S(e))return te(e);c=setTimeout(ee,x(e))}function te(e){return c=void 0,g&&i?v(e):(i=a=void 0,s)}function C(){var e=h(),n=S(e);if(i=arguments,a=this,l=e,n){if(c===void 0)return y(l);if(f)return c=setTimeout(ee,t),v(l)}return c===void 0&&(c=setTimeout(ee,t)),s}return C.cancel=function(){c!==void 0&&clearTimeout(c),u=0,i=l=a=c=void 0},C.flush=function(){return c===void 0?s:te(h())},C}function _(e){var t=typeof e;return!!e&&(t==`object`||t==`function`)}function v(e){return!!e&&typeof e==`object`}function y(e){return typeof e==`symbol`||v(e)&&f.call(e)==`[object Symbol]`}function b(e){if(typeof e==`number`)return e;if(y(e))return r;if(_(e)){var t=typeof e.valueOf==`function`?e.valueOf():e;e=_(t)?t+``:t}if(typeof e!=`string`)return e===0?e:+e;e=e.replace(i,``);var n=o.test(e);return n||s.test(e)?c(e.slice(2),n?2:8):a.test(e)?r:+e}t.exports=function(e,t,r){var i=!0,a=!0;if(typeof e!=`function`)throw TypeError(n);return _(r)&&(i=`leading`in r?!!r.leading:i,a=`trailing`in r?!!r.trailing:a),g(e,t,{leading:i,maxWait:t,trailing:a})}})),ao;function oo(){return(oo=e((()=>{s(),ao=e=>e??i})))()}function so(){return(so=e((()=>{oo()})))()}var co;function lo(){return(lo=e((()=>{u(),so(),Fa(),co=class extends c{static properties={unstyled:{type:Boolean},noShadow:{type:Boolean},layerLegend:{attribute:!1},layer:{attribute:!1}};constructor(){super(),this.unstyled=!1,this.noShadow=!1,this.layer=null}#e=[];get layerLegend(){return this.#e?this.#e.length>1?this.#e:this.#e[0]:null}set layerLegend(e){this.#e=e?Array.isArray(e)?e.map((e,t)=>({id:String(this.layer?.get(`id`)??``)+t,...Pa(e)})):[{id:String(this.layer?.get(`id`)??``)+0,...Pa(e)}]:null}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}firstUpdated(){this.layerLegend&&new ResizeObserver(()=>{this.#e=this.#e?.map(e=>(this.offsetWidth!==e.width&&(e.width=this.offsetWidth),{...e})),this.requestUpdate()}).observe(this.renderRoot.querySelector(`.legend-container`))}render(){return customElements.get(`color-legend`)||console.error("Please import `color-legend-element` in order to use layerLegend"),a`
      <style>
        ${this.#t}
        ${!this.unstyled&&this.#n}
      </style>
      ${m(this.layerLegend,()=>a`
          <div class="legend-container">
            <!-- Render color-legend-->
            ${this.#e.map((e,t,n)=>a`
                <color-legend
                  id="${e.id}"
                  width=${e.width??325}
                  scaleType="${ao(e.scaleType)}"
                  markType="${ao(e.markType)}"
                  titleText="${ao(e.title)}"
                  .range=${e.range}
                  .domain=${e.domain}
                  tickFormat="${ao(e.tickFormat)}"
                  .ticks=${e.ticks??5}
                  .tickValues=${e.tickValues}
                  .marginLeft=${8}
                  .marginRight=${8}
                >
                </color-legend>
                ${t===n.length-1?i:a`<div class="separator"></div>`}
              `)}
          </div>
        `)}
    `}#t=o`
    .separator {
      margin: 0 0 24px 0;
    }
    color-legend {
      --cle-background: transparent;
      --cle-font-family: inherit;
      --cle-font-size: 12px;
      --cle-font-size-title: 12px;
      --cle-font-weight: 400;
      --cle-font-weight-title: 400;
      --cle-letter-spacing: inherit;
      --cle-letter-spacing-title: inherit;
      --cle-padding: 0;
    }
  `;#n=``},customElements.define(`eox-layercontrol-layer-legend`,co)})))()}var uo,fo;function po(){return(po=e((()=>{u(),Q(),Na(),uo=n(io(),1),lo(),fo=class extends c{static properties={layer:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},layerConfig:{attribute:!1},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};#e={};#t=null;#n;#r=!1;constructor(){super(),this.layer=null,this.unstyled=!1,this.noShadow=!1,this.layerConfig=null,this.throttleDataChange=(0,uo.default)(this.#a,1e3),this.customEditorInterfaces=[],this.colormapRegistry=null}connectedCallback(){super.connectedCallback(),this.layer?.on&&this.layer.on(`propertychange`,this.#i)}disconnectedCallback(){super.disconnectedCallback(),this.throttleDataChange?.cancel?.(),this.#r=!1,this.layer?.un&&this.layer.un(`propertychange`,this.#i)}#i=e=>{let t=e;if(t.key===`source`&&(this.#n=void 0),t.key===`layerConfig`){this.#r=!0,this.layerConfig=this.layer.get(`layerConfig`);let e=Ra(this.layer,this.layerConfig)||{},t=this.layerConfig?.schema?.properties,n=this.layerConfig?.autofill===!0||this.layerConfig?.schema?.autofill===!0;this.#t={...this.#e,...e},this.layerConfig?.min!==void 0&&this.layerConfig?.max!==void 0&&de(this.#t,t,this.layerConfig.min,this.layerConfig.max,n);let r=this.layer.get(`_lastVariable`)||this.layerConfig?.band||(Array.isArray(this.layerConfig?.bands)?this.layerConfig.bands[0]:void 0);if(r&&(n||t?.variable!==void 0||t?.band!==void 0)&&(t?.band===void 0?this.#t.variable=r:this.#t.band=r),t&&!n){let e=new Set(Object.keys(t));for(let t of Object.keys(this.#t))e.has(t)||delete this.#t[t]}else t?.minmax!==void 0&&t?.min===void 0&&t?.max===void 0&&(delete this.#t.min,delete this.#t.max);this.#e={...this.#t},this.requestUpdate(),this.updateComplete.then(async()=>{let e=this.renderRoot?.querySelector(`eox-jsonform`);await e?.updateComplete,e?.editor&&!e.editor.destroyed&&e.editor.ready&&e.editor.setValue(this.#e)})}};willUpdate(e){let t=this.#r;if(this.#r=!1,e.has(`layer`)&&e.get(`layer`)!==void 0&&(this.#e={},this.#t=null),!t&&e.has(`layerConfig`)&&this.layer){let e=Ra(this.layer,this.layerConfig)||{},t=this.layerConfig?.schema?.properties,n=this.layerConfig?.autofill===!0||this.layerConfig?.schema?.autofill===!0,r={...this.#e,...e};if(t&&!n){let e=new Set(Object.keys(t));for(let t of Object.keys(r))e.has(t)||delete r[t]}this.#e=r}}updated(e){if(e.has(`layer`)){let t=e.get(`layer`);t?.un&&t.un(`propertychange`,this.#i),this.layer?.on&&this.layer.on(`propertychange`,this.#i)}if(e.has(`layerConfig`)){this.throttleDataChange?.cancel?.();let e=this.layerConfig?.type===`style`||this.layerConfig?.style?100:1e3;this.throttleDataChange=(0,uo.default)(this.#a,e)}}async#a(e){let t=!!e?.isUser,n=this.#e?.variable??this.#e?.band??this.layer?.get?.(`_lastVariable`)??this.layerConfig?.band??(Array.isArray(this.layerConfig?.bands)?this.layerConfig.bands[0]:void 0),r=e.detail?.variable??e.detail?.band,i=r!==void 0&&n!==void 0&&String(r)!==String(n);if(i){let{targetMin:t,targetMax:n}=to(this.layer,String(r),this.layerConfig),i=this.layerConfig?.schema?.properties;de(e.detail,i,t,n)}if(this.#e={...e.detail},this.layerConfig?.type===`style`||this.layerConfig?.style){if(`setStyle`in this.layer||`updateStyleVariables`in this.layer){let e=this.layer.styleVariables_||this.layer.style_?.variables||this.layer.get?.(`style`)?.variables,n=ja(this.#e),r=this.layer?.get?.(`_geozarrDimensions`),a=r&&Object.keys(r).length>0;!t&&!i&&!a&&`updateStyleVariables`in this.layer&&e&&Object.keys(n).length>0&&Object.entries(n).every(([t,n])=>e[t]===n)||await ka(this.#e,this.layer,this.layerConfig)}else console.error(`Layer type ${this.layer.get(`type`)??``} does not support styles configuration`)}else this.#n=Da(this.#e,this.#n,this);if(i){this.layerConfig=this.layer?.get?.(`layerConfig`)||this.layerConfig;let e=Ra(this.layer,this.layerConfig)||{},t=this.layerConfig?.schema?.properties,n=this.layerConfig?.autofill===!0||this.layerConfig?.schema?.autofill===!0;if(this.#t={...this.#e,...e,...r&&(n||t?.variable!==void 0||t?.band!==void 0)?t?.band===void 0?{variable:r}:{band:r}:{},...this.#e.min!==void 0&&(n||t?.min!==void 0)?{min:this.#e.min}:{},...this.#e.max!==void 0&&(n||t?.max!==void 0)?{max:this.#e.max}:{}},t&&!n){let e=new Set(Object.keys(t));for(let t of Object.keys(this.#t))e.has(t)||delete this.#t[t]}this.#e={...this.#t};let i=this.renderRoot?.querySelector(`eox-jsonform`);i?.editor&&!i.editor.destroyed&&i.editor.ready&&i.editor.setValue(this.#e)}this.dispatchEvent(new CustomEvent(`layerConfig:change`,{bubbles:!0,detail:{jsonformValue:this.#e,layer:this.layer,isUser:t}})),this.requestUpdate()}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}render(){let e={...Ra(this.layer,this.layerConfig)||{},...this.#e},t=this.layerConfig?.schema?.properties,n=this.layerConfig?.autofill===!0||this.layerConfig?.schema?.autofill===!0;if(t&&!n){let n=new Set(Object.keys(t));for(let t of Object.keys(e))n.has(t)||delete e[t]}let r=Object.keys(e).length?e:null;JSON.stringify(r)!==JSON.stringify(this.#t)&&(this.#t=r),this.#e={...this.#t},customElements.get(`eox-jsonform`)||console.error(`Please import @eox/jsonform in order to use layerconfig`);let i={disable_edit_json:!0,disable_collapse:!0,disable_properties:!0,no_additional_properties:!0};return a`
      <style>
        ${this.#o}
        ${!this.unstyled&&this.#s}
      </style>
      ${m(this.layerConfig,()=>a`
          ${m(this.layerConfig.legend,()=>a`
              <eox-layercontrol-layer-legend
                .noShadow=${!0}
                .unstyled=${this.unstyled}
                .layer=${this.layer}
                .layerLegend=${Ia(this.layerConfig.legend,this.#t,this.colormapRegistry)}
              ></eox-layercontrol-layer-legend>
            `)}
          <!-- Render a JSON form for layer configuration -->
          <eox-jsonform
            .schema=${this.layerConfig.schema}
            .value=${this.#t}
            .options=${i}
            .noShadow=${!0}
            .customEditorInterfaces=${this.customEditorInterfaces}
            @change=${e=>{this.throttleDataChange(e)}}
            @eox:activity=${e=>{e.stopPropagation()}}
          ></eox-jsonform>
        `)}
    `}#o=o`
    color-legend {
      --cle-background: transparent;
      --cle-font-family: inherit;
      --cle-font-size: 12px;
      --cle-font-size-title: 12px;
      --cle-font-weight: 400;
      --cle-font-weight-title: 400;
      --cle-letter-spacing: inherit;
      --cle-letter-spacing-title: inherit;
      font-size: small;
    }
  `;#s=o`
    input[type="range"],
    eox-jsonform {
      --eox-slider-thumb-height: 10px !important;
      --eox-slider-thumb-width: 10px !important;
      --eox-slider-track-height: 4px !important;
      --eox-panel-spacing: 0 !important;
      --eox-slider-margin: 0 !important;
      font-size: small;
    }
    eox-layercontrol-layer-legend {
      display: block;
      margin-bottom: 1rem;
    }
  `},customElements.define(`eox-layercontrol-layerconfig`,fo)})))()}var mo,ho;function go(){return(go=e((()=>{u(),mo=n(Gt(),1),eo(),ho=class extends c{static properties={unstyled:{type:Boolean},noShadow:{type:Boolean},layerDatetime:{attribute:!1},layer:{attribute:!1}};constructor(){super(),this.unstyled=!1,this.noShadow=!1,this.layerDatetime=null,this.layer=null}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}disconnectedCallback(){this.#e.flush(),super.disconnectedCallback()}#e=(0,mo.default)(Qa,300);#t(e){e.stopPropagation();let t=new Date(e.detail.date[0]),n=this.layerDatetime.controlValues?.some(e=>typeof e==`string`&&e.includes(`T`)),r;r=n?t.toISOString():(e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`)(t);let i=this.layerDatetime.currentStep;if(r===i||n&&typeof i==`string`&&Math.floor(t.getTime()/1e3)===Math.floor(Date.parse(i)/1e3))return;let a=Object.assign(new CustomEvent(`datetime:updated`,{bubbles:!0,composed:!0,detail:{datetime:r,layer:this.layer}}),{isUser:e.isUser===!0});this.dispatchEvent(a),this.#e(this.layer,r),this.layerDatetime.currentStep=r,this.requestUpdate()}render(){return customElements.get(`eox-timecontrol`)||console.error(`Please import @eox/timecontrol in order to use layerDatetime`),a`
      <style>
        ${this.#n}
        ${!this.unstyled&&this.#r}
      </style>
      ${m(this.layerDatetime?.controlValues,()=>a`
          <eox-timecontrol
            .initDate=${this.layerDatetime.currentStep?[this.layerDatetime.currentStep]:void 0}
            .controlValues=${[{id:this.layer.get(`id`),name:this.layer.get(`name`)||this.layer.get(`title`),timeControlValues:this.layerDatetime.controlValues.map(e=>({date:e}))}]}
            @select=${this.#t}
            @eox:activity=${e=>e.stopPropagation()}
            .showUTC=${this.layerDatetime.showUTC||!1}
          >
            <eox-timecontrol-date
              .navigation=${this.layerDatetime.navigation??!1}
              .format=${this.layerDatetime.displayFormat}
            ></eox-timecontrol-date>
            <eox-timecontrol-slider
              animate-onclick-interval="${this.layerDatetime.animateOnClickInterval??`0.3s`}"
            ></eox-timecontrol-slider>
          </eox-timecontrol>
        `)}
    `}#n=``;#r=``},customElements.define(`eox-layercontrol-layer-datetime`,ho)})))()}var _o;function vo(){return(vo=e((()=>{u(),ve(),be(),_o=class extends c{static properties={actions:{attribute:!1},selectedTab:{state:!0},tabs:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean}};constructor(){super(),this.actions=[],this.selectedTab=0,this.tabs=[],this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}#e=e=>(this.selectedTab===e||this.toolsAsList)&&`highlighted`;render(){let e=this.tabs,t=this.actions,n=t.length+e.length>1;return a`
      <style>
        ${this.#t}
        ${!this.unstyled&&this.#n}
      </style>
      <div class="${this.toolsAsList?`listed`:`tabbed`}">
        <!-- Navigation for tabs and actions -->
        ${m(n,()=>a`
            <nav>
              ${m(!this.toolsAsList,()=>a`
                  <div>
                    <!-- Labels for tabs -->
                    ${v(e,(e,t)=>a`
                        <label
                          class=${this.#e(t)}
                          @click=${n=>{this.selectedTab=t;let r=pe(this,`eox-layercontrol`)||this;ae(r,`select:tool`,{tool:e},n)}}
                        >
                          <!-- Customizable icon for each tab -->
                          <slot name=${`${e}-icon`}>${e}</slot>
                        </label>
                      `)}
                  </div>
                  <div>
                    <!-- Icons for actions -->
                    ${v(t,e=>a`
                        <span>
                          <!-- Customizable icon for each action -->
                          <slot name=${`${e}-icon`}>${e}</slot>
                        </span>
                      `)}
                  </div>
                `)}
            </nav>
          `)}
        <figure
          class="no-round small-padding vertical-padding"
          style="overflow: hidden; white-space: normal"
        >
          <!-- Content for each tab -->
          ${v(e,(t,n)=>a`
              ${m(this.toolsAsList,()=>a`
                  <label>
                    <!-- Customizable icon for each tab -->
                    <slot name=${`${t}-icon`}>${t}</slot>
                    <span>${t}</span>
                  </label>
                `)}
              <div class="tab ${this.#e(n)}">
                <!-- Content slot for each tab -->
                <slot name=${`${t}-content`}>${t}</slot>
              </div>
              ${m(this.toolsAsList&&n<e.length-1,()=>a`<hr class="small" />`)}
            `)}
        </figure>
      </div>
    `}#t=`
    .tabbed figure,
    .listed figure {
      margin: 0;
    }
    .tabbed nav,
    .listed nav {
      display: flex;
      justify-content: space-between;
    }
    .tabbed nav div,
    .listed nav div {
      display: flex;
    }
    .tabbed .tab,
    .listed .tab {
      display: none;
    }
    .tabbed .tab.highlighted,
    .listed .tab.highlighted {
      display: block;
    }
    .listed .tab {
      margin-bottom: .5rem;
    }
  `;#n=`
    ${Ce}
    figure {
      padding: var(--padding-vertical) var(--padding);
    }
    .listed [name*=-icon] {
      display: none;
    }
    .listed [name*=-icon]+span {
      text-transform: capitalize;
      font-weight: bold;
    }
    .tabbed > nav > div > label,
    .tabbed > nav > div > span {
      border-bottom: 1px solid var(--surface-variant);
    }
    .tabbed > nav > div > label.highlighted,
    .tabbed > nav > div > span.highlighted {
      border-bottom: 2px solid var(--outline-variant);
    }
    :host {
      --eox-slider-thumb-height: 10px !important;
      --eox-slider-thumb-width: 10px !important;
      --eox-slider-track-height: 4px !important;
      --eox-panel-spacing: 0 !important;
      --eox-slider-margin: 0 !important;
      font-size: small;
    }
  `},customElements.define(`eox-layercontrol-tools-items`,_o)})))()}var yo;function bo(){return(bo=e((()=>{u(),ve(),Ie(),y(),be(),po(),go(),lo(),vo(),Q(),yo=class extends c{static properties={layer:{attribute:!1},tools:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean},open:{type:Boolean,reflect:!0},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},embedded:{state:!0},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};constructor(){super(),this.layer=null,this.tools=[],this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1,this.open=!1,this.toolsAutoExpand=!1,setTimeout(()=>{let e=this.parentElement||this.getRootNode()?.host;this.embedded=e?.tagName===`EOX-LAYERCONTROL-LAYER`,(this.open===void 0||this.open===!1||this.open===null)&&(this.open=this.toolsAutoExpand?!!this.layer?.getVisible():this.embedded===!1||!!this.layer?.get(`layerControlToolsExpand`))}),this.customEditorInterfaces=[],this.colormapRegistry=null}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}firstUpdated(){this.layer?.on?.(`propertychange`,e=>{let t=e;(t.key===`layerConfig`||t.key===`layerDatetime`||t.key===`timeControlValues`)&&this.requestUpdate()})}updated(e){this.toolsAutoExpand&&(e.has(`toolsAutoExpand`)||e.has(`layer`))&&(this.open=!!this.layer?.getVisible())}#e(e){this.dispatchEvent(new CustomEvent(`layerConfig:change`,{bubbles:!0,detail:{jsonformValue:e.detail.jsonformValue,layer:e.detail.layer,isUser:e.detail.isUser}}))}_removeButton=e=>qa(this,e);_sortButton=e=>Ja(this,e,this.unstyled);_button=(e,t)=>Ka(e,t,this.unstyled);_getDefaultTools=e=>a`
      <div slot="info-content">
        ${Fe(this.layer.get(`description`))}
      </div>
      <div slot="opacity-content">
        <div class="row">
          <!-- Input for opacity -->
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value=${_(this.layer?.getOpacity())}
            class="tiny max"
            @input=${e=>{this.layer.setOpacity(parseFloat(e.target.value)),this.requestUpdate()}}
            @change=${e=>{let t=pe(this,`eox-layercontrol`)||this;ae(t,`change:opacity`,{layer:this.layer?.get(`id`)||this.layer?.get(`name`),opacity:parseFloat(e.target.value)},e)}}
          />
          <span class="small-text" style="width: 30px; text-align: right">${Math.round(this.layer?.getOpacity()*100)}%</span>
        </div class="row">
      </div>
      <div slot="config-content">
        <!-- Layer configuration -->
        ${m(this.layer.get(`layerConfig`),()=>a`
            <eox-layercontrol-layerconfig
              slot="config-content"
              .layer=${this.layer}
              .noShadow=${!0}
              .layerConfig=${this.layer.get(`layerConfig`)}
              .colormapRegistry=${this.colormapRegistry}
              .unstyled=${this.unstyled}
              .customEditorInterfaces=${this.customEditorInterfaces}
              @changed=${()=>this.requestUpdate()}
              @layerConfig:change=${this.#e}
            ></eox-layercontrol-layerconfig>
          `)}
      </div>
      <div slot="datetime-content">
        <!-- Layer datetime -->
        ${m(this.layer.get(`layerDatetime`),()=>a`
            <eox-layercontrol-layer-datetime
              slot="datetime-content"
              .noShadow=${!0}
              .layerDatetime=${this.layer.get(`layerDatetime`)}
              .layer=${this.layer}
              .unstyled=${this.unstyled}
              @changed=${()=>this.requestUpdate()}
              @datetime:updated=${e=>$a(e,this)}
            ></eox-layercontrol-layer-datetime>
          `)}
      </div>
      <div slot="legend-content">
        <!-- Layer legend -->
        ${m(this.layer.get(`layerLegend`),()=>a`
            <eox-layercontrol-layer-legend
              slot="legend-content"
              .noShadow=${!0}
              .layerLegend=${this.layer.get(`layerLegend`)}
              .layer=${this.layer}
              .unstyled=${this.unstyled}
              @changed=${()=>this.requestUpdate()}
            ></eox-layercontrol-layer-legend>
          `)}
      </div>
      <div slot="remove-icon">${this._removeButton(e.remove)}</div>
      <div slot="sort-icon">${this._sortButton(e.sort)}</div>
    `;#t=!1;render(){let e=Wa(this.tools,this.layer),t=Ga(this.tools,this.layer),n=e?.length,r=t?.length;return a`
      <style>
        ${this.#n}
        ${!this.unstyled&&this.#r}
      </style>
      ${m(n+r>0,()=>a`
          ${m(n!==1||r!==0,()=>a`
              <details
                class="tools"
                .open=${_(this.open)}
                @toggle=${e=>{if(this.open=e.target.open,this.#t){this.#t=!1;let t=pe(this,`eox-layercontrol`)||this;ae(t,`toggle:tools`,{layer:this.layer?.get(`id`)||this.layer?.get(`name`),open:this.open},e)}}}
              >
                <summary
                  @click=${()=>{this.#t=!0}}
                ></summary>
                <eox-layercontrol-tools-items
                  class="${this.toolsAsList?`tools-list`:`tools-tab`}"
                  .noShadow=${!1}
                  .actions=${e}
                  .tabs=${t}
                  .unstyled=${this.unstyled}
                  .toolsAsList=${this.toolsAsList}
                >
                  <!-- Rendering tabs and content -->
                  ${v(t,e=>this._button(e,Ua()[e]))}
                  <!-- Including default tools -->
                  ${this._getDefaultTools(Ua())}
                </eox-layercontrol-tools-items>
              </details>
            `)}
        `)}
    `}#n=``;#r=`
    ${this.embedded?``:Ce}
    .drag-handle {
      -webkit-user-drag: element;
      user-select: none;
    }
    .single-action-container,
    details.tools {
      position: relative;
    }
    .single-action {
      position: relative;
    }
    details.tools summary button {
      pointer-events: none;
    }
    .single-action,
    details.tools summary {
      position: absolute;
      right: 1.5rem;
      top: -32px;
      height: 24px;
      cursor: pointer;
      display: var(--layer-tools-button-visibility);
    }
    .single-action,
    details.tools summary {
      transition: opacity .2s;
    }
    .single-action,
    details.tools summary {
      opacity: .5;
    }
    .single-action:hover,
    details.tools summary:hover {
      opacity: 1;
    }
    [slot=info-content],
    [slot=opacity-content],
    [slot=config-content],
    [slot=datetime-content],
    [slot=legend-content] {
      padding: 6px 0;
    }
    [slot=info-content] * {
      max-width: 100%;
    }
    /*eox-layercontrol-layerconfig {
      border: 1px solid var(--outline-variant);
      padding: .5rem !important;
      display: block;
    }*/
    :host {
      display: block;
      margin-block: var(--padding-vertical) !important;
    }
    details[open] eox-layercontrol-tools-items {
      display: block;
    }
  `},customElements.define(`eox-layercontrol-layer-tools`,yo)})))()}var xo;function So(){return(So=e((()=>{Q(),ve(),Pe(),xo=e=>{let t=()=>{let t=Ca(e.layer,e.map,e.showLayerZoomState),n=!1;!t&&e.currLayerVisibilityBasedOnZoom?(e.currLayerVisibilityBasedOnZoom=!1,n=!0):t&&!e.currLayerVisibilityBasedOnZoom&&(e.currLayerVisibilityBasedOnZoom=!0,n=!0),n&&(e.requestUpdate(),ge(e,`change:resolution`,{bubbles:!0,composed:!1,activity:!1}))},n,r=()=>{n&&Ne(n),n=void 0,e.map&&Ta(e.layer,e.showLayerZoomState)&&(n=e.map.getView().on(`change:resolution`,t)),e.map&&t()};r();let i=e.map?.on?.(`change:view`,r),a=e.layer?.on?.(`propertychange`,t=>{let n=t;(n.key===`layerDatetime`||n.key===`layerConfig`||n.key===`timeControlValues`)&&e.requestUpdate()});return()=>{n&&Ne(n),i&&Ne(i),a&&Ne(a)}}})))()}var Co;function wo(){return(wo=e((()=>{Co=(e,t)=>{let n=t.layer;if(n.setVisible(e.target.checked),t.toolsAutoExpand){let n=t.renderRoot.querySelector(`eox-layercontrol-layer-tools`);n&&(n.open=e.target.checked)}e.target.checked&&n.get(`layerControlExclusive`)&&t.closest(`${t.globallyExclusiveLayers?`.layers`:`eox-layercontrol-layer-list`} > ul`).querySelectorAll(`eox-layercontrol-layer`).forEach(e=>{if(e.layer!==n&&e.layer?.get(`layerControlExclusive`)){if(e.layer.setVisible(!1),e.toolsAutoExpand){let t=e.renderRoot.querySelector(`eox-layercontrol-layer-tools`);t&&(t.open=!1)}e.requestUpdate()}}),t.dispatchEvent(new CustomEvent(`changed`,{bubbles:!0,detail:n})),t.requestUpdate()}})))()}function To(){return(To=e((()=>{So(),wo()})))()}var Eo;function Do(){return(Do=e((()=>{u(),y(),bo(),To(),Ya(),Eo=class extends c{static properties={layer:{attribute:!1},layerType:{attribute:!1},map:{attribute:!1,state:!0},titleProperty:{attribute:`title-property`,type:String},showLayerZoomState:{attribute:`show-layer-zoom-state`,type:Boolean},tools:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean},globallyExclusiveLayers:{type:Boolean},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};currLayerVisibilityBasedOnZoom=!0;constructor(){super(),this.layer=null,this.layerType=void 0,this.map=null,this.titleProperty=`title`,this.showLayerZoomState=!1,this.tools=[],this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1,this.toolsAutoExpand=!1,this.globallyExclusiveLayers=!1,this.customEditorInterfaces=[],this.colormapRegistry=null}#e(e){return this.layer?.get(e)}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}#t;connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.#n()}disconnectedCallback(){this.#t?.(),this.#t=void 0,super.disconnectedCallback()}updated(e){this.isConnected&&(e.has(`layer`)||e.has(`map`)||e.has(`showLayerZoomState`))&&this.#n()}#n(){this.#t?.(),this.#t=xo(this)}#r(e){Co(e,this)}render(){let e=this.layer.getVisible(),t=e?`visible`:``,n=this.currLayerVisibilityBasedOnZoom?``:`zoom-state-invisible`,r=this.#e(`layerControlDisable`)?`disabled`:``,o=this.#e(`layerControlExclusive`)?`radio`:`checkbox`,s=Wa(this.tools,this.layer)?.length>0,c=Ga(this.tools,this.layer)?.length>0,l=document.querySelector(`eox-layercontrol-layer-tools`);return l&&Object.assign(l,{layer:this.layer,tools:this.tools,toolsAsList:this.toolsAsList}),a`
      <style>
        ${this.#i}
        ${!this.unstyled&&this.#a}
        
        /* Make sure the CSS variable is applied to the layer type icon */
        .small.grey-text {
          display: var(--layer-type-visibility);
        }
      </style>
      ${m(this.layer,()=>a`
          <!-- Render the layer -->
          <nav
            class="layer ${r} ${t} ${n} responsive tiny-space"
          >
            ${m(!this.unstyled,()=>{if(this.#e(`color`))return a`
                  <i class="small" style="color: ${this.#e(`color`)}">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <title>square-rounded</title>
                      <path
                        d="M8 3H16C18.76 3 21 5.24 21 8V16C21 18.76 18.76 21 16 21H8C5.24 21 3 18.76 3 16V8C3 5.24 5.24 3 8 3Z"
                      />
                    </svg>
                  </i>
                `;switch(this.layerType){case`group`:return a` <i class="small"> </i> `;case`draw`:return a`
                    <i class="small grey-text">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                      >
                        <title>vector-square-edit</title>
                        <path
                          d="M22.7 14.4L21.7 15.4L19.6 13.3L20.6 12.3C20.8 12.1 21.2 12.1 21.4 12.3L22.7 13.6C22.9 13.8 22.9 14.1 22.7 14.4M13 19.9L19.1 13.8L21.2 15.9L15.1 22H13V19.9M11 19.9V19.1L11.6 18.5L12.1 18H8V16H6V8H8V6H16V8H18V12.1L19.1 11L19.3 10.8C19.5 10.6 19.8 10.4 20.1 10.3V8H22.1V2H16.1V4H8V2H2V8H4V16H2V22H8V20L11 19.9M18 4H20V6H18V4M4 4H6V6H4V4M6 20H4V18H6V20Z"
                        />
                      </svg>
                    </i>
                  `;case`vector`:return a`
                    <i class="small grey-text">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                      >
                        <title>vector-polygon</title>
                        <path
                          d="M2,2V8H4.28L5.57,16H4V22H10V20.06L15,20.05V22H21V16H19.17L20,9H22V3H16V6.53L14.8,8H9.59L8,5.82V2M4,4H6V6H4M18,5H20V7H18M6.31,8H7.11L9,10.59V14H15V10.91L16.57,9H18L17.16,16H15V18.06H10V16H7.6M11,10H13V12H11M6,18H8V20H6M17,18H19V20H17"
                        />
                      </svg>
                    </i>
                  `;case`raster`:return a`
                    <i class="small grey-text">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                      >
                        <title>checkerboard</title>
                        <path
                          d="M2 2V22H22V2H2M20 12H16V16H20V20H16V16H12V20H8V16H4V12H8V8H4V4H8V8H12V4H16V8H20V12M16 8V12H12V8H16M12 12V16H8V12H12Z"
                        />
                      </svg>
                    </i>
                  `;default:return a` <i class="small grey-text"> </i> `}})}

            <!-- Layer title -->
            <div class="max truncate drag-handle ${r}">
              <span class="layertitle truncate"
                >${this.#e(this.titleProperty)}</span
              >
            </div>

            ${m(c&&!this.toolsAutoExpand,()=>a`
                <button
                  class="transparent square primary-text small action tools ${this.tools.length===1?this.tools[0]:`dots`}"
                  @click=${()=>{let e=this.renderRoot.querySelector(`eox-layercontrol-layer-tools`);e.open=!e.open}}
                >
                  <i class="small">
                    ${Ua()[this.tools.length>1?`dots`:this.tools[0]]}
                  </i>
                  <!--<span class="tooltip top" style="pointer-events: none">Tools</span>-->
                </button>
              `)}
            ${m(!c&&s,()=>this.tools[0]===`remove`?qa(this,Ua()[this.tools[0]]):Ja(this,Ua()[this.tools[0]],!1))}

            <!-- Input element for layer visibility -->
            <label
              class="${r} ${o} icon primary-text action visibility small"
            >
              <input
                type=${o}
                .checked=${_(e)}
                @click=${this.#r}
                disabled=${r||i}
              />
              <span>
                <i>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <title>eye-off-outline</title>
                    <path
                      d="M2,5.27L3.28,4L20,20.72L18.73,22L15.65,18.92C14.5,19.3 13.28,19.5 12,19.5C7,19.5 2.73,16.39 1,12C1.69,10.24 2.79,8.69 4.19,7.46L2,5.27M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9M12,4.5C17,4.5 21.27,7.61 23,12C22.18,14.08 20.79,15.88 19,17.19L17.58,15.76C18.94,14.82 20.06,13.54 20.82,12C19.17,8.64 15.76,6.5 12,6.5C10.91,6.5 9.84,6.68 8.84,7L7.3,5.47C8.74,4.85 10.33,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C12.69,17.5 13.37,17.43 14,17.29L11.72,15C10.29,14.85 9.15,13.71 9,12.28L5.6,8.87C4.61,9.72 3.78,10.78 3.18,12Z"
                    />
                  </svg>
                </i>
                <i>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <title>eye</title>
                    <path
                      d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"
                    />
                  </svg>
                </i>
              </span>
              <!--<span class="tooltip top" style="pointer-events: none">${e?`Hide`:`Show`}</span>-->
            </label>
          </nav>
        `)}

      <!-- Render layer tools -->
      ${m(c&&!l,()=>a`
          <eox-layercontrol-layer-tools
            .noShadow=${!1}
            .layer=${this.layer}
            .tools=${this.tools}
            .unstyled=${this.unstyled}
            .toolsAsList=${this.toolsAsList}
            .toolsAutoExpand=${this.toolsAutoExpand}
            .colormapRegistry=${this.colormapRegistry}
            .customEditorInterfaces=${this.customEditorInterfaces}
          ></eox-layercontrol-layer-tools>
        `)}
    `}#i=``;#a=`
    eox-layercontrol-layer {
      width: 100%;
      position: relative;
    }
    eox-layercontrol-layer nav {
      height: 32px;
      margin-block-start: 0 !important;
    }
    eox-layercontrol-layer > nav > .action.tools {
      display: var(--layer-tools-button-visibility);
    }
    eox-layercontrol-layer .action.tools.dots {
      transition: rotate 0s;
    }
    eox-layercontrol-layer:has(eox-layercontrol-layer-tools[open]) .action.tools.dots {
      transform: rotate(180deg);
    }
    eox-layercontrol-layer > nav > .action.visibility {
      padding: .3rem;
      transform: translateX(.3rem);
    }
    eox-layercontrol-layer > nav > .action.visibility span::after {
      border-radius: 0.25rem !important;
    }
    @media (pointer:fine) {
      eox-layercontrol-layer:not(:hover) > nav > .action {
        display: var(--layer-toggle-button-visibility);
      }
    }
    eox-layercontrol-layer nav:has(.action input[type=checkbox]:not(:checked)),
    eox-layercontrol-layer nav:has(.action input[type=radio]:not(:checked)),
    eox-layercontrol-layer:has(.action input[type=checkbox]:not(:checked)) eox-layercontrol-layer-tools,
    eox-layercontrol-layer:has(.action input[type=radio]:not(:checked)) eox-layercontrol-layer-tools,
    eox-layercontrol-layer-group:has(summary .action input[type=checkbox]:not(:checked)) eox-layercontrol-layer-list,
    eox-layercontrol-layer-group:has(summary .action input[type=radio]:not(:checked)) eox-layercontrol-layer-list,
    eox-layercontrol-layer-group:has(summary .action input[type=checkbox]:not(:checked)) .arrow-container,
    eox-layercontrol-layer-group:has(summary .action input[type=radio]:not(:checked)) .arrow-container,
    eox-layercontrol-layer-group:has(summary .action input[type=checkbox]:not(:checked)) eox-layercontrol-layer-tools,
    eox-layercontrol-layer-group:has(summary .action input[type=radio]:not(:checked)) eox-layercontrol-layer-tools {
      opacity: .5;
    }
    .tooltip {
      opacity: 1;
    }
    .layer input[type=checkbox],
    .layer input[type=radio] {
      display: var(--layer-input-visibility);
    }
    .layer.zoom-state-invisible {
      opacity: 0.5;
    }
    .layer {
      padding: var(--padding-vertical) 0;
      display: var(--layer-visibility);
      user-select: none;
    }
    .layertitle {
      display: var(--layer-title-visibility);
    }
    .drag-handle {
      -webkit-user-drag: element;
      user-select: none;
    }
    :is(.checkbox,.radio)>span:after {
      transition: none !important;
    }
  `},customElements.define(`eox-layercontrol-layer`,Eo)})))()}var Oo;function ko(){return(ko=e((()=>{u(),Q(),Do(),Fo(),Oo=class extends c{static properties={group:{attribute:!1},idProperty:{attribute:`id-property`},map:{attribute:!1,state:!0},titleProperty:{attribute:`title-property`,type:String},showLayerZoomState:{attribute:`show-layer-zoom-state`,type:Boolean},tools:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean},globallyExclusiveLayers:{type:Boolean},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};constructor(){super(),this.group=null,this.idProperty=`id`,this.map=null,this.titleProperty=`title`,this.showLayerZoomState=!1,this.tools=[],this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1,this.toolsAutoExpand=!1,this.globallyExclusiveLayers=!1,this.customEditorInterfaces=[],this.colormapRegistry=null}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}render(){let e=!!this.group?.get(`layerControlExpand`),t=Xa(this.group.getLayers())?.length;return a`
      <style>
        ${this.#e}
        ${!this.unstyled&&this.#t}
      </style>
      ${m(this.group,()=>a`
          <!-- Render the details element with the layer control -->
          <details
            class="max-width"
            open=${e||i}
            data-children-length=${t}
          >
            <summary class="square">
              ${m(t>0,()=>a`
                  <!-- Open/close arrow -->
                  <div class="arrow-container">
                    <i class="small">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                      >
                        <title>chevron-right</title>
                        <path
                          d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"
                        />
                      </svg>
                    </i>
                  </div>
                `)}

              <!-- Render the layer control within the summary -->
              <eox-layercontrol-layer
                .noShadow=${!0}
                .layer=${this.group}
                .map=${this.map}
                .titleProperty=${this.titleProperty}
                .showLayerZoomState=${this.showLayerZoomState}
                .layerType=${`group`}
                .tools=${this.tools}
                .unstyled=${this.unstyled}
                .toolsAsList=${this.toolsAsList}
                .globallyExclusiveLayers=${this.globallyExclusiveLayers}
                .toolsAutoExpand=${this.toolsAutoExpand}
                .colormapRegistry=${this.colormapRegistry}
                .customEditorInterfaces=${this.customEditorInterfaces}
                @changed=${()=>this.requestUpdate()}
              ></eox-layercontrol-layer>
            </summary>

            <!-- Render the list of layers within the details -->
            <eox-layercontrol-layer-list
              .noShadow=${this.noShadow}
              .idProperty=${this.idProperty}
              .layers=${this.group.getLayers()}
              .map=${this.map}
              .titleProperty=${this.titleProperty}
              .showLayerZoomState=${this.showLayerZoomState}
              .tools=${this.tools}
              .unstyled=${this.unstyled}
              .toolsAsList=${this.toolsAsList}
              .globallyExclusiveLayers=${this.globallyExclusiveLayers}
              .toolsAutoExpand=${this.toolsAutoExpand}
              .colormapRegistry=${this.colormapRegistry}
              .customEditorInterfaces=${this.customEditorInterfaces}
              @changed=${()=>this.requestUpdate()}
            ></eox-layercontrol-layer-list>
          </details>
        `)}
    `}#e=``;#t=`
    details > summary {
      min-block-size: 0rem;
      display: var(--layer-summary-visibility);
      user-select: none;
    }
    details .arrow-container > i {
      transition: transform 0.1s ease-in-out;
    }
    details[open] > summary > .arrow-container > i {
      transform: rotate(90deg);
    }
    .arrow-container {
      position: absolute;
      height: 32px;
      display: flex;
      align-items: center;
      left: calc(var(--padding));
      z-index: 1;
    }
    .list li ul.list > li .arrow-container {
      left: calc(var(--padding) + var(--list-padding) - .5rem);
    }
  `},customElements.define(`eox-layercontrol-layer-group`,Oo)})))()}var Ao,jo;function Mo(){return(Mo=e((()=>{Q(),Ao=n(Gt(),1),jo=e=>{let{layers:t,idProperty:n,titleProperty:r,renderRoot:i}=e,a=(0,Ao.default)(()=>{e.requestUpdate(),e.dispatchEvent(new CustomEvent(`changed`,{bubbles:!0}))},50),o=()=>a();if(t&&(t.hasListener(`change:length`)&&t?.un(`change:length`,o),t.on(`change:length`,o),t)){let a=i.querySelector(`ul`);xa(t,n,r,e),_a(a,t,n,e)}}})))()}function No(){return(No=e((()=>{Mo()})))()}var Po;function Fo(){return(Fo=e((()=>{u(),Yt(),Q(),Do(),ko(),No(),Po=class extends c{static properties={idProperty:{attribute:`id-property`},layers:{attribute:!1},map:{attribute:!1,state:!0},titleProperty:{attribute:`title-property`,type:String},showLayerZoomState:{attribute:`show-layer-zoom-state`,type:Boolean},tools:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean},globallyExclusiveLayers:{type:Boolean},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};constructor(){super(),this.idProperty=`id`,this.layers=null,this.map=null,this.tools=void 0,this.titleProperty=`title`,this.showLayerZoomState=!1,this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1,this.toolsAutoExpand=!1,this.globallyExclusiveLayers=!1,this.customEditorInterfaces=[],this.colormapRegistry=null}firstUpdated(){jo(this)}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}render(){let e=this.layers?Xa(this.layers).reverse():[];return a`
      <style>
        ${this.#e}
        ${!this.unstyled&&this.#t}
      </style>
      <ul class="list no-space">
        ${m(this.layers,()=>a`
            ${qt(e,e=>e,e=>a`
                <li
                  data-layer="${String(e.get(this.idProperty)??``)}"
                  data-type="${Ea(e,this.map)}"
                  class="square"
                >
                  ${e.getLayers?a`
                          <eox-layercontrol-layer-group
                            .noShadow=${this.noShadow}
                            .group=${e}
                            .idProperty=${this.idProperty}
                            .map=${this.map}
                            .titleProperty=${this.titleProperty}
                            .showLayerZoomState=${this.showLayerZoomState}
                            .tools=${this.tools}
                            .unstyled=${this.unstyled}
                            .toolsAsList=${this.toolsAsList}
                            .globallyExclusiveLayers=${this.globallyExclusiveLayers}
                            .toolsAutoExpand=${this.toolsAutoExpand}
                            .colormapRegistry=${this.colormapRegistry}
                            .customEditorInterfaces=${this.customEditorInterfaces}
                            @changed=${()=>this.requestUpdate()}
                          >
                          </eox-layercontrol-layer-group>
                        `:a`
                          <eox-layercontrol-layer
                            .noShadow=${this.noShadow}
                            .layer=${e}
                            .layerType=${Ea(e,this.map)}
                            .map=${this.map}
                            .titleProperty=${this.titleProperty}
                            .showLayerZoomState=${this.showLayerZoomState}
                            .tools=${this.tools}
                            .unstyled=${this.unstyled}
                            .toolsAsList=${this.toolsAsList}
                            .globallyExclusiveLayers=${this.globallyExclusiveLayers}
                            .toolsAutoExpand=${this.toolsAutoExpand}
                            .colormapRegistry=${this.colormapRegistry}
                            .customEditorInterfaces=${this.customEditorInterfaces}
                            @changed=${()=>this.requestUpdate()}
                          ></eox-layercontrol-layer>
                        `}
                </li>
              `)}
          `)}
      </ul>
    `}#e=``;#t=`
    eox-layercontrol-layer-group {
      box-sizing: border-box;
      width: 100%;
    }
    eox-layercontrol-layer.sortable-chosen {
      background: #eeea !important;
    }
    eox-layercontrol-layer.sortable-drag {
      opacity: 0;
    }
    eox-layercontrol-layer.sortable-ghost {
    }
    eox-layercontrol-layer {
      padding: 0 var(--padding);
    }
    @media (pointer:fine) {
      eox-layercontrol-layer:not(:has(details[open])):hover {
        background-color: var(--item-hover-color);
      }
    }
    .list li ul.list > li eox-layercontrol-layer {
      padding-left: var(--list-padding);
    }
    .list li ul.list li ul.list > li eox-layercontrol-layer {
      padding-left: calc(var(--list-padding) * 2 - .5rem);
    }
    .list.no-space {
      margin-block: var(--padding-inline) !important;
    }
    .list.no-space li.square {
      padding: 0;
    }
  `},customElements.define(`eox-layercontrol-layer-list`,Po)})))()}var Io;function Lo(){return(Lo=e((()=>{Q(),Io=e=>{let t=e.querySelector(`select[name=optional]`),n=t?t.value:null,r=Sa(e.layers.getArray(),`layerControlOptional`,!0).find(t=>(t.get(e.idProperty)||t.ol_uid)===n);r?.set(`layerControlOptional`,!1),r?.setVisible(!0),e.dispatchEvent(new CustomEvent(`changed`,{bubbles:!0,detail:r})),e.renderRoot.parentNode.querySelectorAll(`eox-layercontrol-layer-list`).forEach(e=>e.requestUpdate()),e.requestUpdate()}})))()}function Ro(){return(Ro=e((()=>{Lo()})))()}var zo;function Bo(){return(Bo=e((()=>{u(),Q(),Ro(),zo=class extends c{static properties={idProperty:{attribute:`id-property`},layers:{attribute:!1},titleProperty:{attribute:`title-property`,type:String},unstyled:{type:Boolean},noShadow:{type:Boolean}};constructor(){super(),this.idProperty=`id`,this.layers=null,this.titleProperty=`title`,this.unstyled=!1,this.noShadow=!1}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}#e(){Io(this)}render(){let e=Sa(this.layers.getArray(),`layerControlOptional`,!0);return a`
      <nav class="bottom-padding large-padding">
        <div class="field suffix border small max">
          <!-- Dropdown select element -->
          <select
            name="optional"
            data-cy="optionalLayers"
            class="small-padding"
            style="font-size: small"
          >
            <!-- Default placeholder option -->
            <option disabled selected value>-- select --</option>

            <!-- Mapping through filtered layers list to generate dropdown options -->
            ${e.map(e=>{let t=e.get(this.idProperty)||e.ol_uid,n=e.get(this.titleProperty),r=`layer ${e.get(this.idProperty)}`;return a` <option value="${t}">${n||r}</option> `})}
          </select>

          <!-- Label for the dropdown -->
          <label for="optional">Optional layers</label>
        </div>

        <!-- Button to handle adding layers -->
        <button class="small" @click="${this.#e}">Add</button>
      </nav>
    `}},customElements.define(`eox-layercontrol-optional-list`,zo)})))()}var Vo;function Ho(){return(Ho=e((()=>{Vo=(e,t)=>{t.jsonInput=e.target.value,t.requestUpdate()}})))()}var Uo;function Wo(){return(Wo=e((()=>{Q(),ve(),Uo=e=>{let t=JSON.parse(`{"data":${dr(e.jsonInput)}}`);Array.isArray(t.data)?t.data.forEach(t=>{e.eoxMap.addOrUpdateLayer(t)}):e.eoxMap.addOrUpdateLayer(t.data),e.jsonInput=null;let n=pe(e,`eox-layercontrol`)||e;ae(n,`add:layer`,{layers:t.data}),e.requestUpdate()}})))()}var Go;function Ko(){return(Ko=e((()=>{Go=(e,t)=>{t.urlInput=e.target.value,t.requestUpdate()}})))()}async function qo(e){let t=e.urlInput;if(e.wmsCapabilities=null,e.searchLoad=!0,e.requestUpdate(),!t)return!1;if(cr(t)===`XYZ`)return{Name:t};try{e.wmsCapabilities=await or(t)}catch{}finally{e.searchLoad=!1,e.requestUpdate()}return!1}function Jo(){return(Jo=e((()=>{Q()})))()}var Yo;function Xo(){return(Xo=e((()=>{Q(),Yo=(e,t)=>{let{Name:n}=e,r=cr(t.urlInput)||`XYZ`,i={type:`Tile`,properties:{id:n,title:n},source:{type:r,url:t.urlInput,params:{LAYERS:n}}};t.jsonInput=JSON.stringify(i)}})))()}var Zo;function Qo(){return(Qo=e((()=>{Zo=(e,t)=>{t.open=e||null,t.urlInput=null,t.jsonInput=null,t.wmsCapabilities=null,t.requestUpdate()}})))()}function $o(){return($o=e((()=>{Ho(),Wo(),Ko(),Jo(),Xo(),Qo()})))()}var es;function ts(){return(ts=e((()=>{u(),Do(),ko(),Q(),$o(),es=class extends c{static properties={eoxMap:{attribute:!1,state:!0},unstyled:{type:Boolean},noShadow:{type:Boolean}};urlInput=null;jsonInput=null;open=null;searchLoad=!1;wmsCapabilities=null;constructor(){super(),this.eoxMap=null,this.unstyled=!1,this.noShadow=!1}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}#e(e){Go(e,this)}async#t(){let e=await qo(this);e&&this.#n(e)}#n(e){Yo(e,this),Uo(this)}#r(){Uo(this)}#i(e){Vo(e,this)}#a(e){Zo(e,this)}render(){let e={add:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <title>layers-plus</title>
        <path
          d="M17,14H19V17H22V19H19V22H17V19H14V17H17V14M11,16L2,9L11,2L20,9L11,16M11,18.54L12,17.75V18C12,18.71 12.12,19.39 12.35,20L11,21.07L2,14.07L3.62,12.81L11,18.54Z"
        />
      </svg>`,plus:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <title>plus</title>
        <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
      </svg>`,search:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <title>magnify</title>
        <path
          d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"
        />
      </svg>`},t=this.open?`open`:`close`,n=this.open===`url`,r=this.open===`json`,o=!lr(this.urlInput)||this.searchLoad?!0:i;return a`
      <style>
        ${this.#o}
      </style>
      <div class="eox-add-layer-main">
        <nav class="eox-add-layer-col">
          <!-- Tabbed interface for URL and JSON -->
          <div
            class="eox-add-layer-tab tabs min left-align ${t}"
          >
            <a
              @click=${()=>this.#a(`url`)}
              class="${n?`active`:``}"
            >
              URL
            </a>
            <a
              @click=${()=>this.#a(`json`)}
              class="${r?`active`:``}"
            >
              JSON
            </a>
          </div>

          <div class="max"></div>

          <!-- Button to toggle tabs -->
          <button
            class="add-icon transparent square primary-text small"
            @click=${()=>this.#a(this.open?null:`url`)}
          >
            ${this.unstyled?`Add Layer`:a`<i class="small primary-text">${e.add}</i>`}
          </button>
        </nav>
        <div class="eox-add ${t}" style="padding: 15px 0">
          ${n?a`
                <nav>
                  <!-- Input field for URL -->
                  <div class="eox-add-layer-col field border small responsive">
                    <input
                      type="text"
                      class="add-url"
                      placeholder="Add URL (WMS/XYZ)"
                      .value="${this.urlInput}"
                      @input=${this.#e}
                    />
                  </div>
                  <!-- Search button for URL -->
                  <button
                    class="search-icon"
                    disabled=${o}
                    @click=${this.#t}
                  >
                    ${this.unstyled?`Search`:a`<i class="small">${e.search}</i>`}
                  </button>
                </nav>

                <!-- Display layers for WMS capabilities -->
                ${this.wmsCapabilities?a`<ul class="search-lists">
                      ${this.wmsCapabilities.Capability.Layer.Layer.map(e=>{let t=e.Name;return a`
                            <li class="search-list">
                              ${t}
                              <!-- Button to add layer -->
                              <button
                                class="add-layer-icon icon"
                                @click=${()=>this.#n(e)}
                              >
                                ${this.unstyled?`+`:``}
                              </button>
                            </li>
                          `})}
                    </ul>`:i}
              `:a`
                <!-- Textarea for JSON input -->
                <div class="field small border no-margin">
                  <textarea
                    class="add-layer-input small"
                    style="overflow-wrap: break-word; font-family: monospace;"
                    placeholder="Please input a valid eox-map layer JSON."
                    @input=${this.#i}
                    .value=${this.jsonInput}
                  ></textarea>
                </div>

                <!-- Button to add JSON layer -->
                <button
                  class="add-layer-icon json-add-layer small square small-margin"
                  style="position: absolute; bottom: 15px; right: 0; z-index: 1;"
                  disabled=${!fr(this.jsonInput)||i}
                  @click=${this.#r}
                >
                  ${this.unstyled?`Add JSON`:a`<i class="small">${e.plus}</i>`}
                </button>
              `}
        </div>
      </div>
    `}#o=`
    .eox-add-layer-main .open {
      position: relative;
    }
    .eox-add-layer-main .close {
      display: none;
    }
    .field.small > :is(input, textarea, select) {
      font-size: 0.75rem;
    }
  `},customElements.define(`eox-layercontrol-add-layers`,es)})))()}var ns;function rs(){return(rs=e((()=>{ns=(e,t)=>{t.requestUpdate(),e.target.tagName===`EOX-LAYERCONTROL-LAYER-TOOLS`&&t.renderRoot.querySelector(`eox-layercontrol-optional-list`)?.requestUpdate()}})))()}var is;function as(){return(as=e((()=>{Se(),is=e=>{let t=Te(e.for);return t&&t.map!==e.map&&(e.map=t.map),t}})))()}var os;function ss(){return(ss=e((()=>{u(),Fo(),Bo(),ts(),Q(),as(),rs(),be(),xe(),ve(),Ma(),we(),os=class extends c{static properties={for:{type:String},idProperty:{attribute:`id-property`},map:{attribute:!1,state:!0},titleProperty:{attribute:`title-property`,type:String},showLayerZoomState:{attribute:`show-layer-zoom-state`,type:Boolean},tools:{type:Array},addExternalLayers:{attribute:`add-external-layers`,type:Boolean},unstyled:{type:Boolean},styleOverride:{type:String},toolsAsList:{type:Boolean},globallyExclusiveLayers:{attribute:`globally-exclusive-layers`,type:Boolean},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{type:Array}};#e;constructor(){super(),this.for=`eox-map`,this.idProperty=`id`,this.map=null,this.titleProperty=`title`,this.showLayerZoomState=!1,this.tools=[`info`,`opacity`,`datetime`,`config`,`remove`,`sort`],this.addExternalLayers=!1,this.unstyled=!1,this.styleOverride=``,this.toolsAsList=!1,this.globallyExclusiveLayers=!1,this.toolsAutoExpand=!1,this.customEditorInterfaces=[],this.colormapRegistry=null}firstUpdated(){this.eoxMap=is(this)}updated(e){e.has(`for`)&&(this.eoxMap=is(this))}get eoxMap(){return this.#e}set eoxMap(e){let t=this.#e;this.#e=e,this.requestUpdate(`eoxMap`,t)}#t(e){ns(e,this);let t=!(!e.detail||`activity`in e.detail&&e.detail.activity===!1);ge(this,`layerchange`,{detail:e.detail,activity:t,action:`layerchange`})}#n(e){ge(this,`layerConfig:change`,{detail:e.detail,activity:e.detail?.isUser!==!1,action:`layerConfig:change`})}render(){let e=this.map?.getLayers().getArray(),t=e&&Sa(e,`layerControlOptional`,!0)?.length>0;return a`
      <style>
        ${!this.unstyled&&this.#r}
        ${this.styleOverride}
      </style>

      <span class="layerstitle">
        <slot name="layerstitle"
          ><p><strong>Layers</strong></p></slot
        >
      </span>

      <!-- Conditional rendering of add layers component -->
      ${m(this.addExternalLayers&&this.#e?.addOrUpdateLayer,()=>a`
          <eox-layercontrol-add-layers
            .noShadow=${!0}
            .eoxMap=${this.#e}
            .unstyled=${this.unstyled}
          ></eox-layercontrol-add-layers>
        `)}

      <!-- Conditional rendering of layer list component -->
      ${m(this.map,()=>a`
          <eox-layercontrol-layer-list
            .noShadow=${!0}
            class="layers"
            .idProperty=${this.idProperty}
            .layers=${this.map.getLayers()}
            .map=${this.map}
            .titleProperty=${this.titleProperty}
            .showLayerZoomState=${this.showLayerZoomState}
            .tools=${this.tools}
            .unstyled=${this.unstyled}
            .toolsAsList=${this.toolsAsList}
            .globallyExclusiveLayers=${this.globallyExclusiveLayers}
            .toolsAutoExpand=${this.toolsAutoExpand}
            .colormapRegistry=${this.colormapRegistry}
            .customEditorInterfaces=${this.customEditorInterfaces}
            @changed=${this.#t}
            @datetime:updated=${e=>$a(e,this,e.isUser===!0)}
            @layerConfig:change=${this.#n}
          ></eox-layercontrol-layer-list>
        `)}

      <!-- Conditional rendering of optional list component -->
      ${m(t,()=>a`
          <eox-layercontrol-optional-list
            .noShadow=${!0}
            .idProperty=${this.idProperty}
            .layers=${this.map.getLayers()}
            .titleProperty=${this.titleProperty}
            @changed=${()=>this.requestUpdate()}
          ></eox-layercontrol-optional-list>
        `)}
    `}#r=`
    ${Ce}
    :host, :root {
      --padding: 0.5rem;
      --padding-vertical: .2rem;
      --list-padding: 2rem;
      --layer-input-visibility: flex;
      --layer-summary-visibility: flex;
      --layer-type-visibility: block;
      --layer-title-visibility: inline;
      --layer-visibility: flex;
      --layer-tools-button-visibility: flex;
      --layer-toggle-button-visibility: none;

      --primary-color: var(--primary);
      --secondary-color: var(--secondary);
      --item-color: color-mix(
        in srgb,
        var(--primary-color) 10%,
        transparent
      );
      --item-hover-color: color-mix(
        in srgb,
        var(--surface) 80%,
        transparent
      );

      display: flex;
      flex-direction: column;
      --background-color: var(--eox-background-color, transparent);
      background-color: var(--background-color, transparent);
    }
    
    .layerstitle {
      display: block;
      padding-left: var(--padding);
      padding-right: var(--padding);
    }
    select {
      background-color: var(--background-color);
    }
    summary > * {
      pointer-events: all !important;
    }
  `},customElements.define(`eox-layercontrol`,os)})))()}function cs(e){let t=us[e];if(t)return t;t=us[e]=[];for(let e=0;e<128;e++){let n=String.fromCharCode(e);t.push(n)}for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t[r]=`%`+(`0`+r.toString(16).toUpperCase()).slice(-2)}return t}function ls(e,t){typeof t!=`string`&&(t=ls.defaultChars);let n=cs(t);return e.replace(/(%[a-f0-9]{2})+/gi,function(e){let t=``;for(let r=0,i=e.length;r<i;r+=3){let a=parseInt(e.slice(r+1,r+3),16);if(a<128)t+=n[a];else{if((a&224)==192&&r+3<i){let n=parseInt(e.slice(r+4,r+6),16);if((n&192)==128){let e=a<<6&1984|n&63;t+=e<128?`��`:String.fromCharCode(e),r+=3;continue}}if((a&240)==224&&r+6<i){let n=parseInt(e.slice(r+4,r+6),16),i=parseInt(e.slice(r+7,r+9),16);if((n&192)==128&&(i&192)==128){let e=a<<12&61440|n<<6&4032|i&63;t+=e<2048||e>=55296&&e<=57343?`���`:String.fromCharCode(e),r+=6;continue}}if((a&248)==240&&r+9<i){let n=parseInt(e.slice(r+4,r+6),16),i=parseInt(e.slice(r+7,r+9),16),o=parseInt(e.slice(r+10,r+12),16);if((n&192)==128&&(i&192)==128&&(o&192)==128){let e=a<<18&1835008|n<<12&258048|i<<6&4032|o&63;e<65536||e>1114111?t+=`����`:(e-=65536,t+=String.fromCharCode(55296+(e>>10),56320+(e&1023))),r+=9;continue}}t+=`�`}}return t})}var us;function ds(){return(ds=e((()=>{us={},ls.defaultChars=`;/?:@&=+$,#`,ls.componentChars=``})))()}function fs(e){let t=ms[e];if(t)return t;t=ms[e]=[];for(let e=0;e<128;e++){let n=String.fromCharCode(e);/^[0-9a-z]$/i.test(n)?t.push(n):t.push(`%`+(`0`+e.toString(16).toUpperCase()).slice(-2))}for(let n=0;n<e.length;n++)t[e.charCodeAt(n)]=e[n];return t}function ps(e,t,n){typeof t!=`string`&&(n=t,t=ps.defaultChars),n===void 0&&(n=!0);let r=fs(t),i=``;for(let t=0,a=e.length;t<a;t++){let o=e.charCodeAt(t);if(n&&o===37&&t+2<a&&/^[0-9a-f]{2}$/i.test(e.slice(t+1,t+3)))i+=e.slice(t,t+3),t+=2;else if(o<128)i+=r[o];else if(o>=55296&&o<=57343){if(o>=55296&&o<=56319&&t+1<a){let n=e.charCodeAt(t+1);if(n>=56320&&n<=57343){i+=encodeURIComponent(e[t]+e[t+1]),t++;continue}}i+=`%EF%BF%BD`}else i+=encodeURIComponent(e[t])}return i}var ms;function hs(){return(hs=e((()=>{ms={},ps.defaultChars=`;/?:@&=+$,-_.!~*'()#`,ps.componentChars=`-_.!~*'()`})))()}function gs(e){let t=``;return t+=e.protocol||``,t+=e.slashes?`//`:``,t+=e.auth?e.auth+`@`:``,e.hostname&&e.hostname.indexOf(`:`)!==-1?t+=`[`+e.hostname+`]`:t+=e.hostname||``,t+=e.port?`:`+e.port:``,t+=e.pathname||``,t+=e.search||``,t+=e.hash||``}function _s(){return(_s=e((()=>{})))()}function vs(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}function ys(e,t){if(e&&e instanceof vs)return e;let n=new vs;return n.parse(e,t),n}var bs,xs,Ss,Cs,ws,Ts,Es,Ds,Os,ks,As,js;function Ms(){return(Ms=e((()=>{bs=/^([a-z0-9.+-]+:)/i,xs=/:[0-9]*$/,Ss=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,Cs=[`{`,`}`,`|`,`\\`,`^`,"`",`<`,`>`,`"`,"`",` `,`\r`,`
`,`	`],ws=[`'`].concat(Cs),Ts=[`%`,`/`,`?`,`;`,`#`].concat(ws),Es=[`/`,`?`,`#`],Ds=255,Os=/^[+a-z0-9A-Z_-]{0,63}$/,ks=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,As={javascript:!0,"javascript:":!0},js={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0},vs.prototype.parse=function(e,t){let n,r,i,a=e;if(a=a.trim(),!t&&e.split(`#`).length===1){let e=Ss.exec(a);if(e)return this.pathname=e[1],e[2]&&(this.search=e[2]),this}let o=bs.exec(a);if(o&&(o=o[0],n=o.toLowerCase(),this.protocol=o,a=a.substr(o.length)),(t||o||a.match(/^\/\/[^@\/]+@[^@\/]+/))&&(i=a.substr(0,2)===`//`,i&&!(o&&As[o])&&(a=a.substr(2),this.slashes=!0)),!As[o]&&(i||o&&!js[o])){let e=-1;for(let t=0;t<Es.length;t++)r=a.indexOf(Es[t]),r!==-1&&(e===-1||r<e)&&(e=r);let t,n;n=e===-1?a.lastIndexOf(`@`):a.lastIndexOf(`@`,e),n!==-1&&(t=a.slice(0,n),a=a.slice(n+1),this.auth=t),e=-1;for(let t=0;t<Ts.length;t++)r=a.indexOf(Ts[t]),r!==-1&&(e===-1||r<e)&&(e=r);e===-1&&(e=a.length),a[e-1]===`:`&&e--;let i=a.slice(0,e);a=a.slice(e),this.parseHost(i),this.hostname=this.hostname||``;let o=this.hostname[0]===`[`&&this.hostname[this.hostname.length-1]===`]`;if(!o){let e=this.hostname.split(/\./);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n&&!n.match(Os)){let r=``;for(let e=0,t=n.length;e<t;e++)n.charCodeAt(e)>127?r+=`x`:r+=n[e];if(!r.match(Os)){let r=e.slice(0,t),i=e.slice(t+1),o=n.match(ks);o&&(r.push(o[1]),i.unshift(o[2])),i.length&&(a=i.join(`.`)+a),this.hostname=r.join(`.`);break}}}}this.hostname.length>Ds&&(this.hostname=``),o&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}let s=a.indexOf(`#`);s!==-1&&(this.hash=a.substr(s),a=a.slice(0,s));let c=a.indexOf(`?`);return c!==-1&&(this.search=a.substr(c),a=a.slice(0,c)),a&&(this.pathname=a),js[n]&&this.hostname&&!this.pathname&&(this.pathname=``),this},vs.prototype.parseHost=function(e){let t=xs.exec(e);t&&(t=t[0],t!==`:`&&(this.port=t.substr(1)),e=e.substr(0,e.length-t.length)),e&&(this.hostname=e)}})))()}var Ns=t({decode:()=>ls,encode:()=>ps,format:()=>gs,parse:()=>ys});function Ps(){return(Ps=e((()=>{ds(),hs(),Ms()})))()}function Fs(e){throw RangeError(Zs[e])}function Is(e,t){let n=[],r=e.length;for(;r--;)n[r]=t(e[r]);return n}function Ls(e,t){let n=e.split(`@`),r=``;n.length>1&&(r=n[0]+`@`,e=n[1]),e=e.replace(Xs,`.`);let i=Is(e.split(`.`),t).join(`.`);return r+i}function Rs(e){let t=[],n=0,r=e.length;for(;n<r;){let i=e.charCodeAt(n++);if(i>=55296&&i<=56319&&n<r){let r=e.charCodeAt(n++);(r&64512)==56320?t.push(((i&1023)<<10)+(r&1023)+65536):(t.push(i),n--)}else t.push(i)}return t}var zs,Bs,Vs,Hs,Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs,Qs,$,$s,ec,tc,nc,rc,ic,ac,oc,sc,cc;function lc(){return(lc=e((()=>{zs=0x7fffffff,Bs=36,Vs=1,Hs=26,Us=38,Ws=700,Gs=72,Ks=128,qs=`-`,Js=/^xn--/,Ys=/[^\0-\x7F]/,Xs=/[\x2E\u3002\uFF0E\uFF61]/g,Zs={overflow:`Overflow: input needs wider integers to process`,"not-basic":`Illegal input >= 0x80 (not a basic code point)`,"invalid-input":`Invalid input`},Qs=35,$=Math.floor,$s=String.fromCharCode,ec=e=>String.fromCodePoint(...e),tc=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:Bs},nc=function(e,t){return e+22+75*(e<26)-((t!=0)<<5)},rc=function(e,t,n){let r=0;for(e=n?$(e/Ws):e>>1,e+=$(e/t);e>455;r+=Bs)e=$(e/Qs);return $(r+36*e/(e+Us))},ic=function(e){let t=[],n=e.length,r=0,i=Ks,a=Gs,o=e.lastIndexOf(qs);o<0&&(o=0);for(let n=0;n<o;++n)e.charCodeAt(n)>=128&&Fs(`not-basic`),t.push(e.charCodeAt(n));for(let s=o>0?o+1:0;s<n;){let o=r;for(let t=1,i=Bs;;i+=Bs){s>=n&&Fs(`invalid-input`);let o=tc(e.charCodeAt(s++));o>=Bs&&Fs(`invalid-input`),o>$((zs-r)/t)&&Fs(`overflow`),r+=o*t;let c=i<=a?Vs:i>=a+Hs?Hs:i-a;if(o<c)break;let l=Bs-c;t>$(zs/l)&&Fs(`overflow`),t*=l}let c=t.length+1;a=rc(r-o,c,o==0),$(r/c)>zs-i&&Fs(`overflow`),i+=$(r/c),r%=c,t.splice(r++,0,i)}return String.fromCodePoint(...t)},ac=function(e){let t=[];e=Rs(e);let n=e.length,r=Ks,i=0,a=Gs;for(let n of e)n<128&&t.push($s(n));let o=t.length,s=o;for(o&&t.push(qs);s<n;){let n=zs;for(let t of e)t>=r&&t<n&&(n=t);let c=s+1;n-r>$((zs-i)/c)&&Fs(`overflow`),i+=(n-r)*c,r=n;for(let n of e)if(n<r&&++i>zs&&Fs(`overflow`),n===r){let e=i;for(let n=Bs;;n+=Bs){let r=n<=a?Vs:n>=a+Hs?Hs:n-a;if(e<r)break;let i=e-r,o=Bs-r;t.push($s(nc(r+i%o,0))),e=$(i/o)}t.push($s(nc(e,0))),a=rc(i,c,s===o),i=0,++s}++i,++r}return t.join(``)},oc=function(e){return Ls(e,function(e){return Js.test(e)?ic(e.slice(4).toLowerCase()):e})},sc=function(e){return Ls(e,function(e){return Ys.test(e)?`xn--`+ac(e):e})},cc={version:`2.3.1`,ucs2:{decode:Rs,encode:ec},decode:ic,encode:ac,toASCII:sc,toUnicode:oc}})))()}export{Gt as _,Ms as a,_s as c,ls as d,ds as f,Jt as g,qt as h,Ns as i,ps as l,Yt as m,cc as n,ys as o,ss as p,Ps as r,gs as s,lc as t,hs as u,Wt as v};