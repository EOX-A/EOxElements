import{n as e,o as t,r as n,t as r}from"./rolldown-runtime-BCiCTKAo.js";import{a as i,d as a,h as o,l as s,n as c,o as l,t as u}from"./lit-Dt0tyVZI.js";import{_ as d,g as f,h as p,l as m,m as h,p as g,r as _,s as v,t as y,u as b}from"./live-BIGw3yiJ.js";import{Aa as x,Da as S,Ea as ee,Fa as te,Ga as C,Ja as w,Ka as ne,Ma as re,Mi as ie,Na as ae,Ni as oe,Oa as se,Pa as ce,Qa as le,Xa as ue,Za as de,_a as fe,ba as pe,da as me,ga as he,ha as ge,io as _e,ja as ve,ka as ye,la as be,ma as xe,na as Se,no as Ce,oa as we,pa as Te,qa as Ee,ra as De,ro as Oe,sa as ke,to as Ae,ua as je}from"./helpers-C6UXVrlw.js";import{a as Me,i as Ne,n as Pe,o as Fe,r as Ie,t as Le}from"./getElement-DP3A-j6r.js";import{i as Re,n as ze,r as Be,t as Ve}from"./directive-CG6En_zo.js";import{A as He,S as Ue,g as We,j as Ge,k as Ke}from"./proj4-D_0blAz-.js";import{Mn as qe,Pn as Je,Qt as Ye,Zt as Xe}from"./DataTile-DmMgQ_J8.js";import{_ as Ze,m as Qe}from"./main-C0UDBic5.js";var $e;function et(){return(et=e((()=>{s(),Be(),g(),$e=Ve(class extends ze{constructor(){super(...arguments),this.key=i}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(h(e),this.key=t),n}})})))()}function tt(){return(tt=e((()=>{et()})))()}var nt;function rt(){return(rt=e((()=>{nt=e=>{e.hoverInteraction=e.eoxMap.selectInteractions.SelectLayerHoverInteraction,e.clickInteraction=e.eoxMap.selectInteractions.SelectLayerClickInteraction;let t=()=>{e.requestUpdate()};e.hoverInteraction.selectStyleLayer.on(`change`,t),e.clickInteraction.selectStyleLayer.on(`change`,t)}})))()}var it;function at(){return(at=e((()=>{it=(e,t,n)=>{if(e.clickId===t)return;let r=n?[]:[t];e.hoverInteraction.highlightById(r)}})))()}var ot;function st(){return(st=e((()=>{ot=(e,t,n)=>{e.stopPropagation();let r=Number(e.target.getAttribute(`index`)),i=t.drawLayer.getSource().getFeatures()[r];t.drawLayer.getSource().removeFeature(i),t.drawnFeatures.splice(r,1),n.emitDrawnFeatures(!0),t.requestUpdate()}})))()}var ct,lt;function ut(){return(ut=e((()=>{ct={duration:750,padding:[20,20,20,20]},lt={type:`FeatureCollection`,features:[]}})))()}var dt;function ft(){return(ft=e((()=>{ut(),dt=(e,t)=>{let{clickId:n,drawLayer:r,olMap:i,clickInteraction:a}=t,o=a.getId(e);if(n===o){let e=r.getSource().getExtent();i.getView().fit(e,ct),a.highlightById([])}else{let n=t.eoxMap.projection||`EPSG:3857`,r=t.eoxDrawTools.projection,s=e.clone().getGeometry().transform(r,n).getExtent();a.highlightById([o]),i.getView().fit(s,ct)}t.requestUpdate()}})))()}var pt;function mt(){return(mt=e((()=>{u(),tt(),st(),rt(),at(),ft(),pt=class extends c{static properties={eoxDrawTools:{attribute:!1,state:!0},eoxMap:{attribute:!1,state:!0},olMap:{attribute:!1,state:!0},draw:{attribute:!1,state:!0},drawLayer:{attribute:!1,state:!0},drawnFeatures:{attribute:!1,state:!0,type:Array},featureName:{attribute:!1,state:!0,type:String},featureNameKey:{attribute:!1,state:!0,type:String},modify:{attribute:!1,state:!0},unstyled:{type:Boolean}};hoverInteraction;clickInteraction;hoverId;clickId;constructor(){super(),this.eoxDrawTools=null,this.eoxMap=null,this.olMap=null,this.draw=null,this.drawLayer=null,this.drawnFeatures=[],this.featureName=`Feature`,this.featureNameKey=null,this.modify=null,this.unstyled=!1}_handleDelete(e){ot(e,this,this.eoxDrawTools),this.dispatchEvent(new CustomEvent(`changed`,{bubbles:!0}))}_handleFeatureSelectAndDeselect(e){dt(e,this)}_handleHoverFeature(e,t=!1){it(this,e,t)}firstUpdated(){nt(this)}createRenderRoot(){return this}render(){this.hoverId=this.hoverInteraction?.selectedFids[0],this.clickId=this.clickInteraction?.selectedFids[0];let e=a`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>trash-can-outline</title>
      <path
        d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z"
      />
    </svg>`;return a`
      <ul class="list no-space">
        ${this.drawnFeatures.map((t,n)=>{let r=n+1,o=Object.values(this.eoxMap.selectInteractions)[0].getId(t),s=this.hoverId===o,c=this.clickId===o,l=s?`surface-container-low`:c?`fill`:i,u=this.featureNameKey?.split(`.`),d=t.get(this.featureNameKey)||u?.reduce((e,t)=>e?.[t],{...t.getProperties()})||`${this.featureName} ${r}`;return $e(r,a`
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
    `}},customElements.define(`eox-drawtools-list`,pt)})))()}var ht;function gt(){return(gt=e((()=>{ht=e=>{let{multipleFeatures:t,drawnFeatures:n,currentlyDrawing:r}=e;return{drawDisabled:!t&&n?.length>0||r,discardDisabled:!n?.length&&!r}}})))()}function _t(e){navigator.clipboard.writeText(e).then(function(){},function(e){console.error(`Could not copy text: `,e)})}var vt;function yt(){return(yt=e((()=>{De(),vt=(e,t)=>new Se().writeFeaturesObject(e,t)})))()}function bt(e){return typeof e==`string`?e:``}var xt;function St(){return(St=e((()=>{ke(),Je(),xt=class extends we{constructor(){super()}getType(){return`text`}readFeature(e,t){return this.readFeatureFromText(bt(e),this.adaptOptions(t))}readFeatureFromText(e,t){return qe()}readFeatures(e,t){return this.readFeaturesFromText(bt(e),this.adaptOptions(t))}readFeaturesFromText(e,t){return qe()}readGeometry(e,t){return this.readGeometryFromText(bt(e),this.adaptOptions(t))}readGeometryFromText(e,t){return qe()}readProjection(e){return this.readProjectionFromText(bt(e))}readProjectionFromText(e){return this.dataProjection}writeFeature(e,t){return this.writeFeatureText(e,this.adaptOptions(t))}writeFeatureText(e,t){return qe()}writeFeatures(e,t){return this.writeFeaturesText(e,this.adaptOptions(t))}writeFeaturesText(e,t){return qe()}writeGeometry(e,t){return this.writeGeometryText(e,this.adaptOptions(t))}writeGeometryText(e,t){return qe()}}})))()}function Ct(e){let t=e.getCoordinates();return t.length===0?``:t.join(` `)}function wt(e){let t=[],n=e.getPoints();for(let e=0,r=n.length;e<r;++e)t.push(`(`+Ct(n[e])+`)`);return t.join(`,`)}function Tt(e){let t=[],n=e.getGeometries();for(let e=0,r=n.length;e<r;++e)t.push(jt(n[e]));return t.join(`,`)}function Et(e){let t=e.getCoordinates(),n=[];for(let e=0,r=t.length;e<r;++e)n.push(t[e].join(` `));return n.join(`,`)}function Dt(e){let t=[],n=e.getLineStrings();for(let e=0,r=n.length;e<r;++e)t.push(`(`+Et(n[e])+`)`);return t.join(`,`)}function Ot(e){let t=[],n=e.getLinearRings();for(let e=0,r=n.length;e<r;++e)t.push(`(`+Et(n[e])+`)`);return t.join(`,`)}function kt(e){let t=[],n=e.getPolygons();for(let e=0,r=n.length;e<r;++e)t.push(`(`+Ot(n[e])+`)`);return t.join(`,`)}function At(e){let t=e.getLayout(),n=``;return(t===`XYZ`||t===`XYZM`)&&(n+=Pt),(t===`XYM`||t===`XYZM`)&&(n+=Ft),n}function jt(e){let t=e.getType(),n=Vt[t],r=n(e),i=Lt[t];if(typeof e.getFlatCoordinates==`function`){let t=At(e);t.length>0&&(i+=` `+t)}return r.length===0?i+` EMPTY`:i+`(`+r+`)`}var Mt,Nt,Pt,Ft,It,T,Lt,Rt,zt,Bt,Vt;function Ht(){return(Ht=e((()=>{te(),me(),ae(),ve(),S(),he(),ye(),pe(),Ue(),ke(),St(),Mt={POINT:se,LINESTRING:re,POLYGON:fe,MULTIPOINT:ee,MULTILINESTRING:x,MULTIPOLYGON:ge},Nt=`EMPTY`,Pt=`Z`,Ft=`M`,It=`ZM`,T={START:0,TEXT:1,LEFT_PAREN:2,RIGHT_PAREN:3,NUMBER:4,COMMA:5,EOF:6},Lt={Point:`POINT`,LineString:`LINESTRING`,Polygon:`POLYGON`,MultiPoint:`MULTIPOINT`,MultiLineString:`MULTILINESTRING`,MultiPolygon:`MULTIPOLYGON`,GeometryCollection:`GEOMETRYCOLLECTION`,Circle:`CIRCLE`},Rt=class{constructor(e){this.wkt=e,this.index_=-1}isAlpha_(e){return e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`}isNumeric_(e,t){return t=t!==void 0&&t,e>=`0`&&e<=`9`||e==`.`&&!t}isWhiteSpace_(e){return e==` `||e==`	`||e==`\r`||e==`
`}nextChar_(){return this.wkt.charAt(++this.index_)}nextToken(){let e=this.nextChar_(),t=this.index_,n=e,r;if(e==`(`)r=T.LEFT_PAREN;else if(e==`,`)r=T.COMMA;else if(e==`)`)r=T.RIGHT_PAREN;else if(this.isNumeric_(e)||e==`-`)r=T.NUMBER,n=this.readNumber_();else if(this.isAlpha_(e))r=T.TEXT,n=this.readText_();else if(this.isWhiteSpace_(e))return this.nextToken();else if(e===``)r=T.EOF;else throw Error(`Unexpected character: `+e);return{position:t,value:n,type:r}}readNumber_(){let e,t=this.index_,n=!1,r=!1;do e==`.`?n=!0:(e==`e`||e==`E`)&&(r=!0),e=this.nextChar_();while(this.isNumeric_(e,n)||!r&&(e==`e`||e==`E`)||r&&(e==`-`||e==`+`));return parseFloat(this.wkt.substring(t,this.index_--))}readText_(){let e,t=this.index_;do e=this.nextChar_();while(this.isAlpha_(e));return this.wkt.substring(t,this.index_--).toUpperCase()}},zt=class{constructor(e){this.lexer_=e,this.token_={position:0,type:T.START},this.layout_=`XY`}consume_(){this.token_=this.lexer_.nextToken()}isTokenType(e){return this.token_.type==e}match(e){let t=this.isTokenType(e);return t&&this.consume_(),t}parse(){return this.consume_(),this.parseGeometry_()}parseGeometryLayout_(){let e=`XY`,t=this.token_;if(this.isTokenType(T.TEXT)){let n=t.value;n===Pt?e=`XYZ`:n===Ft?e=`XYM`:n===It&&(e=`XYZM`),e!==`XY`&&this.consume_()}return e}parseGeometryCollectionText_(){if(this.match(T.LEFT_PAREN)){let e=[];do e.push(this.parseGeometry_());while(this.match(T.COMMA));if(this.match(T.RIGHT_PAREN))return e}throw Error(this.formatErrorMessage_())}parsePointText_(){if(this.match(T.LEFT_PAREN)){let e=this.parsePoint_();if(this.match(T.RIGHT_PAREN))return e}throw Error(this.formatErrorMessage_())}parseLineStringText_(){if(this.match(T.LEFT_PAREN)){let e=this.parsePointList_();if(this.match(T.RIGHT_PAREN))return e}throw Error(this.formatErrorMessage_())}parsePolygonText_(){if(this.match(T.LEFT_PAREN)){let e=this.parseLineStringTextList_();if(this.match(T.RIGHT_PAREN))return e}throw Error(this.formatErrorMessage_())}parseMultiPointText_(){if(this.match(T.LEFT_PAREN)){let e;if(e=this.token_.type==T.LEFT_PAREN?this.parsePointTextList_():this.parsePointList_(),this.match(T.RIGHT_PAREN))return e}throw Error(this.formatErrorMessage_())}parseMultiLineStringText_(){if(this.match(T.LEFT_PAREN)){let e=this.parseLineStringTextList_();if(this.match(T.RIGHT_PAREN))return e}throw Error(this.formatErrorMessage_())}parseMultiPolygonText_(){if(this.match(T.LEFT_PAREN)){let e=this.parsePolygonTextList_();if(this.match(T.RIGHT_PAREN))return e}throw Error(this.formatErrorMessage_())}parsePoint_(){let e=[],t=this.layout_.length;for(let n=0;n<t;++n){let t=this.token_;if(this.match(T.NUMBER))e.push(t.value);else break}if(e.length==t)return e;throw Error(this.formatErrorMessage_())}parsePointList_(){let e=[this.parsePoint_()];for(;this.match(T.COMMA);)e.push(this.parsePoint_());return e}parsePointTextList_(){let e=[this.parsePointText_()];for(;this.match(T.COMMA);)e.push(this.parsePointText_());return e}parseLineStringTextList_(){let e=[this.parseLineStringText_()];for(;this.match(T.COMMA);)e.push(this.parseLineStringText_());return e}parsePolygonTextList_(){let e=[this.parsePolygonText_()];for(;this.match(T.COMMA);)e.push(this.parsePolygonText_());return e}isEmptyGeometry_(){let e=this.isTokenType(T.TEXT)&&this.token_.value==Nt;return e&&this.consume_(),e}formatErrorMessage_(){return"Unexpected `"+this.token_.value+"` at position "+this.token_.position+" in `"+this.lexer_.wkt+"`"}parseGeometry_(){let e=this.token_;if(this.match(T.TEXT)){let t=e.value;this.layout_=this.parseGeometryLayout_();let n=this.isEmptyGeometry_();if(t==`GEOMETRYCOLLECTION`){if(n)return new je([]);let e=this.parseGeometryCollectionText_();return new je(e)}let r=Mt[t];if(!r)throw Error(`Invalid geometry type: `+t);let i;if(n)i=t==`POINT`?[NaN,NaN]:[];else switch(t){case`POINT`:i=this.parsePointText_();break;case`LINESTRING`:i=this.parseLineStringText_();break;case`POLYGON`:i=this.parsePolygonText_();break;case`MULTIPOINT`:i=this.parseMultiPointText_();break;case`MULTILINESTRING`:i=this.parseMultiLineStringText_();break;case`MULTIPOLYGON`:i=this.parseMultiPolygonText_()}return new r(i??[],this.layout_)}throw Error(this.formatErrorMessage_())}},Bt=class extends xt{constructor(e){super(),e||={},this.splitCollection_=e.splitCollection!==void 0&&e.splitCollection,this.dataProjection=We(e.dataProjection)??void 0,this.defaultFeatureProjection=We(e.featureProjection)??void 0}parse_(e){let t=new Rt(e);return new zt(t).parse()}readFeatureFromText(e,t){let n=this.readGeometryFromText(e,t),r=new ce;return r.setGeometry(n),r}readFeaturesFromText(e,t){let n=[],r=this.readGeometryFromText(e,t);n=this.splitCollection_&&r.getType()==`GeometryCollection`?r.getGeometriesArray():[r];let i=[];for(let e=0,t=n.length;e<t;++e){let t=new ce;t.setGeometry(n[e]),i.push(t)}return i}readGeometryFromText(e,t){let n=this.parse_(e);return be(n,!1,t)}writeFeatureText(e,t){let n=e.getGeometry();return n?this.writeGeometryText(n,t):``}writeFeaturesText(e,t){if(e.length==1)return this.writeFeatureText(e[0],t);let n=[];for(let t=0,r=e.length;t<r;++t){let r=e[t].getGeometry();r&&n.push(r)}let r=new je(n);return this.writeGeometryText(r,t)}writeGeometryText(e,t){return jt(be(e,!0,t))}},Vt={Point:Ct,LineString:Et,Polygon:Ot,MultiPoint:wt,MultiLineString:Dt,MultiPolygon:kt,GeometryCollection:Tt}})))()}var Ut;function Wt(){return(Wt=e((()=>{Ht(),Ut=(e,t)=>new Bt().writeFeatures(e,t)})))()}var Gt;function Kt(){return(Kt=e((()=>{u(),gt(),Gt=class extends c{static properties={multipleFeatures:{attribute:!1,type:Boolean},drawnFeatures:{attribute:!1,state:!0,type:Array},currentlyDrawing:{attribute:!1,state:!0,type:Boolean},drawFunc:{attribute:!1,type:Object},select:{type:Boolean},importFeatures:{attribute:`import-features`,type:Boolean},showEditor:{attribute:`show-editor`,type:Boolean},geoJSON:{attribute:`geo-json`,type:String},type:{attribute:`type`,type:String},unstyled:{type:Boolean}};#e=!0;#t=!0;constructor(){super(),this.multipleFeatures=!1,this.drawnFeatures=[],this.importFeatures=!1,this.showEditor=!1,this.currentlyDrawing=!1,this.drawFunc=null,this.geoJSON=``,this.type=`Polygon`,this.unstyled=!1,this.select=!1}updateButtonStates(){let{drawDisabled:e,discardDisabled:t}=ht(this);this.#e=e,this.#t=t}createRenderRoot(){return this}render(){this.updateButtonStates();let e=this.currentlyDrawing?`drawing`:`draw`,t={Polygon:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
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
              @click=${()=>_t(this.geoJSON)}
            >
              ${this.unstyled?`copy`:a`
                    <i class="tiny">${c}</i>
                    <span class="tooltip top">Copy</span>
                  `}
            </button>
          </div>
        `)}
    `}},customElements.define(`eox-drawtools-controller`,Gt)})))()}var qt;function Jt(){return(Jt=e((()=>{Me(),Ne(),Ie(),qt=`
  ${Fe}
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
`})))()}var Yt;function Xt(){return(Xt=e((()=>{Yt=(e,t=!1)=>{(()=>{if(e.emitDrawnFeatures(t),!e.multipleFeatures)e.draw?.setActive(!1),e.selectionEvents.removeSelectionEvent(),e.currentlyDrawing=!1;else if(e.continuous){if(!e.layerId)e.drawLayer.getSource().clear(),e.drawnFeatures=[];else{let t=e.drawLayer.getSource().getFeatures().at(-1);if(e.drawLayer.getSource().clear(),!t)return;e.drawLayer.getSource().addFeature(t),e.drawnFeatures=[t]}}})(),e.requestUpdate()}})))()}var Zt;function Qt(){return(Qt=e((()=>{Zt=e=>{e.drawLayer.set(`isDrawingEnabled`,!0),e.draw?.setActive(!0),e.selectionEvents.addSelectionEvent(),e.currentlyDrawing=!0,e.requestUpdate()}})))()}function $t(e,t,n){let r=e.findIndex(e=>e.properties.id===t);if(r!==-1)return e.splice(r,1,...n),e;for(let r of e)if(r.type===`Group`){let e=$t(r.layers,t,n);e?.length&&(r.layers=e)}return e}var en;function tn(){return(tn=e((()=>{en=(e,t,n)=>{if(!n||!t)return;let r=t.getLayerById(n),i=r?JSON.parse(JSON.stringify(r.get(`_jsonDefinition`))):null;if(!i){console.error(`Layer with id ${n} not found`);return}i.interactions=[{type:`select`,active:!1,options:{id:`SelectLayerHoverInteraction`,condition:`pointermove`,active:!1,style:e.featureStyles?.hover||{"fill-color":`rgba(0, 0, 0,0.0)`,"stroke-color":`#3399CC`,"stroke-width":2.5}}},{type:`select`,options:{id:`SelectLayerClickInteraction`,condition:`click`,multi:e.multipleFeatures,modify:e.allowModify,active:!1,style:e.featureStyles?.click||{"fill-color":`rgba(0, 0, 0,0.0)`,"stroke-color":`rgba(0, 0, 0,0.0)`}}}],t.addOrUpdateLayer(i),$t(t.layers,n,[i]);let a=e.draw;e.draw=t.selectInteractions.SelectLayerClickInteraction,a?.setActive(!1),t.selectInteractions.SelectLayerClickInteraction?.setActive(!1),t.selectInteractions.SelectLayerHoverInteraction?.setActive(!1)}})))()}var nn,rn;function an(){return(an=e((()=>{Ge(),nn=e=>{let t=e.getGeometry();if(!t)return;let n=``;if(t.getType()===`Polygon`||t.getType()===`MultiPolygon`){let e=Ke(t);n=e>1e6?(e/1e6).toFixed(2)+` km²`:e.toFixed(2)+` m²`}else if(t.getType()===`LineString`||t.getType()===`MultiLineString`){let e=He(t);n=e>1e3?(e/1e3).toFixed(2)+` km`:e.toFixed(2)+` m`}else if(t.getType()===`Circle`){let e=t.getRadius(),r=Math.PI*e**2;n=r>1e6?(r/1e6).toFixed(2)+` km²`:r.toFixed(2)+` m²`}n&&e.get(`measure`)!==n&&e.set(`measure`,n)},rn=e=>{let t=e.drawLayer.getSource();t.on(`addfeature`,e=>{let t=e.feature;t&&(nn(t),t.getGeometry().on(`change`,()=>nn(t)))}),t.getFeatures().forEach(e=>{nn(e),e.getGeometry().on(`change`,()=>nn(e))})}})))()}var on;function sn(){return(sn=e((()=>{Xt(),tn(),an(),Pe(),on=(e,t)=>{let n=Le(e.for),r=n.map,i=`0, 65, 112`;e.drawLayer=n.addOrUpdateLayer({zIndex:100,type:`Vector`,properties:{id:`drawLayer`,layerControlHide:!0,isDrawingEnabled:!1,multipleFeatures:t},source:{type:`Vector`},style:e.featureStyles?.layer||{"fill-color":`rgba(${i}, 0.1)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":2,"circle-radius":5,"circle-fill-color":`rgba(${i}, 1)`,...e.measure&&{"text-value":[`coalesce`,[`get`,`measure`],``],"text-fill-color":`rgba(${i}, 1)`,"text-stroke-color":`white`,"text-stroke-width":3,"text-font":`bold 14px sans-serif`,"text-overflow":!0}},interactions:[{type:`draw`,options:{active:!1,id:`drawInteraction`,type:e.type,modify:e.allowModify,stopClick:!0,style:e.featureStyles?.layer||{"fill-color":`rgba(${i}, 0.1)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":1,"stroke-line-dash":[7,3],"circle-radius":5,"circle-fill-color":`rgba(${i}, 1)`,...e.measure&&{"text-value":[`coalesce`,[`get`,`measure`],``],"text-fill-color":`rgba(${i}, 1)`,"text-stroke-color":`white`,"text-stroke-width":3,"text-font":`bold 14px sans-serif`,"text-overflow":!0}}}},...e.layerId?[]:[{type:`select`,options:{id:`SelectLayerHoverInteraction`,condition:`pointermove`,style:e.featureStyles?.hover||{"fill-color":`rgba(${i}, 0.2)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":2},tooltip:!1}},{type:`select`,options:{id:`SelectLayerClickInteraction`,condition:`click`,panIn:!0,style:e.featureStyles?.click||{"fill-color":`rgba(${i}, 0.2)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":2}}}]]}),e.draw=n.interactions.drawInteraction,e.modify=n.interactions.drawInteraction_modify,en(e,n,e.layerId),e.measure&&rn(e);let a=()=>e.onModifyEnd(),o=t=>{let n=!!t?.isUser;Yt(e,n)};return e.modify?.on(`modifyend`,a),e.measure&&e.draw&&typeof e.draw.on==`function`&&e.draw.on(`drawstart`,e=>{let t=e.feature;nn(t),t.getGeometry().on(`change`,()=>nn(t))}),n.addEventListener(`addfeatures`,o),{EoxMap:n,OlMap:r,reset:e=>{e.eoxMap&&e.drawLayer&&(e.drawLayer.getSource().clear(),e.eoxMap.map.removeLayer(e.drawLayer),e.modify?.un(`modifyend`,a),e.eoxMap.removeEventListener(`addfeatures`,o),e.layerId||(e.draw=null),e.modify=null)}}}})))()}var cn;function ln(){return(ln=e((()=>{cn=(e,t=!1)=>{e.drawnFeatures=[],e.draw?.setActive(!1),e.layerId&&e.selectionEvents.removeSelectionEvent(),e.drawLayer.getSource().clear(),e.geoJSON=null,e.emitDrawnFeatures(t),e.currentlyDrawing=!1,e.requestUpdate()}})))()}var un;function dn(){return(dn=e((()=>{yt(),Wt(),un=(e,t)=>{setTimeout(()=>{let n=e.drawLayer.getSource().getFeatures(),r=e.eoxMap.projection||`EPSG:3857`,i=e.projection,a=i?n.map(e=>{e=e.clone();let t=e.getGeometry().transform(r,i);return e.setGeometry(t),e}):n;e.setDrawnFeaturesInternal?e.setDrawnFeaturesInternal(a):e.drawnFeatures=a;let o;switch(e.format){case`geojson`:o=vt(e.drawnFeatures);break;case`wkt`:o=Ut(e.drawnFeatures);break;case`feature`:o=e.drawnFeatures;break;default:o=e.drawnFeatures}e.updateGeoJSON(),e.requestUpdate(),t(o)},0)}})))()}var fn;function pn(){return(pn=e((()=>{Te(),_e(),fn=e=>{let t=t=>{if(t?.detail.id!==`SelectLayerClickInteraction`||!t.detail.feature)return;typeof t.detail.feature.getGeometry().getCoordinates!=`function`&&(t.detail.feature=xe(t.detail.feature)),e.drawLayer.getSource().addFeature(t.detail.feature);let n=Ae(e.eoxMap,`addfeatures`,{detail:t.detail,activity:!1,action:`addfeatures`});n.isUser=!0};return{addSelectionEvent:()=>{e.layerId&&(e.eoxMap.selectInteractions.SelectLayerHoverInteraction?.setActive(!0),e.eoxMap.addEventListener(`select`,t))},removeSelectionEvent:()=>{let n=e.eoxMap.selectInteractions?.SelectLayerHoverInteraction;n&&(n.selectedFids=[],n?.setActive(!1)),e.eoxMap.removeEventListener(`select`,t)}}}})))()}function mn(e,t){t&&(e.discardDrawing(),e.selectionEvents.removeSelectionEvent(),e.draw=t.interactions.drawInteraction,t.selectInteractions.SelectLayerClickInteraction.remove(),t.selectInteractions.SelectLayerHoverInteraction.remove())}var hn;function gn(){return(gn=e((()=>{tn(),hn=(e,t,n,r)=>{t&&(n?(r&&n!==r&&mn(e,t),en(e,t,n)):!n&&r&&mn(e,t))}})))()}var _n;function vn(){return(vn=e((()=>{_n=e=>{e.currentlyDrawing&&(e.draw?.setActive(!1),e.currentlyDrawing=!1,e.requestUpdate())}})))()}var yn;function bn(){return(bn=e((()=>{vn(),yn=(e,t)=>{e.key===`Escape`&&_n(t)}})))()}function xn(e,t){let n=e.drawnFeatures.indexOf(t);n>-1&&Sn(e,n)}function Sn(e,t){if(t>-1&&t<e.drawnFeatures.length){let n=[...e.drawnFeatures];n.splice(t,1),e.drawnFeatures=n,e.emitDrawnFeatures()}}function Cn(e,t){function n(e){e.preventDefault(),e.stopPropagation()}function r(e){e.srcElement.style.opacity=`0.4`}function i(e){e.srcElement.style.opacity=`1`}[`dragenter`,`dragover`,`dragleave`,`drop`].forEach(e=>{t.addEventListener(e,n,!1),[`dragenter`,`dragover`].includes(e)?t.addEventListener(e,r,!1):t.addEventListener(e,i,!1)}),t.addEventListener(`drop`,t=>Tn(t,e),!1)}function wn(e){e.preventDefault(),e.stopPropagation()}function Tn(e,t){wn(e);let n;n=`dataTransfer`in e&&e.dataTransfer?e.dataTransfer.files:e.target&&`files`in e.target?e.target.files:[],Array.from(n).forEach(e=>En(e,t)),e.target&&`value`in e.target&&(e.target.value=``)}function En(e,t){let n=new FileReader;n.readAsText(e),n.onloadend=function(){typeof n.result==`string`&&t.handleFeatureChange(n.result,!1,!0,!0)}}var Dn;function On(){return(On=e((()=>{u(),_e(),mt(),Kt(),Jt(),Qt(),vn(),sn(),ln(),dn(),pn(),gn(),bn(),ut(),Dn=class extends c{static get properties(){return{allowModify:{attribute:`allow-modify`,type:Boolean},for:{type:String},currentlyDrawing:{attribute:!1,state:!0,type:Boolean},continuous:{type:Boolean},draw:{attribute:!1,state:!0},drawLayer:{attribute:!1,state:!0},drawnFeatures:{attribute:!1,state:!0,type:Array},featureName:{attribute:`feature-name`,type:String},featureNameKey:{attribute:`feature-name-key`,type:String},layerId:{attribute:`layer-id`,type:String},featureStyles:{type:Object},modify:{attribute:!1,state:!0},multipleFeatures:{attribute:`multiple-features`,type:Boolean},measure:{type:Boolean},importFeatures:{attribute:`import-features`,type:Boolean},showEditor:{attribute:`show-editor`,type:Boolean},showList:{attribute:`show-list`,type:Boolean},projection:{type:String},noShadow:{attribute:`no-shadow`,type:Boolean},format:{type:String},type:{type:String},unstyled:{type:Boolean}}}#e;#t;#n;#r;#i=!1;#a;#o=[];#s=e=>yn(e,this);constructor(){super(),this.allowModify=!1,this.for=`eox-map`,this.currentlyDrawing=!1,this.draw=null,this.drawLayer=null,this.layerId=``,this.featureName=`Feature`,this.featureNameKey=null,this.featureStyles=null,this.modify=null,this.multipleFeatures=!1,this.measure=!1,this.importFeatures=!1,this.showEditor=!1,this.showList=!1,this.projection=`EPSG:4326`,this.type=`Polygon`,this.selectionEvents=null,this.format=`feature`,this.unstyled=!1,this.noShadow=!1}set continuous(e){this.#a=e,e&&(this.multipleFeatures=!0)}get continuous(){return this.#a}setDrawnFeaturesInternal(e){this.#i=!0,this.drawnFeatures=e,this.#i=!1}set drawnFeatures(e){let t=this.#o;if(this.#o=e,this.drawLayer&&!this.#i){if(this.drawLayer.getSource().clear(),e?.length){let t=this.eoxMap?.projection||`EPSG:3857`,n=this.projection||`EPSG:4326`,r=e;t&&n&&t!==n&&(r=e.map(e=>{e=e.clone();let r=e.getGeometry().transform(n,t);return e.setGeometry(r),e})),this.drawLayer.getSource().addFeatures(r)}this.updateGeoJSON()}this.requestUpdate(`drawnFeatures`,t)}get drawnFeatures(){return this.#o}set layerId(e){hn(this,this.eoxMap,e,this.#r),this.#r=e}get layerId(){return this.#r}startDrawing(){Zt(this)}stopDrawing(){_n(this)}discardDrawing(e=!1){cn(this,e)}removeFeature(e){xn(this,e)}removeFeatureByIndex(e){Sn(this,e)}handleFeatureChange(e,t=!1,n=!0,r=!1,i){this.eoxMap.parseTextToFeature(e||JSON.stringify(lt),this.drawLayer,this.eoxMap,t,n,r,i)}handleFilesChange(e){Tn(e,this)}onModifyEnd(){this.emitDrawnFeatures(!0)}updateGeoJSON(){this.#n=JSON.stringify(this.eoxMap.parseFeature(this.drawnFeatures)||lt,void 0,2)}emitDrawnFeatures(e=!1){un(this,t=>{Ae(this,`drawupdate`,{detail:t,activity:e,action:`drawupdate`})})}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}updateLayer(){this.resetLayer&&this.resetLayer(this);let{EoxMap:e,OlMap:t,reset:n}=on(this,this.multipleFeatures);this.resetLayer=n,this.eoxMap=e,this.#t=t}firstUpdated(){this.updateLayer(),this.selectionEvents=fn(this),this.importFeatures&&Cn(this,this.eoxMap),this.drawnFeatures?.length>0?this.drawnFeatures=[...this.drawnFeatures]:this.updateGeoJSON(),this.requestUpdate()}updated(e){((t=>e.has(t)&&e.get(t)!==void 0)(`for`)||e.has(`type`)&&e.get(`type`)!==this.type||e.has(`measure`)&&e.get(`measure`)!==this.measure)&&(this.updateLayer(),this.currentlyDrawing=!1)}get eoxMap(){return this.#e}set eoxMap(e){let t=this.#e;this.#e=e,this.requestUpdate(`eoxMap`,t)}connectedCallback(){if(super.connectedCallback(),document.addEventListener(`keydown`,this.#s),this.drawLayer&&this.eoxMap){let{reset:e}=on(this,this.multipleFeatures);this.resetLayer=e}}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`keydown`,this.#s),this.resetLayer?.(this)}render(){return a`
      <style>
        :host { display: block; }
        ${!this.unstyled&&qt}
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
    `}},customElements.define(`eox-drawtools`,Dn)})))()}var kn=r(((e,t)=>{var n=NaN,r=/^\s+|\s+$/g,i=/^[-+]0x[0-9a-f]+$/i,a=/^0b[01]+$/i,o=/^0o[0-7]+$/i,s=parseInt,c=typeof global==`object`&&global&&global.Object===Object&&global,l=typeof self==`object`&&self&&self.Object===Object&&self,u=c||l||Function(`return this`)(),d=Object.prototype.toString,f=Math.max,p=Math.min,m=function(){return u.Date.now()};function h(e,t,n){var r,i,a,o,s,c,l=0,u=!1,d=!1,h=!0;if(typeof e!=`function`)throw TypeError(`Expected a function`);t=y(t)||0,g(n)&&(u=!!n.leading,d=`maxWait`in n,a=d?f(y(n.maxWait)||0,t):a,h=`trailing`in n?!!n.trailing:h);function _(t){var n=r,a=i;return r=i=void 0,l=t,o=e.apply(a,n),o}function v(e){return l=e,s=setTimeout(S,t),u?_(e):o}function b(e){var n=e-c,r=e-l,i=t-n;return d?p(i,a-r):i}function x(e){var n=e-c,r=e-l;return c===void 0||n>=t||n<0||d&&r>=a}function S(){var e=m();if(x(e))return ee(e);s=setTimeout(S,b(e))}function ee(e){return s=void 0,h&&r?_(e):(r=i=void 0,o)}function te(){s!==void 0&&clearTimeout(s),l=0,r=c=i=s=void 0}function C(){return s===void 0?o:ee(m())}function w(){var e=m(),n=x(e);if(r=arguments,i=this,c=e,n){if(s===void 0)return v(c);if(d)return s=setTimeout(S,t),_(c)}return s===void 0&&(s=setTimeout(S,t)),o}return w.cancel=te,w.flush=C,w}function g(e){var t=typeof e;return!!e&&(t==`object`||t==`function`)}function _(e){return!!e&&typeof e==`object`}function v(e){return typeof e==`symbol`||_(e)&&d.call(e)==`[object Symbol]`}function y(e){if(typeof e==`number`)return e;if(v(e))return n;if(g(e)){var t=typeof e.valueOf==`function`?e.valueOf():e;e=g(t)?t+``:t}if(typeof e!=`string`)return e===0?e:+e;e=e.replace(r,``);var c=a.test(e);return c||o.test(e)?s(e.slice(2),c?2:8):i.test(e)?n:+e}t.exports=h})),An,jn;function Mn(){return(Mn=e((()=>{s(),Be(),g(),An=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},jn=Ve(class extends ze{constructor(e){if(super(e),e.type!==Re.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=p(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],u,m,g=0,_=i.length-1,v=0,y=a.length-1;for(;g<=_&&v<=y;)if(i[g]===null)g++;else if(i[_]===null)_--;else if(s[g]===o[v])c[v]=d(i[g],a[v]),g++,v++;else if(s[_]===o[y])c[y]=d(i[_],a[y]),_--,y--;else if(s[g]===o[y])c[y]=d(i[g],a[y]),f(e,c[y+1],i[g]),g++,y--;else if(s[_]===o[v])c[v]=d(i[_],a[v]),f(e,i[g],i[_]),_--,v++;else if(u===void 0&&(u=An(o,v,y),m=An(s,g,_)),u.has(s[g])){if(u.has(s[_])){let t=m.get(o[v]),n=t===void 0?null:i[t];if(n===null){let t=f(e,i[g]);d(t,a[v]),c[v]=t}else c[v]=d(n,a[v]),f(e,i[g],n),i[t]=null;v++}else b(i[_]),_--}else b(i[g]),g++;for(;v<=y;){let t=f(e,c[y+1]);d(t,a[v]),c[v++]=t}for(;g<=_;){let e=i[g++];e!==null&&b(e)}return this.ut=o,h(e,c),l}})})))()}function Nn(){return(Nn=e((()=>{Mn()})))()}function Pn(e,t){return Fn(e,t,[]).join(``)}function Fn(e,t,n){if(e.nodeType===br.CDATA_SECTION||e.nodeType===br.TEXT)t?n.push(String(e.nodeValue).replace(/(\r\n|\r|\n)/g,``)):n.push(e.nodeValue);else for(var r=e.firstChild;r;r=r.nextSibling)Fn(r,t,n);return n}function In(e,t,n,r){for(var i=Ln(t);i;i=Rn(i)){var a=e[i.namespaceURI||null];if(j(a)){var o=a[i.localName];j(o)&&o.call(r,i,n)}}}function Ln(e){let t=e.firstElementChild||e.firstChild;for(;t&&t.nodeType!==br.ELEMENT;)t=t.nextSibling;return t}function Rn(e){let t=e.nextElementSibling||e.nextSibling;for(;t&&t.nodeType!==br.ELEMENT;)t=t.nextSibling;return t}function E(e,t,n){return zn(e,t,n)}function zn(e,t,n){for(var r=j(n)?n:{},i=0,a=e.length;i<a;++i)r[e[i]]=t;return r}function Bn(e,t){return(function(n,r){var i=e.call(j(t)?t:this,n,r);j(i)&&r[r.length-1].push(i)})}function D(e,t,n,r,i){return r.push(e),In(t,n,r,i),r.pop()}function O(e,t,n){return(function(r,i){let a=e.call(j(n)?n:this,r,i);if(j(a)){var o=i[i.length-1],s=j(t)?t:r.localName;o[s]=a}})}function k(e,t,n){return(function(r,i){var a=e.call(j(n)?n:this,r,i);if(j(a)){var o=i[i.length-1];yr(o,j(t)?t:r.localName,[]).push(a)}})}function Vn(e){return e.replace(Sr,``)}function Hn(e){let t=/^\s*(true|1)|(false|0)\s*$/.exec(e);if(t)return j(t[1])||!1}function Un(e){return Wn(Pn(e,!1))}function Wn(e){let t=/^\s*([+\-]?\d*\.?\d+(?:e[+\-]?\d+)?)\s*$/i.exec(e);if(t)return parseFloat(t[1])}function Gn(e){return Kn(Pn(e,!1))}function Kn(e){let t=/^\s*(\d+)\s*$/.exec(e);if(t)return parseInt(t[1],10)}function A(e){return Vn(Pn(e,!1))}function qn(e){return e.getAttributeNS(Cr,`href`)}function Jn(e,t){return D({},Mr,e,t)}function Yn(e){return[Wn(e.getAttribute(`minx`)),Wn(e.getAttribute(`miny`)),Wn(e.getAttribute(`maxx`)),Wn(e.getAttribute(`maxy`))]}function Xn(e,t){let n=Yn(e),r=[Wn(e.getAttribute(`resx`)),Wn(e.getAttribute(`resy`))];return{crs:e.getAttribute(`CRS`)||e.getAttribute(`SRS`),extent:n,res:r}}function Zn(e,t){let n=Yn(e);if(j(n[0])&&j(n[1])&&j(n[2])&&j(n[3]))return n}function Qn(e,t){return{min:parseFloat(e.getAttribute(`min`)),max:parseFloat(e.getAttribute(`max`))}}function $n(e,t){let n=D({},Nr,e,t);if(!j(n))return;let r=n.westBoundLongitude,i=n.southBoundLatitude,a=n.eastBoundLongitude,o=n.northBoundLatitude;if(j(r)&&j(i)&&j(a)&&j(o))return[r,i,a,o]}function er(e,t){return D({},Tr,e,t)}function tr(e,t){return D({},Er,e,t)}function nr(e,t){return D({},Dr,e,t)}function rr(e,t){return D({},Or,e,t)}function ir(e,t){return D({},kr,e,t)}function ar(e,t){return D([],Ar,e,t)}function or(e,t){let n=Hn(e.getAttribute(`queryable`));return D({queryable:j(n)?n:!1},jr,e,t)}function sr(e,t){var n=t[t.length-1];let r=D({},jr,e,t);if(!j(r))return;let i=Hn(e.getAttribute(`queryable`));j(i)||(i=n.queryable),r.queryable=j(i)?i:!1;let a=Kn(e.getAttribute(`cascaded`));j(a)||(a=n.cascaded),r.cascaded=a;let o=Hn(e.getAttribute(`opaque`));j(o)||(o=n.opaque),r.opaque=j(o)?o:!1;let s=Hn(e.getAttribute(`noSubsets`));j(s)||(s=n.noSubsets),r.noSubsets=j(s)?s:!1;let c=Wn(e.getAttribute(`fixedWidth`));j(c)||(c=n.fixedWidth),r.fixedWidth=c;let l=Wn(e.getAttribute(`fixedHeight`));j(l)||(l=n.fixedHeight),r.fixedHeight=l;let u=[`Style`,`CRS`,`AuthorityURL`];for(let e=0,t=u.length;e<t;e++){let t=u[e],i=n[t];if(j(i)){let e=yr(r,t,[]);e=e.concat(i),r[t]=e}}let d=[`EX_GeographicBoundingBox`,`BoundingBox`,`Dimension`,`Attribution`,`MinScaleDenominator`,`MaxScaleDenominator`];for(let e=0,t=d.length;e<t;e++){let t=d[e],i=r[t];j(i)||(r[t]=n[t])}return r}function cr(e,t){return{name:e.getAttribute(`name`),units:e.getAttribute(`units`),unitSymbol:e.getAttribute(`unitSymbol`),default:e.getAttribute(`default`),multipleValues:Hn(e.getAttribute(`multipleValues`)),nearestValue:Hn(e.getAttribute(`nearestValue`)),current:Hn(e.getAttribute(`current`)),values:A(e)}}function lr(e,t){return D({},zr,e,t)}function ur(e,t){return D({},Pr,e,t)}function dr(e,t){return D({},Ir,e,t)}function fr(e,t){return D({},Lr,e,t)}function pr(e,t){return D({},Fr,e,t)}function mr(e,t){var n=lr(e,t);if(j(n))return n.size=[Kn(e.getAttribute(`width`)),Kn(e.getAttribute(`height`))],n}function hr(e,t){var n=lr(e,t);if(j(n))return n.name=e.getAttribute(`name`),n}function gr(e,t){var n=lr(e,t);if(j(n))return n.type=e.getAttribute(`type`),n}function _r(e,t){return D({},Rr,e,t)}function vr(e,t){return D([],Br,e,t)}var j,yr,br,xr,Sr,Cr,M,wr,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr,zr,Br,Vr;function Hr(){return(Hr=e((()=>{j=e=>e!==void 0,yr=(e,t,n)=>t in e?e[t]:e[t]=n,br={ELEMENT:1,ATTRIBUTE:2,TEXT:3,CDATA_SECTION:4,ENTITY_REFERENCE:5,ENTITY:6,PROCESSING_INSTRUCTION:7,COMMENT:8,DOCUMENT:9,DOCUMENT_TYPE:10,DOCUMENT_FRAGMENT:11,NOTATION:12},xr=class{constructor(e){this._parser=new e}toDocument(e){return this._parser.parseFromString(e,`application/xml`)}getAllTextContent(e,t){return Pn(e,t).join(``)}},Sr=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Cr=`http://www.w3.org/1999/xlink`,M=[null,`http://www.opengis.net/wms`],wr=E(M,{Service:O(tr),Capability:O(er)}),Tr=E(M,{Request:O(ur),Exception:O(ar),Layer:O(or)}),Er=E(M,{Name:O(A),Title:O(A),Abstract:O(A),KeywordList:O(vr),OnlineResource:O(qn),ContactInformation:O(nr),Fees:O(A),AccessConstraints:O(A),LayerLimit:O(Gn),MaxWidth:O(Gn),MaxHeight:O(Gn)}),Dr=E(M,{ContactPersonPrimary:O(rr),ContactPosition:O(A),ContactAddress:O(ir),ContactVoiceTelephone:O(A),ContactFacsimileTelephone:O(A),ContactElectronicMailAddress:O(A)}),Or=E(M,{ContactPerson:O(A),ContactOrganization:O(A)}),kr=E(M,{AddressType:O(A),Address:O(A),City:O(A),StateOrProvince:O(A),PostCode:O(A),Country:O(A)}),Ar=E(M,{Format:Bn(A)}),jr=E(M,{Name:O(A),Title:O(A),Abstract:O(A),KeywordList:O(vr),CRS:k(A),SRS:k(A),EX_GeographicBoundingBox:O($n),LatLonBoundingBox:O(Zn),BoundingBox:k(Xn),Dimension:k(cr),Attribution:O(Jn),AuthorityURL:k(hr),Identifier:k(A),MetadataURL:k(gr),DataURL:k(lr),FeatureListURL:k(lr),Style:k(_r),MinScaleDenominator:O(Un),MaxScaleDenominator:O(Un),ScaleHint:O(Qn),Layer:k(sr)}),Mr=E(M,{Title:O(A),OnlineResource:O(qn),LogoURL:O(mr)}),Nr=E(M,{westBoundLongitude:O(Un),eastBoundLongitude:O(Un),southBoundLatitude:O(Un),northBoundLatitude:O(Un)}),Pr=E(M,{GetCapabilities:O(pr),GetMap:O(pr),GetFeatureInfo:O(pr)}),Fr=E(M,{Format:k(A),DCPType:k(dr)}),Ir=E(M,{HTTP:O(fr)}),Lr=E(M,{Get:O(lr),Post:O(lr)}),Rr=E(M,{Name:O(A),Title:O(A),Abstract:O(A),LegendURL:k(mr),StyleSheetURL:O(lr),StyleURL:O(lr)}),zr=E(M,{Format:O(A),OnlineResource:O(qn)}),Br=E(M,{Keyword:Bn(A)}),Vr=class{constructor(e,t){!t&&typeof window<`u`&&(t=window.DOMParser),this.version=void 0,this._parser=new xr(t),this._data=e}data(e){return this._data=e,this}toJSON(e){return e||=this._data,this.parse(e)}parse(e){return this.readFromDocument(this._parser.toDocument(e))}readFromDocument(e){for(let t=e.firstChild;t;t=t.nextSibling)if(t.nodeType==br.ELEMENT)return this.readFromNode(t);return null}readFromNode(e){return this.version=e.getAttribute(`version`),D({version:this.version},wr,e,[])||null}}})))()}async function Ur(e){let t=new URL(e),n=t.searchParams;n.set(`SERVICE`,`WMS`),n.set(`REQUEST`,`GetCapabilities`);let r=t.toString(),i=await fetch(r);if(i.ok){let e=await i.text();return new Vr(e).toJSON()}throw Error(`Error: ${i.status}`)}function Wr(){return(Wr=e((()=>{Hr()})))()}function Gr(e){return/\b(?:wms|ows)\b/i.test(e)?`TileWMS`:/{(?:z|x|y-?)}\/{(?:z|x|y-?)}\/{(?:z|x|y-?)}/i.test(e)?`XYZ`:!1}function Kr(e){let t=/^(?:(?:https?|ftp):\/\/|\/\/)?(?:localhost|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}|(?:\w+[\w-]*\.)+\w+)(?::\d+)?(?:\/\S*)?$/.test(e),n=Gr(e);return!!(e&&t&&n)}function qr(){return(qr=e((()=>{})))()}function Jr(e){return e.replace(/(['"])?([a-zA-Z0-9_]+)(['"])?:/g,`"$2": `).replace(/,\s*}/g,`}`).replace(/,\s*]/g,`]`).replace(/\s*(\{|}|\[|\]|,)\s*/g,`$1`).replaceAll(`": //`,`://`)}function Yr(e){try{return JSON.parse(Jr(e)),!!e}catch{return!1}}function Xr(){return(Xr=e((()=>{})))()}function Zr(e,t){let n=new URL(e).searchParams;return Object.entries(t).forEach(([e,t])=>{typeof t==`object`&&!Array.isArray(t)&&t!==null?Object.keys(t).forEach(e=>{n.set(e,t[e])}):Array.isArray(t)?(n.delete(e),t.forEach(t=>{n.append(e,t)})):n.set(e,t)}),`${e.split(`?`)[0]}?${n.toString()}`}function Qr(e,t,n){return(t=ai(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $r(){return $r=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},$r.apply(null,arguments)}function ei(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function ti(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?ei(Object(n),!0).forEach(function(t){Qr(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ei(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function ni(e,t){if(e==null)return{};var n,r,i=ri(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}function ri(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function ii(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function ai(e){var t=ii(e,`string`);return typeof t==`symbol`?t:t+``}function oi(e){"@babel/helpers - typeof";return oi=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},oi(e)}function si(e){if(typeof window<`u`&&window.navigator)return!!navigator.userAgent.match(e)}function N(e,t,n){e.addEventListener(t,n,!Ji&&ea)}function P(e,t,n){e.removeEventListener(t,n,!Ji&&ea)}function ci(e,t){if(t){if(t[0]===`>`&&(t=t.substring(1)),e)try{if(e.matches)return e.matches(t);if(e.msMatchesSelector)return e.msMatchesSelector(t);if(e.webkitMatchesSelector)return e.webkitMatchesSelector(t)}catch{return!1}return!1}}function li(e){return e.host&&e!==document&&e.host.nodeType&&e.host!==e?e.host:e.parentNode}function F(e,t,n,r){if(e){n||=document;do{if(t!=null&&(t[0]===`>`?e.parentNode===n&&ci(e,t):ci(e,t))||r&&e===n)return e;if(e===n)break}while(e=li(e))}return null}function I(e,t,n){e&&t&&(e.classList?e.classList[n?`add`:`remove`](t):e.className=((` `+e.className+` `).replace(ta,` `).replace(` `+t+` `,` `)+(n?` `+t:``)).replace(ta,` `))}function L(e,t,n){var r=e&&e.style;if(r){if(n===void 0)return document.defaultView&&document.defaultView.getComputedStyle?n=document.defaultView.getComputedStyle(e,``):e.currentStyle&&(n=e.currentStyle),t===void 0?n:n[t];!(t in r)&&t.indexOf(`webkit`)===-1&&(t=`-webkit-`+t),r[t]=n+(typeof n==`string`?``:`px`)}}function ui(e,t){var n=``;if(typeof e==`string`)n=e;else do{var r=L(e,`transform`);r&&r!==`none`&&(n=r+` `+n)}while(!t&&(e=e.parentNode));var i=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix;return i&&new i(n)}function di(e,t,n){if(e){var r=e.getElementsByTagName(t),i=0,a=r.length;if(n)for(;i<a;i++)n(r[i],i);return r}return[]}function fi(){return document.scrollingElement||document.documentElement}function R(e,t,n,r,i){if(e.getBoundingClientRect||e===window){var a,o,s,c,l,u,d;if(e!==window&&e.parentNode&&e!==fi()?(a=e.getBoundingClientRect(),o=a.top,s=a.left,c=a.bottom,l=a.right,u=a.height,d=a.width):(o=0,s=0,c=window.innerHeight,l=window.innerWidth,u=window.innerHeight,d=window.innerWidth),(t||n)&&e!==window&&(i||=e.parentNode,!Ji))do if(i&&i.getBoundingClientRect&&(L(i,`transform`)!==`none`||n&&L(i,`position`)!==`static`)){var f=i.getBoundingClientRect();o-=f.top+parseInt(L(i,`border-top-width`)),s-=f.left+parseInt(L(i,`border-left-width`)),c=o+a.height,l=s+a.width;break}while(i=i.parentNode);if(r&&e!==window){var p=ui(i||e),m=p&&p.a,h=p&&p.d;p&&(o/=h,s/=m,d/=m,u/=h,c=o+u,l=s+d)}return{top:o,left:s,bottom:c,right:l,width:d,height:u}}}function pi(e,t,n){for(var r=vi(e,!0),i=R(e)[t];r;){var a=R(r)[n],o=void 0;if(o=n===`top`||n===`left`?i>=a:i<=a,!o)return r;if(r===fi())break;r=vi(r,!1)}return!1}function mi(e,t,n,r){for(var i=0,a=0,o=e.children;a<o.length;){if(o[a].style.display!==`none`&&o[a]!==V.ghost&&(r||o[a]!==V.dragged)&&F(o[a],n.draggable,e,!1)){if(i===t)return o[a];i++}a++}return null}function hi(e,t){for(var n=e.lastElementChild;n&&(n===V.ghost||L(n,`display`)===`none`||t&&!ci(n,t));)n=n.previousElementSibling;return n||null}function z(e,t){var n=0;if(!e||!e.parentNode)return-1;for(;e=e.previousElementSibling;)e.nodeName.toUpperCase()!==`TEMPLATE`&&e!==V.clone&&(!t||ci(e,t))&&n++;return n}function gi(e){var t=0,n=0,r=fi();if(e)do{var i=ui(e),a=i.a,o=i.d;t+=e.scrollLeft*a,n+=e.scrollTop*o}while(e!==r&&(e=e.parentNode));return[t,n]}function _i(e,t){for(var n in e)if(e.hasOwnProperty(n)){for(var r in t)if(t.hasOwnProperty(r)&&t[r]===e[n][r])return Number(n)}return-1}function vi(e,t){if(!e||!e.getBoundingClientRect)return fi();var n=e,r=!1;do if(n.clientWidth<n.scrollWidth||n.clientHeight<n.scrollHeight){var i=L(n);if(n.clientWidth<n.scrollWidth&&(i.overflowX==`auto`||i.overflowX==`scroll`)||n.clientHeight<n.scrollHeight&&(i.overflowY==`auto`||i.overflowY==`scroll`)){if(!n.getBoundingClientRect||n===document.body)return fi();if(r||t)return n;r=!0}}while(n=n.parentNode);return fi()}function yi(e,t){if(e&&t)for(var n in t)t.hasOwnProperty(n)&&(e[n]=t[n]);return e}function bi(e,t){return Math.round(e.top)===Math.round(t.top)&&Math.round(e.left)===Math.round(t.left)&&Math.round(e.height)===Math.round(t.height)&&Math.round(e.width)===Math.round(t.width)}function xi(e,t){return function(){if(!na){var n=arguments,r=this;n.length===1?e.call(r,n[0]):e.apply(r,n),na=setTimeout(function(){na=void 0},t)}}}function Si(){clearTimeout(na),na=void 0}function Ci(e,t,n){e.scrollLeft+=t,e.scrollTop+=n}function wi(e){var t=window.Polymer,n=window.jQuery||window.Zepto;return t&&t.dom?t.dom(e).cloneNode(!0):n?n(e).clone(!0)[0]:e.cloneNode(!0)}function Ti(e,t,n){var r={};return Array.from(e.children).forEach(function(i){if(F(i,t.draggable,e,!1)&&!i.animated&&i!==n){var a=R(i);r.left=Math.min(r.left??1/0,a.left),r.top=Math.min(r.top??1/0,a.top),r.right=Math.max(r.right??-1/0,a.right),r.bottom=Math.max(r.bottom??-1/0,a.bottom)}}),r.width=r.right-r.left,r.height=r.bottom-r.top,r.x=r.left,r.y=r.top,r}function Ei(){var e=[],t;return{captureAnimationState:function(){e=[],this.options.animation&&[].slice.call(this.el.children).forEach(function(t){if(L(t,`display`)!==`none`&&t!==V.ghost){e.push({target:t,rect:R(t)});var n=ti({},e[e.length-1].rect);if(t.thisAnimationDuration){var r=ui(t,!0);r&&(n.top-=r.f,n.left-=r.e)}t.fromRect=n}})},addAnimationState:function(t){e.push(t)},removeAnimationState:function(t){e.splice(_i(e,{target:t}),1)},animateAll:function(n){var r=this;if(!this.options.animation)clearTimeout(t),typeof n==`function`&&n();else{var i=!1,a=0;e.forEach(function(e){var t=0,n=e.target,o=n.fromRect,s=R(n),c=n.prevFromRect,l=n.prevToRect,u=e.rect,d=ui(n,!0);d&&(s.top-=d.f,s.left-=d.e),n.toRect=s,n.thisAnimationDuration&&bi(c,s)&&!bi(o,s)&&(u.top-s.top)/(u.left-s.left)===(o.top-s.top)/(o.left-s.left)&&(t=Oi(u,c,l,r.options)),bi(s,o)||(n.prevFromRect=o,n.prevToRect=s,t||=r.options.animation,r.animate(n,u,s,t)),t&&(i=!0,a=Math.max(a,t),clearTimeout(n.animationResetTimer),n.animationResetTimer=setTimeout(function(){n.animationTime=0,n.prevFromRect=null,n.fromRect=null,n.prevToRect=null,n.thisAnimationDuration=null},t),n.thisAnimationDuration=t)}),clearTimeout(t),i?t=setTimeout(function(){typeof n==`function`&&n()},a):typeof n==`function`&&n(),e=[]}},animate:function(e,t,n,r){if(r){L(e,`transition`,``),L(e,`transform`,``);var i=ui(this.el),a=i&&i.a,o=i&&i.d,s=(t.left-n.left)/(a||1),c=(t.top-n.top)/(o||1);e.animatingX=!!s,e.animatingY=!!c,L(e,`transform`,`translate3d(`+s+`px,`+c+`px,0)`),this.forRepaintDummy=Di(e),L(e,`transition`,`transform `+r+`ms`+(this.options.easing?` `+this.options.easing:``)),L(e,`transform`,`translate3d(0,0,0)`),typeof e.animated==`number`&&clearTimeout(e.animated),e.animated=setTimeout(function(){L(e,`transition`,``),L(e,`transform`,``),e.animated=!1,e.animatingX=!1,e.animatingY=!1},r)}}}}function Di(e){return e.offsetWidth}function Oi(e,t,n,r){return Math.sqrt((t.top-e.top)**2+(t.left-e.left)**2)/Math.sqrt((t.top-n.top)**2+(t.left-n.left)**2)*r.animation}function ki(e){var t=e.sortable,n=e.rootEl,r=e.name,i=e.targetEl,a=e.cloneEl,o=e.toEl,s=e.fromEl,c=e.oldIndex,l=e.newIndex,u=e.oldDraggableIndex,d=e.newDraggableIndex,f=e.originalEvent,p=e.putSortable,m=e.extraEventProperties;if(t||=n&&n[H],t){var h,g=t.options,_=`on`+r.charAt(0).toUpperCase()+r.substr(1);window.CustomEvent&&!Ji&&!Yi?h=new CustomEvent(r,{bubbles:!0,cancelable:!0}):(h=document.createEvent(`Event`),h.initEvent(r,!0,!0)),h.to=o||n,h.from=s||n,h.item=i||n,h.clone=a,h.oldIndex=c,h.newIndex=l,h.oldDraggableIndex=u,h.newDraggableIndex=d,h.originalEvent=f,h.pullMode=p?p.lastPutMode:void 0;var v=ti(ti({},m),aa.getEventProperties(r,t));for(var y in v)h[y]=v[y];n&&n.dispatchEvent(h),g[_]&&g[_].call(t,h)}}function B(e){ki(ti({putSortable:X,cloneEl:J,targetEl:W,rootEl:q,oldIndex:ua,oldDraggableIndex:da,newIndex:Y,newDraggableIndex:fa},e))}function V(e,t){if(!(e&&e.nodeType&&e.nodeType===1))throw`Sortable: \`el\` must be an HTMLElement, not ${{}.toString.call(e)}`;this.el=e,this.options=t=$r({},t),e[H]=this;var n={group:null,sort:!0,disabled:!1,store:null,handle:null,draggable:/^[uo]l$/i.test(e.nodeName)?`>li`:`>*`,swapThreshold:1,invertSwap:!1,invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){return La(e,this.options)},ghostClass:`sortable-ghost`,chosenClass:`sortable-chosen`,dragClass:`sortable-drag`,ignore:`a, img`,filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(e,t){e.setData(`Text`,t.textContent)},dropBubble:!1,dragoverBubble:!1,dataIdAttr:`data-id`,delay:0,delayOnTouchOnly:!1,touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,forceFallback:!1,fallbackClass:`sortable-fallback`,fallbackOnBody:!1,fallbackTolerance:0,fallbackOffset:{x:0,y:0},supportPointer:V.supportPointer!==!1&&`PointerEvent`in window&&(!Zi||Qi),emptyInsertThreshold:5};for(var r in aa.initializePlugins(this,e,n),n)!(r in t)&&(t[r]=n[r]);for(var i in Ba(t),this)i.charAt(0)===`_`&&typeof this[i]==`function`&&(this[i]=this[i].bind(this));this.nativeDraggable=!t.forceFallback&&Fa,this.nativeDraggable&&(this.options.touchStartThreshold=1),t.supportPointer?N(e,`pointerdown`,this._onTapStart):(N(e,`mousedown`,this._onTapStart),N(e,`touchstart`,this._onTapStart)),this.nativeDraggable&&(N(e,`dragover`,this),N(e,`dragenter`,this)),ga.push(this.el),t.store&&t.store.get&&this.sort(t.store.get(this)||[]),$r(this,Ei())}function Ai(e){e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),e.cancelable&&e.preventDefault()}function ji(e,t,n,r,i,a,o,s){var c,l=e[H],u=l.options.onMove,d;return window.CustomEvent&&!Ji&&!Yi?c=new CustomEvent(`move`,{bubbles:!0,cancelable:!0}):(c=document.createEvent(`Event`),c.initEvent(`move`,!0,!0)),c.to=t,c.from=e,c.dragged=n,c.draggedRect=r,c.related=i||t,c.relatedRect=a||R(t),c.willInsertAfter=s,c.originalEvent=o,e.dispatchEvent(c),u&&(d=u.call(l,c,o)),d}function Mi(e){e.draggable=!1}function Ni(){Aa=!1}function Pi(e,t,n){var r=R(mi(n.el,0,n.options,!0)),i=Ti(n.el,n.options,K),a=10;return t?e.clientX<i.left-a||e.clientY<r.top&&e.clientX<r.right:e.clientY<i.top-a||e.clientY<r.bottom&&e.clientX<r.left}function Fi(e,t,n){var r=R(hi(n.el,n.options.draggable)),i=Ti(n.el,n.options,K),a=10;return t?e.clientX>i.right+a||e.clientY>r.bottom&&e.clientX>r.left:e.clientY>i.bottom+a||e.clientX>r.right&&e.clientY>r.top}function Ii(e,t,n,r,i,a,o,s){var c=r?e.clientY:e.clientX,l=r?n.height:n.width,u=r?n.top:n.left,d=r?n.bottom:n.right,f=!1;if(!o){if(s&&Oa<l*i){if(!Ea&&(Ta===1?c>u+l*a/2:c<d-l*a/2)&&(Ea=!0),Ea)f=!0;else if(Ta===1?c<u+Oa:c>d-Oa)return-Ta}else if(c>u+l*(1-i)/2&&c<d-l*(1-i)/2)return Li(t)}return f||=o,f&&(c<u+l*a/2||c>d-l*a/2)?c>u+l/2?1:-1:0}function Li(e){return z(W)<z(e)?1:-1}function Ri(e){for(var t=e.tagName+e.className+e.src+e.href+e.textContent,n=t.length,r=0;n--;)r+=t.charCodeAt(n);return r.toString(36)}function zi(e){ja.length=0;for(var t=e.getElementsByTagName(`input`),n=t.length;n--;){var r=t[n];r.checked&&ja.push(r)}}function Bi(e){return setTimeout(e,0)}function Vi(e){return clearTimeout(e)}function Hi(){function e(){for(var e in this.defaults={scroll:!0,forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0},this)e.charAt(0)===`_`&&typeof this[e]==`function`&&(this[e]=this[e].bind(this))}return e.prototype={dragStarted:function(e){var t=e.originalEvent;this.sortable.nativeDraggable?N(document,`dragover`,this._handleAutoScroll):this.options.supportPointer?N(document,`pointermove`,this._handleFallbackAutoScroll):t.touches?N(document,`touchmove`,this._handleFallbackAutoScroll):N(document,`mousemove`,this._handleFallbackAutoScroll)},dragOverCompleted:function(e){var t=e.originalEvent;!this.options.dragOverBubble&&!t.rootEl&&this._handleAutoScroll(t)},drop:function(){this.sortable.nativeDraggable?P(document,`dragover`,this._handleAutoScroll):(P(document,`pointermove`,this._handleFallbackAutoScroll),P(document,`touchmove`,this._handleFallbackAutoScroll),P(document,`mousemove`,this._handleFallbackAutoScroll)),Wi(),Ui(),Si()},nulling:function(){Xa=Ka=Ga=qa=Za=Ja=Ya=null,Q.length=0},_handleFallbackAutoScroll:function(e){this._handleAutoScroll(e,!0)},_handleAutoScroll:function(e,t){var n=this,r=(e.touches?e.touches[0]:e).clientX,i=(e.touches?e.touches[0]:e).clientY,a=document.elementFromPoint(r,i);if(Xa=e,t||this.options.forceAutoScrollFallback||Yi||Ji||Zi){Qa(e,this.options,a,t);var o=vi(a,!0);qa&&(!Za||r!==Ja||i!==Ya)&&(Za&&Wi(),Za=setInterval(function(){var a=vi(document.elementFromPoint(r,i),!0);a!==o&&(o=a,Ui()),Qa(e,n.options,a,t)},10),Ja=r,Ya=i)}else{if(!this.options.bubbleScroll||vi(a,!0)===fi()){Ui();return}Qa(e,this.options,vi(a,!1),!1)}}},$r(e,{pluginName:`scroll`,initializeByDefault:!0})}function Ui(){Q.forEach(function(e){clearInterval(e.pid)}),Q=[]}function Wi(){clearInterval(Za)}function Gi(){}function Ki(){}var qi,Ji,Yi,Xi,Zi,Qi,$i,ea,ta,na,H,ra,ia,aa,oa,U,W,G,K,q,sa,ca,J,la,ua,Y,da,fa,pa,X,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,Z,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Q,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a;function eo(){return(eo=e((()=>{qi=`1.15.7`,Ji=si(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),Yi=si(/Edge/i),Xi=si(/firefox/i),Zi=si(/safari/i)&&!si(/chrome/i)&&!si(/android/i),Qi=si(/iP(ad|od|hone)/i),$i=si(/chrome/i)&&si(/android/i),ea={capture:!1,passive:!1},ta=/\s+/g,H=`Sortable`+new Date().getTime(),ra=[],ia={initializeByDefault:!0},aa={mount:function(e){for(var t in ia)ia.hasOwnProperty(t)&&!(t in e)&&(e[t]=ia[t]);ra.forEach(function(t){if(t.pluginName===e.pluginName)throw`Sortable: Cannot mount plugin ${e.pluginName} more than once`}),ra.push(e)},pluginEvent:function(e,t,n){var r=this;this.eventCanceled=!1,n.cancel=function(){r.eventCanceled=!0};var i=e+`Global`;ra.forEach(function(r){t[r.pluginName]&&(t[r.pluginName][i]&&t[r.pluginName][i](ti({sortable:t},n)),t.options[r.pluginName]&&t[r.pluginName][e]&&t[r.pluginName][e](ti({sortable:t},n)))})},initializePlugins:function(e,t,n,r){for(var i in ra.forEach(function(r){var i=r.pluginName;if(e.options[i]||r.initializeByDefault){var a=new r(e,t,e.options);a.sortable=e,a.options=e.options,e[i]=a,$r(n,a.defaults)}}),e.options)if(e.options.hasOwnProperty(i)){var a=this.modifyOption(e,i,e.options[i]);a!==void 0&&(e.options[i]=a)}},getEventProperties:function(e,t){var n={};return ra.forEach(function(r){typeof r.eventProperties==`function`&&$r(n,r.eventProperties.call(t[r.pluginName],e))}),n},modifyOption:function(e,t,n){var r;return ra.forEach(function(i){e[i.pluginName]&&i.optionListeners&&typeof i.optionListeners[t]==`function`&&(r=i.optionListeners[t].call(e[i.pluginName],n))}),r}},oa=[`evt`],U=function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=n.evt,i=ni(n,oa);aa.pluginEvent.bind(V)(e,t,ti({dragEl:W,parentEl:G,ghostEl:K,rootEl:q,nextEl:sa,lastDownEl:ca,cloneEl:J,cloneHidden:la,dragStarted:Ca,putSortable:X,activeSortable:V.active,originalEvent:r,oldIndex:ua,oldDraggableIndex:da,newIndex:Y,newDraggableIndex:fa,hideGhostForTarget:Va,unhideGhostForTarget:Ha,cloneNowHidden:function(){la=!0},cloneNowShown:function(){la=!1},dispatchSortableEvent:function(e){B({sortable:t,name:e,originalEvent:r})}},i))},ma=!1,ha=!1,ga=[],Ea=!1,Da=!1,ka=[],Aa=!1,ja=[],Ma=typeof document<`u`,Na=Qi,Pa=Yi||Ji?`cssFloat`:`float`,Fa=Ma&&!$i&&!Qi&&`draggable`in document.createElement(`div`),Ia=function(){if(Ma){if(Ji)return!1;var e=document.createElement(`x`);return e.style.cssText=`pointer-events:auto`,e.style.pointerEvents===`auto`}}(),La=function(e,t){var n=L(e),r=parseInt(n.width)-parseInt(n.paddingLeft)-parseInt(n.paddingRight)-parseInt(n.borderLeftWidth)-parseInt(n.borderRightWidth),i=mi(e,0,t),a=mi(e,1,t),o=i&&L(i),s=a&&L(a),c=o&&parseInt(o.marginLeft)+parseInt(o.marginRight)+R(i).width,l=s&&parseInt(s.marginLeft)+parseInt(s.marginRight)+R(a).width;if(n.display===`flex`)return n.flexDirection===`column`||n.flexDirection===`column-reverse`?`vertical`:`horizontal`;if(n.display===`grid`)return n.gridTemplateColumns.split(` `).length<=1?`vertical`:`horizontal`;if(i&&o.float&&o.float!==`none`){var u=o.float===`left`?`left`:`right`;return a&&(s.clear===`both`||s.clear===u)?`vertical`:`horizontal`}return i&&(o.display===`block`||o.display===`flex`||o.display===`table`||o.display===`grid`||c>=r&&n[Pa]===`none`||a&&n[Pa]===`none`&&c+l>r)?`vertical`:`horizontal`},Ra=function(e,t,n){var r=n?e.left:e.top,i=n?e.right:e.bottom,a=n?e.width:e.height,o=n?t.left:t.top,s=n?t.right:t.bottom,c=n?t.width:t.height;return r===o||i===s||r+a/2===o+c/2},za=function(e,t){var n;return ga.some(function(r){var i=r[H].options.emptyInsertThreshold;if(i&&!hi(r)){var a=R(r),o=e>=a.left-i&&e<=a.right+i,s=t>=a.top-i&&t<=a.bottom+i;if(o&&s)return n=r}}),n},Ba=function(e){function t(e,n){return function(r,i,a,o){var s=r.options.group.name&&i.options.group.name&&r.options.group.name===i.options.group.name;if(e==null&&(n||s))return!0;if(e==null||e===!1)return!1;if(n&&e===`clone`)return e;if(typeof e==`function`)return t(e(r,i,a,o),n)(r,i,a,o);var c=(n?r:i).options.group.name;return e===!0||typeof e==`string`&&e===c||e.join&&e.indexOf(c)>-1}}var n={},r=e.group;(!r||oi(r)!=`object`)&&(r={name:r}),n.name=r.name,n.checkPull=t(r.pull,!0),n.checkPut=t(r.put),n.revertClone=r.revertClone,e.group=n},Va=function(){!Ia&&K&&L(K,`display`,`none`)},Ha=function(){!Ia&&K&&L(K,`display`,``)},Ma&&!$i&&document.addEventListener(`click`,function(e){if(ha)return e.preventDefault(),e.stopPropagation&&e.stopPropagation(),e.stopImmediatePropagation&&e.stopImmediatePropagation(),ha=!1,!1},!0),Ua=function(e){if(W){e=e.touches?e.touches[0]:e;var t=za(e.clientX,e.clientY);if(t){var n={};for(var r in e)e.hasOwnProperty(r)&&(n[r]=e[r]);n.target=n.rootEl=t,n.preventDefault=void 0,n.stopPropagation=void 0,t[H]._onDragOver(n)}}},Wa=function(e){W&&W.parentNode[H]._isOutsideThisEl(e.target)},V.prototype={constructor:V,_isOutsideThisEl:function(e){!this.el.contains(e)&&e!==this.el&&(wa=null)},_getDirection:function(e,t){return typeof this.options.direction==`function`?this.options.direction.call(this,e,t,W):this.options.direction},_onTapStart:function(e){if(e.cancelable){var t=this,n=this.el,r=this.options,i=r.preventOnFilter,a=e.type,o=e.touches&&e.touches[0]||e.pointerType&&e.pointerType===`touch`&&e,s=(o||e).target,c=e.target.shadowRoot&&(e.path&&e.path[0]||e.composedPath&&e.composedPath()[0])||s,l=r.filter;if(zi(n),!W&&!(/mousedown|pointerdown/.test(a)&&e.button!==0||r.disabled)&&!c.isContentEditable&&!(!this.nativeDraggable&&Zi&&s&&s.tagName.toUpperCase()===`SELECT`)&&(s=F(s,r.draggable,n,!1),!(s&&s.animated)&&ca!==s)){if(ua=z(s),da=z(s,r.draggable),typeof l==`function`){if(l.call(this,e,s,this)){B({sortable:t,rootEl:c,name:`filter`,targetEl:s,toEl:n,fromEl:n}),U(`filter`,t,{evt:e}),i&&e.preventDefault();return}}else if(l&&(l=l.split(`,`).some(function(r){if(r=F(c,r.trim(),n,!1),r)return B({sortable:t,rootEl:r,name:`filter`,targetEl:s,fromEl:n,toEl:n}),U(`filter`,t,{evt:e}),!0}),l)){i&&e.preventDefault();return}(!r.handle||F(c,r.handle,n,!1))&&this._prepareDragStart(e,o,s)}}},_prepareDragStart:function(e,t,n){var r=this,i=r.el,a=r.options,o=i.ownerDocument,s;if(n&&!W&&n.parentNode===i){var c=R(n);if(q=i,W=n,G=W.parentNode,sa=W.nextSibling,ca=n,pa=a.group,V.dragged=W,_a={target:W,clientX:(t||e).clientX,clientY:(t||e).clientY},xa=_a.clientX-c.left,Sa=_a.clientY-c.top,this._lastX=(t||e).clientX,this._lastY=(t||e).clientY,W.style[`will-change`]=`all`,s=function(){U(`delayEnded`,r,{evt:e}),V.eventCanceled?r._onDrop():(r._disableDelayedDragEvents(),!Xi&&r.nativeDraggable&&(W.draggable=!0),r._triggerDragStart(e,t),B({sortable:r,name:`choose`,originalEvent:e}),I(W,a.chosenClass,!0))},a.ignore.split(`,`).forEach(function(e){di(W,e.trim(),Mi)}),N(o,`dragover`,Ua),N(o,`mousemove`,Ua),N(o,`touchmove`,Ua),a.supportPointer?(N(o,`pointerup`,r._onDrop),!this.nativeDraggable&&N(o,`pointercancel`,r._onDrop)):(N(o,`mouseup`,r._onDrop),N(o,`touchend`,r._onDrop),N(o,`touchcancel`,r._onDrop)),Xi&&this.nativeDraggable&&(this.options.touchStartThreshold=4,W.draggable=!0),U(`delayStart`,this,{evt:e}),a.delay&&(!a.delayOnTouchOnly||t)&&(!this.nativeDraggable||!(Yi||Ji))){if(V.eventCanceled){this._onDrop();return}a.supportPointer?(N(o,`pointerup`,r._disableDelayedDrag),N(o,`pointercancel`,r._disableDelayedDrag)):(N(o,`mouseup`,r._disableDelayedDrag),N(o,`touchend`,r._disableDelayedDrag),N(o,`touchcancel`,r._disableDelayedDrag)),N(o,`mousemove`,r._delayedDragTouchMoveHandler),N(o,`touchmove`,r._delayedDragTouchMoveHandler),a.supportPointer&&N(o,`pointermove`,r._delayedDragTouchMoveHandler),r._dragStartTimer=setTimeout(s,a.delay)}else s()}},_delayedDragTouchMoveHandler:function(e){var t=e.touches?e.touches[0]:e;Math.max(Math.abs(t.clientX-this._lastX),Math.abs(t.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()},_disableDelayedDrag:function(){W&&Mi(W),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},_disableDelayedDragEvents:function(){var e=this.el.ownerDocument;P(e,`mouseup`,this._disableDelayedDrag),P(e,`touchend`,this._disableDelayedDrag),P(e,`touchcancel`,this._disableDelayedDrag),P(e,`pointerup`,this._disableDelayedDrag),P(e,`pointercancel`,this._disableDelayedDrag),P(e,`mousemove`,this._delayedDragTouchMoveHandler),P(e,`touchmove`,this._delayedDragTouchMoveHandler),P(e,`pointermove`,this._delayedDragTouchMoveHandler)},_triggerDragStart:function(e,t){t||=e.pointerType==`touch`&&e,!this.nativeDraggable||t?this.options.supportPointer?N(document,`pointermove`,this._onTouchMove):t?N(document,`touchmove`,this._onTouchMove):N(document,`mousemove`,this._onTouchMove):(N(W,`dragend`,this),N(q,`dragstart`,this._onDragStart));try{document.selection?Bi(function(){document.selection.empty()}):window.getSelection().removeAllRanges()}catch{}},_dragStarted:function(e,t){if(ma=!1,q&&W){U(`dragStarted`,this,{evt:t}),this.nativeDraggable&&N(document,`dragover`,Wa);var n=this.options;!e&&I(W,n.dragClass,!1),I(W,n.ghostClass,!0),V.active=this,e&&this._appendGhost(),B({sortable:this,name:`start`,originalEvent:t})}else this._nulling()},_emulateDragOver:function(){if(va){this._lastX=va.clientX,this._lastY=va.clientY,Va();for(var e=document.elementFromPoint(va.clientX,va.clientY),t=e;e&&e.shadowRoot&&(e=e.shadowRoot.elementFromPoint(va.clientX,va.clientY),e!==t);)t=e;if(W.parentNode[H]._isOutsideThisEl(e),t)do{if(t[H]){var n=void 0;if(n=t[H]._onDragOver({clientX:va.clientX,clientY:va.clientY,target:e,rootEl:t}),n&&!this.options.dragoverBubble)break}e=t}while(t=li(t));Ha()}},_onTouchMove:function(e){if(_a){var t=this.options,n=t.fallbackTolerance,r=t.fallbackOffset,i=e.touches?e.touches[0]:e,a=K&&ui(K,!0),o=K&&a&&a.a,s=K&&a&&a.d,c=Na&&Z&&gi(Z),l=(i.clientX-_a.clientX+r.x)/(o||1)+(c?c[0]-ka[0]:0)/(o||1),u=(i.clientY-_a.clientY+r.y)/(s||1)+(c?c[1]-ka[1]:0)/(s||1);if(!V.active&&!ma){if(n&&Math.max(Math.abs(i.clientX-this._lastX),Math.abs(i.clientY-this._lastY))<n)return;this._onDragStart(e,!0)}if(K){a?(a.e+=l-(ya||0),a.f+=u-(ba||0)):a={a:1,b:0,c:0,d:1,e:l,f:u};var d=`matrix(${a.a},${a.b},${a.c},${a.d},${a.e},${a.f})`;L(K,`webkitTransform`,d),L(K,`mozTransform`,d),L(K,`msTransform`,d),L(K,`transform`,d),ya=l,ba=u,va=i}e.cancelable&&e.preventDefault()}},_appendGhost:function(){if(!K){var e=this.options.fallbackOnBody?document.body:q,t=R(W,!0,Na,!0,e),n=this.options;if(Na){for(Z=e;L(Z,`position`)===`static`&&L(Z,`transform`)===`none`&&Z!==document;)Z=Z.parentNode;Z!==document.body&&Z!==document.documentElement?(Z===document&&(Z=fi()),t.top+=Z.scrollTop,t.left+=Z.scrollLeft):Z=fi(),ka=gi(Z)}K=W.cloneNode(!0),I(K,n.ghostClass,!1),I(K,n.fallbackClass,!0),I(K,n.dragClass,!0),L(K,`transition`,``),L(K,`transform`,``),L(K,`box-sizing`,`border-box`),L(K,`margin`,0),L(K,`top`,t.top),L(K,`left`,t.left),L(K,`width`,t.width),L(K,`height`,t.height),L(K,`opacity`,`0.8`),L(K,`position`,Na?`absolute`:`fixed`),L(K,`zIndex`,`100000`),L(K,`pointerEvents`,`none`),V.ghost=K,e.appendChild(K),L(K,`transform-origin`,xa/parseInt(K.style.width)*100+`% `+Sa/parseInt(K.style.height)*100+`%`)}},_onDragStart:function(e,t){var n=this,r=e.dataTransfer,i=n.options;U(`dragStart`,this,{evt:e}),V.eventCanceled?this._onDrop():(U(`setupClone`,this),V.eventCanceled||(J=wi(W),J.removeAttribute(`id`),J.draggable=!1,J.style[`will-change`]=``,this._hideClone(),I(J,this.options.chosenClass,!1),V.clone=J),n.cloneId=Bi(function(){U(`clone`,n),!V.eventCanceled&&(n.options.removeCloneOnHide||q.insertBefore(J,W),n._hideClone(),B({sortable:n,name:`clone`}))}),!t&&I(W,i.dragClass,!0),t?(ha=!0,n._loopId=setInterval(n._emulateDragOver,50)):(P(document,`mouseup`,n._onDrop),P(document,`touchend`,n._onDrop),P(document,`touchcancel`,n._onDrop),r&&(r.effectAllowed=`move`,i.setData&&i.setData.call(n,r,W)),N(document,`drop`,n),L(W,`transform`,`translateZ(0)`)),ma=!0,n._dragStartId=Bi(n._dragStarted.bind(n,t,e)),N(document,`selectstart`,n),Ca=!0,window.getSelection().removeAllRanges(),Zi&&L(document.body,`user-select`,`none`))},_onDragOver:function(e){var t=this.el,n=e.target,r,i,a,o=this.options,s=o.group,c=V.active,l=pa===s,u=o.sort,d=X||c,f,p=this,m=!1;if(Aa)return;function h(o,s){U(o,p,ti({evt:e,isOwner:l,axis:f?`vertical`:`horizontal`,revert:a,dragRect:r,targetRect:i,canSort:u,fromSortable:d,target:n,completed:_,onMove:function(n,i){return ji(q,t,W,r,n,R(n),e,i)},changed:v},s))}function g(){h(`dragOverAnimationCapture`),p.captureAnimationState(),p!==d&&d.captureAnimationState()}function _(r){return h(`dragOverCompleted`,{insertion:r}),r&&(l?c._hideClone():c._showClone(p),p!==d&&(I(W,X?X.options.ghostClass:c.options.ghostClass,!1),I(W,o.ghostClass,!0)),X!==p&&p!==V.active?X=p:p===V.active&&X&&(X=null),d===p&&(p._ignoreWhileAnimating=n),p.animateAll(function(){h(`dragOverAnimationComplete`),p._ignoreWhileAnimating=null}),p!==d&&(d.animateAll(),d._ignoreWhileAnimating=null)),(n===W&&!W.animated||n===t&&!n.animated)&&(wa=null),!o.dragoverBubble&&!e.rootEl&&n!==document&&(W.parentNode[H]._isOutsideThisEl(e.target),!r&&Ua(e)),!o.dragoverBubble&&e.stopPropagation&&e.stopPropagation(),m=!0}function v(){Y=z(W),fa=z(W,o.draggable),B({sortable:p,name:`change`,toEl:t,newIndex:Y,newDraggableIndex:fa,originalEvent:e})}if(e.preventDefault!==void 0&&e.cancelable&&e.preventDefault(),n=F(n,o.draggable,t,!0),h(`dragOver`),V.eventCanceled)return m;if(W.contains(e.target)||n.animated&&n.animatingX&&n.animatingY||p._ignoreWhileAnimating===n)return _(!1);if(ha=!1,c&&!o.disabled&&(l?u||(a=G!==q):X===this||(this.lastPutMode=pa.checkPull(this,c,W,e))&&s.checkPut(this,c,W,e))){if(f=this._getDirection(e,n)===`vertical`,r=R(W),h(`dragOverValid`),V.eventCanceled)return m;if(a)return G=q,g(),this._hideClone(),h(`revert`),V.eventCanceled||(sa?q.insertBefore(W,sa):q.appendChild(W)),_(!0);var y=hi(t,o.draggable);if(!y||Fi(e,f,this)&&!y.animated){if(y===W)return _(!1);if(y&&t===e.target&&(n=y),n&&(i=R(n)),ji(q,t,W,r,n,i,e,!!n)!==!1)return g(),y&&y.nextSibling?t.insertBefore(W,y.nextSibling):t.appendChild(W),G=t,v(),_(!0)}else if(y&&Pi(e,f,this)){var b=mi(t,0,o,!0);if(b===W)return _(!1);if(n=b,i=R(n),ji(q,t,W,r,n,i,e,!1)!==!1)return g(),t.insertBefore(W,b),G=t,v(),_(!0)}else if(n.parentNode===t){i=R(n);var x=0,S,ee=W.parentNode!==t,te=!Ra(W.animated&&W.toRect||r,n.animated&&n.toRect||i,f),C=f?`top`:`left`,w=pi(n,`top`,`top`)||pi(W,`top`,`top`),ne=w?w.scrollTop:void 0;wa!==n&&(S=i[C],Ea=!1,Da=!te&&o.invertSwap||ee),x=Ii(e,n,i,f,te?1:o.swapThreshold,o.invertedSwapThreshold==null?o.swapThreshold:o.invertedSwapThreshold,Da,wa===n);var re;if(x!==0){var ie=z(W);do ie-=x,re=G.children[ie];while(re&&(L(re,`display`)===`none`||re===K))}if(x===0||re===n)return _(!1);wa=n,Ta=x;var ae=n.nextElementSibling,oe=!1;oe=x===1;var se=ji(q,t,W,r,n,i,e,oe);if(se!==!1)return(se===1||se===-1)&&(oe=se===1),Aa=!0,setTimeout(Ni,30),g(),oe&&!ae?t.appendChild(W):n.parentNode.insertBefore(W,oe?ae:n),w&&Ci(w,0,ne-w.scrollTop),G=W.parentNode,S!==void 0&&!Da&&(Oa=Math.abs(S-R(n)[C])),v(),_(!0)}if(t.contains(W))return _(!1)}return!1},_ignoreWhileAnimating:null,_offMoveEvents:function(){P(document,`mousemove`,this._onTouchMove),P(document,`touchmove`,this._onTouchMove),P(document,`pointermove`,this._onTouchMove),P(document,`dragover`,Ua),P(document,`mousemove`,Ua),P(document,`touchmove`,Ua)},_offUpEvents:function(){var e=this.el.ownerDocument;P(e,`mouseup`,this._onDrop),P(e,`touchend`,this._onDrop),P(e,`pointerup`,this._onDrop),P(e,`pointercancel`,this._onDrop),P(e,`touchcancel`,this._onDrop),P(document,`selectstart`,this)},_onDrop:function(e){var t=this.el,n=this.options;Y=z(W),fa=z(W,n.draggable),U(`drop`,this,{evt:e}),G=W&&W.parentNode,Y=z(W),fa=z(W,n.draggable),V.eventCanceled||(ma=!1,Da=!1,Ea=!1,clearInterval(this._loopId),clearTimeout(this._dragStartTimer),Vi(this.cloneId),Vi(this._dragStartId),this.nativeDraggable&&(P(document,`drop`,this),P(t,`dragstart`,this._onDragStart)),this._offMoveEvents(),this._offUpEvents(),Zi&&L(document.body,`user-select`,``),L(W,`transform`,``),e&&(Ca&&(e.cancelable&&e.preventDefault(),!n.dropBubble&&e.stopPropagation()),K&&K.parentNode&&K.parentNode.removeChild(K),(q===G||X&&X.lastPutMode!==`clone`)&&J&&J.parentNode&&J.parentNode.removeChild(J),W&&(this.nativeDraggable&&P(W,`dragend`,this),Mi(W),W.style[`will-change`]=``,Ca&&!ma&&I(W,X?X.options.ghostClass:this.options.ghostClass,!1),I(W,this.options.chosenClass,!1),B({sortable:this,name:`unchoose`,toEl:G,newIndex:null,newDraggableIndex:null,originalEvent:e}),q===G?Y!==ua&&Y>=0&&(B({sortable:this,name:`update`,toEl:G,originalEvent:e}),B({sortable:this,name:`sort`,toEl:G,originalEvent:e})):(Y>=0&&(B({rootEl:G,name:`add`,toEl:G,fromEl:q,originalEvent:e}),B({sortable:this,name:`remove`,toEl:G,originalEvent:e}),B({rootEl:G,name:`sort`,toEl:G,fromEl:q,originalEvent:e}),B({sortable:this,name:`sort`,toEl:G,originalEvent:e})),X&&X.save()),V.active&&((Y==null||Y===-1)&&(Y=ua,fa=da),B({sortable:this,name:`end`,toEl:G,originalEvent:e}),this.save())))),this._nulling()},_nulling:function(){U(`nulling`,this),q=W=G=K=sa=J=ca=la=_a=va=Ca=Y=fa=ua=da=wa=Ta=X=pa=V.dragged=V.ghost=V.clone=V.active=null;var e=this.el;ja.forEach(function(t){e.contains(t)&&(t.checked=!0)}),ja.length=ya=ba=0},handleEvent:function(e){switch(e.type){case`drop`:case`dragend`:this._onDrop(e);break;case`dragenter`:case`dragover`:W&&(this._onDragOver(e),Ai(e));break;case`selectstart`:e.preventDefault()}},toArray:function(){for(var e=[],t,n=this.el.children,r=0,i=n.length,a=this.options;r<i;r++)t=n[r],F(t,a.draggable,this.el,!1)&&e.push(t.getAttribute(a.dataIdAttr)||Ri(t));return e},sort:function(e,t){var n={},r=this.el;this.toArray().forEach(function(e,t){var i=r.children[t];F(i,this.options.draggable,r,!1)&&(n[e]=i)},this),t&&this.captureAnimationState(),e.forEach(function(e){n[e]&&(r.removeChild(n[e]),r.appendChild(n[e]))}),t&&this.animateAll()},save:function(){var e=this.options.store;e&&e.set&&e.set(this)},closest:function(e,t){return F(e,t||this.options.draggable,this.el,!1)},option:function(e,t){var n=this.options;if(t===void 0)return n[e];var r=aa.modifyOption(this,e,t);n[e]=r===void 0?t:r,e===`group`&&Ba(n)},destroy:function(){U(`destroy`,this);var e=this.el;e[H]=null,P(e,`mousedown`,this._onTapStart),P(e,`touchstart`,this._onTapStart),P(e,`pointerdown`,this._onTapStart),this.nativeDraggable&&(P(e,`dragover`,this),P(e,`dragenter`,this)),Array.prototype.forEach.call(e.querySelectorAll(`[draggable]`),function(e){e.removeAttribute(`draggable`)}),this._onDrop(),this._disableDelayedDragEvents(),ga.splice(ga.indexOf(this.el),1),this.el=e=null},_hideClone:function(){if(!la){if(U(`hideClone`,this),V.eventCanceled)return;L(J,`display`,`none`),this.options.removeCloneOnHide&&J.parentNode&&J.parentNode.removeChild(J),la=!0}},_showClone:function(e){if(e.lastPutMode!==`clone`)this._hideClone();else if(la){if(U(`showClone`,this),V.eventCanceled)return;W.parentNode==q&&!this.options.group.revertClone?q.insertBefore(J,W):sa?q.insertBefore(J,sa):q.appendChild(J),this.options.group.revertClone&&this.animate(W,J),L(J,`display`,``),la=!1}}},Ma&&N(document,`touchmove`,function(e){(V.active||ma)&&e.cancelable&&e.preventDefault()}),V.utils={on:N,off:P,css:L,find:di,is:function(e,t){return!!F(e,t,e,!1)},extend:yi,throttle:xi,closest:F,toggleClass:I,clone:wi,index:z,nextTick:Bi,cancelNextTick:Vi,detectDirection:La,getChild:mi,expando:H},V.get=function(e){return e[H]},V.mount=function(){var e=[...arguments];e[0].constructor===Array&&(e=e[0]),e.forEach(function(e){if(!e.prototype||!e.prototype.constructor)throw`Sortable: Mounted plugin must be a constructor function, not ${{}.toString.call(e)}`;e.utils&&(V.utils=ti(ti({},V.utils),e.utils)),aa.mount(e)})},V.create=function(e,t){return new V(e,t)},V.version=qi,Q=[],qa=!1,Qa=xi(function(e,t,n,r){if(t.scroll){var i=(e.touches?e.touches[0]:e).clientX,a=(e.touches?e.touches[0]:e).clientY,o=t.scrollSensitivity,s=t.scrollSpeed,c=fi(),l=!1,u;Ka!==n&&(Ka=n,Ui(),Ga=t.scroll,u=t.scrollFn,Ga===!0&&(Ga=vi(n,!0)));var d=0,f=Ga;do{var p=f,m=R(p),h=m.top,g=m.bottom,_=m.left,v=m.right,y=m.width,b=m.height,x=void 0,S=void 0,ee=p.scrollWidth,te=p.scrollHeight,C=L(p),w=p.scrollLeft,ne=p.scrollTop;p===c?(x=y<ee&&(C.overflowX===`auto`||C.overflowX===`scroll`||C.overflowX===`visible`),S=b<te&&(C.overflowY===`auto`||C.overflowY===`scroll`||C.overflowY===`visible`)):(x=y<ee&&(C.overflowX===`auto`||C.overflowX===`scroll`),S=b<te&&(C.overflowY===`auto`||C.overflowY===`scroll`));var re=x&&(Math.abs(v-i)<=o&&w+y<ee)-(Math.abs(_-i)<=o&&!!w),ie=S&&(Math.abs(g-a)<=o&&ne+b<te)-(Math.abs(h-a)<=o&&!!ne);if(!Q[d])for(var ae=0;ae<=d;ae++)Q[ae]||(Q[ae]={});(Q[d].vx!=re||Q[d].vy!=ie||Q[d].el!==p)&&(Q[d].el=p,Q[d].vx=re,Q[d].vy=ie,clearInterval(Q[d].pid),(re!=0||ie!=0)&&(l=!0,Q[d].pid=setInterval(function(){r&&this.layer===0&&V.active._onTouchMove(Xa);var t=Q[this.layer].vy?Q[this.layer].vy*s:0,n=Q[this.layer].vx?Q[this.layer].vx*s:0;(typeof u!=`function`||u.call(V.dragged.parentNode[H],n,t,e,Xa,Q[this.layer].el)===`continue`)&&Ci(Q[this.layer].el,n,t)}.bind({layer:d}),24))),d++}while(t.bubbleScroll&&f!==c&&(f=vi(f,!1)));qa=l}},30),$a=function(e){var t=e.originalEvent,n=e.putSortable,r=e.dragEl,i=e.activeSortable,a=e.dispatchSortableEvent,o=e.hideGhostForTarget,s=e.unhideGhostForTarget;if(t){var c=n||i;o();var l=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:t,u=document.elementFromPoint(l.clientX,l.clientY);s(),c&&!c.el.contains(u)&&(a(`spill`),this.onSpill({dragEl:r,putSortable:n}))}},Gi.prototype={startIndex:null,dragStart:function(e){var t=e.oldDraggableIndex;this.startIndex=t},onSpill:function(e){var t=e.dragEl,n=e.putSortable;this.sortable.captureAnimationState(),n&&n.captureAnimationState();var r=mi(this.sortable.el,this.startIndex,this.options);r?this.sortable.el.insertBefore(t,r):this.sortable.el.appendChild(t),this.sortable.animateAll(),n&&n.animateAll()},drop:$a},$r(Gi,{pluginName:`revertOnSpill`}),Ki.prototype={onSpill:function(e){var t=e.dragEl,n=e.putSortable||this.sortable;n.captureAnimationState(),t.parentNode&&t.parentNode.removeChild(t),n.animateAll()},drop:$a},$r(Ki,{pluginName:`removeOnSpill`}),V.mount(new Hi),V.mount(Ki,Gi)})))()}function to(e,t,n,r){let i=[],a=null;e._sortable=V.create(e,{handle:`.drag-handle`,filter:`.drag-handle.disabled`,swapThreshold:.5,animation:150,easing:`cubic-bezier(1, 0, 0, 1)`,onStart:e=>{console.log(e),i=no(e)},onMove:e=>{a=e.related},onEnd:e=>ro(e,r,i,t,n,a)})}var no,ro;function io(){return(io=e((()=>{eo(),_e(),no=e=>{let t=e.item,n=Array.prototype.slice.call(t.parentNode.childNodes);return n=n.filter(e=>e.nodeType!=Node.ELEMENT_NODE||!e.classList.contains(`sortable-fallback`)),n},ro=(e,t,n,r,i,a)=>{let o=e.item.parentNode;for(let e of n)o.appendChild(e);if(e.oldIndex==e.newIndex)return;let s=r.getArray(),c=e.item.querySelector(`eox-layercontrol-layer`).layer.get(i),l=s.find(e=>e.get(i)===c),u=a.dataset.layer,d=s.find(e=>e.get(i)==u),f,p;for(f=0;f<s.length;f++)if(s[f]==l){r.removeAt(f);break}for(p=0;p<s.length;p++)if(s[p]===d){f>p?r.insertAt(p,l):r.insertAt(p+1,l);break}let m=Oe(t,`eox-layercontrol`)||t;Ce(m,`sort:layer`,{layer:c,oldIndex:e.oldIndex,newIndex:e.newIndex}),t.requestUpdate()}})))()}function ao(e,t,n,r){let i=e.getArray(),a=!1;i.forEach(e=>{let i=e.ol_uid;e.get(t)||(e.set(t,i),a=!0),e.get(n)||(e.set(n,`layer ${i}`),a=!0),a&&r.requestUpdate()})}function oo(e,t,n){let r=[],i=(e,t,n)=>{r=[...r,...e.filter(e=>e.get(t)===n)];let a=e.filter(e=>e.getLayers);return a.length>0&&a.forEach(e=>i(e.getLayers().getArray(),t,n)),r};return i(e,t,n),r}function so(e,t,n){if(!e||!t)return!1;if(!lo(e,n))return!0;let r=e.get(`minZoom`),i=e.get(`maxZoom`),a=t.getView().getZoom();return a>r&&a<i}function co(){return(co=e((()=>{$()})))()}function lo(e,t){let n=e.get(`minZoom`),r=e.get(`maxZoom`);return!(!t||n===-1/0&&r===1/0)}function uo(e,t){if(e&&t)return e.getLayers?`group`:t.getInteractions().getArray().filter(e=>e.freehand_!==void 0).map(e=>e.source_)?.ol_uid?.includes(e.getSource?e.getSource()?.ol_uid:void 0)?`draw`:e.declutter_!==void 0||e.get(`type`)===`Vector`?`vector`:`raster`}var fo;function po(){return(po=e((()=>{$(),oe(),fo=(e,t,n)=>{let r=t,i=n.layer.getSource(),a=n.layerConfig.schema?.options?.removeProperties??[],o={...e};return a.forEach(e=>delete o[e]),i.updateParams?i.updateParams(o):i.getTileUrlFunction&&i.getTileUrlFunction()&&(r||=i.getTileUrlFunction(),i instanceof ie&&(i._updatedUrl=Zr(i.getUrls()[0],e)),i.setTileUrlFunction((...t)=>{let n=new URL(r(...t));return a.forEach(e=>n.searchParams.delete(e)),Zr(n.href,e)}),i.setKey(new Date().toISOString())),r}})))()}async function mo(e,t,n){let r=`updateStyleVariables`in t,i=`setStyle`in t,a=r?t.style_:n.style,o=go(e);if(a&&(a.variables={...a.variables||{},...o}),r){let r=e?.variable??e?.band;if(r!==void 0&&r!==t.get(`_lastVariable`)){let i=await Vo(t,String(r)),s=i?.targetMin??Bo(t,String(r),n).targetMin,c=i?.targetMax??Bo(t,String(r),n).targetMax;(n?.autofill===!0||n?.schema?.autofill===!0||a?.variables?.min!==void 0||a?.variables?.max!==void 0||n?.schema?.properties?.min!==void 0||n?.schema?.properties?.max!==void 0)&&(le(e,n?.schema?.properties,s,c),o.min=s,o.max=c,a?.variables&&(a.variables.min=s,a.variables.max=c))}let i=t.get(`_geozarrDimensions`),s=t.getSource?t.getSource():null;if(s&&typeof s.updateDimensions==`function`&&i){let t={};for(let n of Object.keys(i))e[n]!==void 0&&(t[n]=ue(i[n],e[n]));Object.keys(t).length>0&&s.updateDimensions(t)}t.updateStyleVariables(o)}else if(i&&a){let e=ho(a);t.setStyle(e)}}function ho(e){let t=e;if(`variables`in e){let n=JSON.stringify(e),{variables:r}=e;for(let e in r)n=typeof r[e]==`number`?n.replaceAll(`["var","${e}"]`,String(r[e])):n.replaceAll(`["var","${e}"]`,`"${r[e]}"`);t=JSON.parse(n)}return t}var go;function _o(){return(_o=e((()=>{$(),go=e=>{let t={};for(let n in e)if(typeof e[n]==`object`&&e[n]!==null){let r=go(e[n]);for(let e in r)t[e]=r?.[e]}else t[n]=e?.[n];return t}})))()}function vo(){return(vo=e((()=>{po(),_o()})))()}function yo(e){let{displayUnitMultiplier:t,...n}=e,r=n.domain;if(!Number.isFinite(t)||t<=0||t===1||!Array.isArray(r)||!r.every(e=>typeof e==`number`&&Number.isFinite(e)))return n;let i=r.map(e=>e*t);if(!i.every(Number.isFinite))return n;if(n.domain=i,Array.isArray(n.tickValues)&&n.tickValues.every(e=>typeof e==`number`)){let e=n.tickValues.map(e=>e*t);e.every(Number.isFinite)&&(n.tickValues=e)}return n.tickFormat===void 0&&i.length===2&&(n.tickFormat=w([i[0],i[1]])),n}function bo(){return(bo=e((()=>{})))()}var xo;function So(){return(So=e((()=>{vo(),bo(),xo=(e,t,n)=>{if(!e)return;let r=go(t),i,a;return a=Array.isArray(e)?structuredClone(e):[structuredClone(e)],i=a.filter(e=>{if(!(`boundTo`in e))return!0;let t=e.boundTo.key,n=e.boundTo.value;return t in r&&r[t]==n}),i.length||(i=null),i?.map(e=>{if(delete e.boundTo,e.rangeProperty&&n){let t=r[e.rangeProperty],i=typeof t==`string`?t.toLowerCase():``,a=t&&(n[t]??n[i]??n[i.toUpperCase()]);a?(e.range=a,delete e.rangeProperty):t&&(e.range=[`#ffffff`,`#000000`])}let{domainProperties:t,...i}=e,a=Array.isArray(t)&&!(`domain`in i);a&&(i.domain=t.map(e=>r[e]));let o=yo(i);return a&&o.tickFormat===void 0&&Array.isArray(o.domain)&&o.domain.length===2&&o.domain.every(e=>typeof e==`number`&&Number.isFinite(e))&&(o.tickFormat=w([o.domain[0],o.domain[1]])),o}).filter(Boolean)}})))()}function Co(e,t){if(!t)return null;let n={},r=!1,i=`updateStyleVariables`in e?e.styleVariables_||e.style_?.variables||e.get?.(`style`)?.variables:t.style?.variables;if((t.type===`style`||t.style)&&i)n={...i};else if(e.getSource()?.getParams?.())n={...e.getSource().getParams()},r=!0;else if(e.getSource()?.getTileUrlFunction?.())try{let t=e.getSource().getTileUrlFunction()([0,0,0]);if(t){let e=new URL(t,window.location.href);r=!0,n={};for(let[t,r]of e.searchParams.entries()){let i=e.searchParams.getAll(t);n[t]=i.length>1?i:r}}}catch(e){console.error(`Error parsing start values from tile URL`,e)}else return null;let a=t;n.min===void 0&&a.min!==void 0&&(n.min=a.min),n.max===void 0&&a.max!==void 0&&(n.max=a.max),n.bands===void 0&&a.bands!==void 0&&(n.bands=a.bands),n.band===void 0&&a.band!==void 0&&(n.band=a.band),n.variable===void 0&&(n.variable=a.variable??a.band??(Array.isArray(a.bands)&&a.bands.length>0?a.bands[0]:void 0)??e.get?.(`_lastVariable`));let o=To(t.schema),s=Object.keys(o).length?o:t.schema,c=Eo(s,r?wo(s,n):n,t.schema,e);return Object.keys(c).length?c:null}function wo(e,t){let n=new Map(Object.entries(t));for(let[r,i]of Object.entries(e??{})){let a=t[r];if(typeof a!=`string`||typeof i.template!=`string`)continue;let o=/\{\{([^.{}]+)\.([^.{}]+)\}\}[,/][ \t]*\{\{\1\.([^.{}]+)\}\}/.exec(i.template);if(!o)continue;let[,s,c,l]=o,u=i.watch?.[s],d=e[u];if(d?.format!==`minmax`||c===l||d.properties?.[c]?.type!==`number`||d.properties?.[l]?.type!==`number`)continue;let f=i.template.split(/\{\{([^{}]+)\}\}/),p=f.filter((e,t)=>t%2==1),m=[...i.template.slice(0,o.index).matchAll(/\{\{[^{}]+\}\}/g)].length,h=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),g=f.map((e,t)=>t%2==0?h(e):`(.+?)`).join(``),_=RegExp(`^${g}$`).exec(a)?.slice(1);if(!_)continue;let[v,y]=_.slice(m,m+2);if(!v.trim()||!y.trim())continue;let[b,x]=[Number(v),Number(y)];!Number.isFinite(b)||!Number.isFinite(x)||b>x||(n.set(u,{[c]:b,[l]:x}),p.forEach((t,r)=>{let a=i.watch?.[t],o=_[r];!n.has(a)&&e[a]?.enum?.includes(o)&&n.set(a,o)}))}return Object.fromEntries(n)}function To(e,t=e,n=new Set){if(!e||typeof e!=`object`)return{};let r={};typeof e.$ref==`string`&&!n.has(e.$ref)&&(n.add(e.$ref),Object.assign(r,To(Do(e.$ref,t),t,n)));for(let i of[`anyOf`,`oneOf`,`allOf`])if(Array.isArray(e[i]))for(let a of e[i])Object.assign(r,To(a,t,n));return Object.assign(r,e.properties)}function Eo(e,t,n=e,r=null){let i={};for(let a in e){let o=e[a]?.type;if(o&&o!==`object`&&t[a]!==void 0){let e=[`number`,`integer`].includes(o)?Number(t[a]):t[a];i[a]=Number.isNaN(e)?t[a]:e}else if(a===`variable`&&o&&o!==`object`&&r){let t=r.getSource?r.getSource():null,n=r.get?.(`_lastVariable`)||(typeof t?.getBands==`function`?t.getBands():null)||t?.bands_||r.get?.(`_jsonDefinition`)?.source?.bands||r.get?.(`source`)?.bands,o=Array.isArray(n)&&n.length>0?n[0]:typeof n==`string`?n:void 0;o&&(!Array.isArray(e[a]?.enum)||e[a].enum.includes(o))?i[a]=o:e[a]?.default===void 0?Array.isArray(e[a]?.enum)&&e[a].enum.length>0&&(i[a]=e[a].enum[0]):i[a]=e[a].default}else if(o&&o!==`object`&&e[a]?.default!==void 0)i[a]=e[a].default;else if(o&&o!==`object`&&Array.isArray(e[a]?.enum)&&e[a].enum.length>0)i[a]=e[a].enum[0];else{let o=e[a]?.format===`minmax`&&t[a],s=Eo(To(e[a],n),o&&typeof o==`object`&&!Array.isArray(o)?o:t,n,r);Object.keys(s).length>0&&(i[a]=s)}}return i}function Do(e,t){if(e.startsWith(`#/`))return e.slice(2).split(`/`).reduce((e,t)=>e?.[t.replace(/~1/g,`/`).replace(/~0/g,`~`)],t)}function Oo(){return{dots:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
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
    </svg>`}}var ko,Ao,jo,Mo,No;function Po(){return(Po=e((()=>{u(),ko=(e,t)=>e?.filter(e=>[`remove`,`sort`].filter(e=>!t?.get(`layerControlDisable`)||e!==`sort`).includes(e)),Ao=(e,t)=>e?.filter(e=>{let n=!0;return[`remove`,`sort`].includes(e)&&(n=!1),e===`info`&&(n=t.get(`description`)),e===`config`&&(n=t.get(`layerConfig`)),e===`datetime`&&(n=t.get(`layerDatetime`)?.controlValues),e===`legend`&&(n=t.get(`layerLegend`)),n}),jo=(e,t,n)=>a`
  <button
    slot="${e}-icon"
    class="no-margin transparent square primary-text small"
  >
    ${n?e:a`<i class="small primary-text">${t}</i>`}
  </button>
`,Mo=(e,t)=>a`
  <button
    class="remove-icon no-margin transparent square small action"
    @click=${()=>{let{layer:t}=e;t?.set(`layerControlOptional`,!0),t?.setVisible(!1),e.dispatchEvent(new CustomEvent(`changed`,{detail:t,bubbles:!0}))}}
  >
    ${e.unstyled?`x`:a`<i class="small red-text">${t}</i>`}
  </button>
`,No=(e,t,n)=>a`
  <button
    class="sort-icon no-margin transparent square primary-text drag-handle small action ${e.layer.get(`layerControlDisable`)?`disabled`:``}"
    style="cursor: ns-resize;"
  >
    ${n?`═`:a`<i class="small primary-text">${t}</i>`}
  </button>
`})))()}var Fo;function Io(){return(Io=e((()=>{Fo=e=>{let t=[`layerControlHide`,`layerControlOptional`];return e?.getArray()?.filter(e=>t.every(t=>!e.get(t)))}})))()}function Lo(e,t){let n=e.get(`layerDatetime`)?.sliceMap;if(!n||!(t in n))return;let r=e.getSource?.();typeof r?.updateDimensions==`function`&&r.updateDimensions({time:n[t]})}function Ro(e,t,n=!1){if(e.stopPropagation(),!n){let n=Object.assign(new CustomEvent(`datetime:updated`,{detail:e.detail,bubbles:!0,composed:!0}),{isUser:e.isUser===!0});t.dispatchEvent(n)}else Ae(t,`datetime:updated`,{detail:e.detail,bubbles:!0,composed:!0,activity:e.isUser===!0,action:`datetime:updated`})}function zo(){return(zo=e((()=>{_e()})))()}function Bo(e,t,n){let r=(e?.get?e.get(`_geozarrVariables`):e?._geozarrVariables)?.[t],{min:i,max:a}=de(r?.valid_range,r?.visualization_range);return{targetMin:i,targetMax:a}}async function Vo(e,t){if(!e||!t)return;let n=e.getSource?e.getSource():null,r=e.get(`_geozarrSourceUrl`)||e.get(`_jsonDefinition`)?.source?.url||e.get(`source`)?.url||e.get(`_geozarrRootUrl`),i=n;if(n){if(typeof n.setBands==`function`)n.setBands([t]);else if(r&&n.constructor){let a=n.constructor,o=n.getProjection?.()||e.get(`_mapProjection`)||e.get(`_jsonDefinition`)?.source?.projection,s=n.dimensions_&&Object.keys(n.dimensions_).length>0?n.dimensions_:e.get(`_jsonDefinition`)?.source?.dimensions,c=e.get(`_geozarrVariables`)?.[t]?.dimensions,l;s&&(Array.isArray(c)?(l=Object.fromEntries(Object.entries(s).filter(([e])=>c.includes(e))),Object.keys(l).length===0&&(l=void 0)):l={...s});let u=new a({url:r,bands:[t],crossOrigin:`anonymous`,...o?{projection:o}:{},...l?{dimensions:l}:{}});e.setSource(u),i=u}}if(typeof i?.ready==`function`)try{await i.ready()}catch{}e.set(`_lastVariable`,t);let a=e.get(`bands`)||(Array.isArray(e.get(`_jsonDefinition`)?.source?.bands)?e.get(`_jsonDefinition`)?.source?.bands:null),o=Array.isArray(a)&&a.length>1?a:[t];e.get(`bands`)!==void 0&&e.set(`bands`,o),e.get(`band`)!==void 0&&e.set(`band`,t);let s=e.get(`layerConfig`),{targetMin:c,targetMax:l}=Bo(e,t,s),u=(e?.get?e.get(`_geozarrVariables`):e?._geozarrVariables)?.[t],d=u?.valid_range??u?.visualization_range,f=s?.autofill===!0||s?.schema?.autofill===!0,p=f||e.styleVariables_?.min!==void 0||e.styleVariables_?.max!==void 0||e.style_?.variables?.min!==void 0||e.style_?.variables?.max!==void 0||e.get?.(`style`)?.variables?.min!==void 0||e.get?.(`style`)?.variables?.max!==void 0||s?.schema?.properties?.min!==void 0||s?.schema?.properties?.max!==void 0;C(e,{variable:t,...p?{min:c,max:l}:{}});let m=s;if(s){let n;s.schema?.properties&&(n={...s.schema.properties},n.variable&&(n.variable={...n.variable,default:t}),n.band&&(n.band={...n.band,default:t}),n.bands&&(n.bands={...n.bands,default:n.bands.type===`array`?o:o[0]}),n.redMax||n.greenMax||n.blueMax||ne(n,c,l,d,f,!0)),m={...s,bands:o,band:t,...f||s.min!==void 0?{min:c}:{},...f||s.max!==void 0?{max:l}:{},schema:n?{...s.schema,properties:n}:s.schema},e.set(`layerConfig`,m)}if(i&&typeof i.getDimensions==`function`)try{let t=await i.getDimensions();if(t){let n={},r=e.get(`_geozarrDimensions`)||{};for(let[a,o]of Object.entries(t)){if(a===`time`||!o||o.size<=0)continue;let t=Array.isArray(r[a]?.coordinates)&&r[a].coordinates.length===o.size?r[a].coordinates:[];t.length===0&&typeof i.getValue==`function`&&(t=await Promise.all([...Array(o.size).keys()].map(async e=>{try{let t=await i.getValue(a,e);return typeof t==`bigint`?Number(t):t}catch{return e}})));let s={...o,coordinates:t};n[a]=s;let c=e.get(`layerConfig`)||m,l=c?.autofill===!0||c?.schema?.autofill===!0;if(c?.schema?.properties&&(c.schema.properties[a]!==void 0||l)){let t={...c.schema.properties};t[a]=Ee(a,s),m={...c,schema:{...c.schema,properties:t}},e.set(`layerConfig`,m)}typeof i.updateDimensions==`function`&&i.dimensions_?.[a]!==0&&i.updateDimensions({[a]:0})}let a=e.get(`layerConfig`)||m;if((a?.autofill===!0||a?.schema?.autofill===!0)&&a?.schema?.properties){let t=Object.keys(r).filter(e=>!(e in n)&&e in a.schema.properties);if(t.length>0){let n={...a.schema.properties};for(let e of t)delete n[e];m={...a,schema:{...a.schema,properties:n}},e.set(`layerConfig`,m)}}if(e.set(`_geozarrDimensions`,n),t?.time&&t.time.size>0){let n=t.time,r=e.get(`layerDatetime`)||{},a=Array.isArray(r.controlValues)&&r.controlValues.length===n.size&&r.sliceMap&&Object.keys(r.sliceMap).length===n.size,o=r.sliceMap,s=r.controlValues;if(!a){let{units:e}=n.attributes||{},t=0,r=1e3;if(e&&typeof e==`string`&&e.includes(` since `)){let n=e.split(` since `),i=n[1].trim();!i.includes(`T`)&&!i.includes(`Z`)&&(i=i.replace(` `,`T`)+`Z`),t=Date.parse(i)||0;let a=n[0].toLowerCase();a.includes(`day`)?r=864e5:a.includes(`nanosecond`)?r=1e-6:a.includes(`microsecond`)?r=.001:a.includes(`millisecond`)?r=1:a.includes(`second`)&&(r=1e3)}let a=e=>typeof e==`string`?new Date(e):new Date(t+Number(e)*r),c=await Promise.all([...Array(n.size).keys()].map(async e=>{let t=typeof i.getValue==`function`?await i.getValue(`time`,e):e;return{index:e,date:a(t)}}));c.sort((e,t)=>e.date.getTime()-t.date.getTime()),o={},s=c.map(e=>{let t=e.date.toISOString();return o[t]=e.index,t})}let c=r.currentStep&&s.includes(r.currentStep)?r.currentStep:s[0];if(!a||r.currentStep!==c){e.set(`layerDatetime`,{showUTC:!0,slider:!0,navigation:!0,...r,controlValues:s,sliceMap:o,currentStep:c});let t=s.map(e=>({date:e}));e.set(`timeControlValues`,t)}let l=o[c]??0;typeof i.updateDimensions==`function`&&i.dimensions_?.time!==l&&i.updateDimensions({time:l})}}}catch(e){console.warn(`Could not refresh GeoZarr dimensions for new band:`,e)}return{targetMin:c,targetMax:l}}function Ho(){return(Ho=e((()=>{})))()}function $(){return($=e((()=>{Wr(),qr(),Xr(),io(),co(),So(),Po(),Io(),zo(),Ho()})))()}var Uo=r(((e,t)=>{var n=`Expected a function`,r=NaN,i=/^\s+|\s+$/g,a=/^[-+]0x[0-9a-f]+$/i,o=/^0b[01]+$/i,s=/^0o[0-7]+$/i,c=parseInt,l=typeof global==`object`&&global&&global.Object===Object&&global,u=typeof self==`object`&&self&&self.Object===Object&&self,d=l||u||Function(`return this`)(),f=Object.prototype.toString,p=Math.max,m=Math.min,h=function(){return d.Date.now()};function g(e,t,r){var i,a,o,s,c,l,u=0,d=!1,f=!1,g=!0;if(typeof e!=`function`)throw TypeError(n);t=x(t)||0,v(r)&&(d=!!r.leading,f=`maxWait`in r,o=f?p(x(r.maxWait)||0,t):o,g=`trailing`in r?!!r.trailing:g);function _(t){var n=i,r=a;return i=a=void 0,u=t,s=e.apply(r,n),s}function y(e){return u=e,c=setTimeout(ee,t),d?_(e):s}function b(e){var n=e-l,r=e-u,i=t-n;return f?m(i,o-r):i}function S(e){var n=e-l,r=e-u;return l===void 0||n>=t||n<0||f&&r>=o}function ee(){var e=h();if(S(e))return te(e);c=setTimeout(ee,b(e))}function te(e){return c=void 0,g&&i?_(e):(i=a=void 0,s)}function C(){c!==void 0&&clearTimeout(c),u=0,i=l=a=c=void 0}function w(){return c===void 0?s:te(h())}function ne(){var e=h(),n=S(e);if(i=arguments,a=this,l=e,n){if(c===void 0)return y(l);if(f)return c=setTimeout(ee,t),_(l)}return c===void 0&&(c=setTimeout(ee,t)),s}return ne.cancel=C,ne.flush=w,ne}function _(e,t,r){var i=!0,a=!0;if(typeof e!=`function`)throw TypeError(n);return v(r)&&(i=`leading`in r?!!r.leading:i,a=`trailing`in r?!!r.trailing:a),g(e,t,{leading:i,maxWait:t,trailing:a})}function v(e){var t=typeof e;return!!e&&(t==`object`||t==`function`)}function y(e){return!!e&&typeof e==`object`}function b(e){return typeof e==`symbol`||y(e)&&f.call(e)==`[object Symbol]`}function x(e){if(typeof e==`number`)return e;if(b(e))return r;if(v(e)){var t=typeof e.valueOf==`function`?e.valueOf():e;e=v(t)?t+``:t}if(typeof e!=`string`)return e===0?e:+e;e=e.replace(i,``);var n=o.test(e);return n||s.test(e)?c(e.slice(2),n?2:8):a.test(e)?r:+e}t.exports=_})),Wo;function Go(){return(Go=e((()=>{s(),Wo=e=>e??i})))()}function Ko(){return(Ko=e((()=>{Go()})))()}var qo;function Jo(){return(Jo=e((()=>{u(),Ko(),bo(),qo=class extends c{static properties={unstyled:{type:Boolean},noShadow:{type:Boolean},layerLegend:{attribute:!1},layer:{attribute:!1}};constructor(){super(),this.unstyled=!1,this.noShadow=!1,this.layer=null}#e=[];get layerLegend(){return this.#e?this.#e.length>1?this.#e:this.#e[0]:null}set layerLegend(e){this.#e=e?Array.isArray(e)?e.map((e,t)=>({id:(this.layer?.get(`id`)??``)+t,...yo(e)})):[{id:(this.layer?.get(`id`)??``)+0,...yo(e)}]:null}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}firstUpdated(){this.layerLegend&&new ResizeObserver(()=>{this.#e=this.#e?.map(e=>(this.offsetWidth!==e.width&&(e.width=this.offsetWidth),{...e})),this.requestUpdate()}).observe(this.renderRoot.querySelector(`.legend-container`))}render(){return customElements.get(`color-legend`)||console.error("Please import `color-legend-element` in order to use layerLegend"),a`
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
                  scaleType="${Wo(e.scaleType)}"
                  markType="${Wo(e.markType)}"
                  titleText="${Wo(e.title)}"
                  .range=${e.range}
                  .domain=${e.domain}
                  tickFormat="${Wo(e.tickFormat)}"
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
  `;#n=``},customElements.define(`eox-layercontrol-layer-legend`,qo)})))()}var Yo,Xo;function Zo(){return(Zo=e((()=>{u(),$(),vo(),Yo=t(Uo(),1),Jo(),Xo=class extends c{static properties={layer:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},layerConfig:{attribute:!1},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};#e={};#t=null;#n;constructor(){super(),this.layer=null,this.unstyled=!1,this.noShadow=!1,this.layerConfig=null,this.throttleDataChange=(0,Yo.default)(this.#i,1e3),this.customEditorInterfaces=[],this.colormapRegistry=null}connectedCallback(){super.connectedCallback(),this.layer?.on&&this.layer.on(`propertychange`,this.#r)}disconnectedCallback(){super.disconnectedCallback(),this.throttleDataChange?.cancel?.(),this.layer?.un&&this.layer.un(`propertychange`,this.#r)}#r=e=>{let t=e;if(t.key===`source`&&(this.#n=void 0),t.key===`layerConfig`){this.layerConfig=this.layer.get(`layerConfig`);let e=Co(this.layer,this.layerConfig)||{},t=this.layerConfig?.schema?.properties,n=this.layerConfig?.autofill===!0||this.layerConfig?.schema?.autofill===!0;this.layerConfig?.min!==void 0&&this.layerConfig?.max!==void 0&&le(this.#e,t,this.layerConfig.min,this.layerConfig.max,n);let r=this.layer.get(`_lastVariable`)||this.layerConfig?.band||(Array.isArray(this.layerConfig?.bands)?this.layerConfig.bands[0]:void 0);if(r&&(n||t?.variable!==void 0||t?.band!==void 0)&&(t?.band===void 0?this.#e.variable=r:this.#e.band=r),this.#t={...this.#e,...e},t&&!n){let e=new Set(Object.keys(t));for(let t of Object.keys(this.#t))e.has(t)||delete this.#t[t]}this.#e={...this.#t},this.requestUpdate()}};willUpdate(e){if(e.has(`layer`)&&e.get(`layer`)!==void 0&&(this.#e={},this.#t=null),e.has(`layerConfig`)&&this.layer){let e=Co(this.layer,this.layerConfig)||{},t=this.layerConfig?.schema?.properties,n=this.layerConfig?.autofill===!0||this.layerConfig?.schema?.autofill===!0,r={...this.#e,...e};if(t&&!n){let e=new Set(Object.keys(t));for(let t of Object.keys(r))e.has(t)||delete r[t]}this.#e=r}}updated(e){if(e.has(`layer`)){let t=e.get(`layer`);t?.un&&t.un(`propertychange`,this.#r),this.layer?.on&&this.layer.on(`propertychange`,this.#r)}if(e.has(`layerConfig`)){this.throttleDataChange?.cancel?.();let e=this.layerConfig?.type===`style`||this.layerConfig?.style?100:1e3;this.throttleDataChange=(0,Yo.default)(this.#i,e)}}async#i(e){let t=!!e?.isUser,n=this.#e?.variable??this.#e?.band??this.layer?.get?.(`_lastVariable`)??this.layerConfig?.band??(Array.isArray(this.layerConfig?.bands)?this.layerConfig.bands[0]:void 0),r=e.detail?.variable??e.detail?.band,i=r!==void 0&&n!==void 0&&String(r)!==String(n);if(i){let{targetMin:t,targetMax:n}=Bo(this.layer,String(r),this.layerConfig),i=this.layerConfig?.schema?.properties;le(e.detail,i,t,n)}if(this.#e={...e.detail},this.layerConfig?.type===`style`||this.layerConfig?.style){if(`setStyle`in this.layer||`updateStyleVariables`in this.layer){let e=this.layer.styleVariables_||this.layer.style_?.variables||this.layer.get?.(`style`)?.variables,n=go(this.#e),r=this.layer?.get?.(`_geozarrDimensions`),a=r&&Object.keys(r).length>0;!t&&!i&&!a&&`updateStyleVariables`in this.layer&&e&&Object.keys(n).length>0&&Object.entries(n).every(([t,n])=>e[t]===n)||await mo(this.#e,this.layer,this.layerConfig)}else console.error(`Layer type ${this.layer.get(`type`)??``} does not support styles configuration`)}else this.#n=fo(this.#e,this.#n,this);if(i){this.layerConfig=this.layer?.get?.(`layerConfig`)||this.layerConfig;let e=Co(this.layer,this.layerConfig)||{},t=this.layerConfig?.schema?.properties,n=this.layerConfig?.autofill===!0||this.layerConfig?.schema?.autofill===!0;if(this.#t={...this.#e,...e,...r&&(n||t?.variable!==void 0||t?.band!==void 0)?t?.band===void 0?{variable:r}:{band:r}:{},...this.#e.min!==void 0&&(n||t?.min!==void 0)?{min:this.#e.min}:{},...this.#e.max!==void 0&&(n||t?.max!==void 0)?{max:this.#e.max}:{}},t&&!n){let e=new Set(Object.keys(t));for(let t of Object.keys(this.#t))e.has(t)||delete this.#t[t]}this.#e={...this.#t};let i=this.renderRoot?.querySelector(`eox-jsonform`);i?.editor&&!i.editor.destroyed&&i.editor.ready&&i.editor.setValue(this.#e)}this.dispatchEvent(new CustomEvent(`layerConfig:change`,{bubbles:!0,detail:{jsonformValue:this.#e,layer:this.layer,isUser:t}})),this.requestUpdate()}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}render(){let e={...Co(this.layer,this.layerConfig)||{},...this.#e},t=this.layerConfig?.schema?.properties,n=this.layerConfig?.autofill===!0||this.layerConfig?.schema?.autofill===!0;if(t&&!n){let n=new Set(Object.keys(t));for(let t of Object.keys(e))n.has(t)||delete e[t]}let r=Object.keys(e).length?e:null;JSON.stringify(r)!==JSON.stringify(this.#t)&&(this.#t=r),this.#e={...this.#t},customElements.get(`eox-jsonform`)||console.error(`Please import @eox/jsonform in order to use layerconfig`);let i={disable_edit_json:!0,disable_collapse:!0,disable_properties:!0,no_additional_properties:!0};return a`
      <style>
        ${this.#a}
        ${!this.unstyled&&this.#o}
      </style>
      ${m(this.layerConfig,()=>a`
          ${m(this.layerConfig.legend,()=>a`
              <eox-layercontrol-layer-legend
                .noShadow=${!0}
                .unstyled=${this.unstyled}
                .layer=${this.layer}
                .layerLegend=${xo(this.layerConfig.legend,this.#t,this.colormapRegistry)}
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
    `}#a=o`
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
  `;#o=o`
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
  `},customElements.define(`eox-layercontrol-layerconfig`,Xo)})))()}var Qo,$o;function es(){return(es=e((()=>{u(),Qo=t(kn(),1),zo(),$o=class extends c{static properties={unstyled:{type:Boolean},noShadow:{type:Boolean},layerDatetime:{attribute:!1},layer:{attribute:!1}};constructor(){super(),this.unstyled=!1,this.noShadow=!1,this.layerDatetime=null,this.layer=null}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}disconnectedCallback(){this.#e.flush(),super.disconnectedCallback()}#e=(0,Qo.default)(Lo,300);#t(e){e.stopPropagation();let t=new Date(e.detail.date[0]),n=this.layerDatetime.controlValues?.some(e=>typeof e==`string`&&e.includes(`T`)),r;r=n?t.toISOString():(e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`)(t);let i=this.layerDatetime.currentStep;if(r===i||n&&typeof i==`string`&&Math.floor(t.getTime()/1e3)===Math.floor(Date.parse(i)/1e3))return;let a=Object.assign(new CustomEvent(`datetime:updated`,{bubbles:!0,composed:!0,detail:{datetime:r,layer:this.layer}}),{isUser:e.isUser===!0});this.dispatchEvent(a),this.#e(this.layer,r),this.layerDatetime.currentStep=r,this.requestUpdate()}render(){return customElements.get(`eox-timecontrol`)||console.error(`Please import @eox/timecontrol in order to use layerDatetime`),a`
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
    `}#n=``;#r=``},customElements.define(`eox-layercontrol-layer-datetime`,$o)})))()}var ts;function ns(){return(ns=e((()=>{u(),_e(),Me(),ts=class extends c{static properties={actions:{attribute:!1},selectedTab:{state:!0},tabs:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean}};constructor(){super(),this.actions=[],this.selectedTab=0,this.tabs=[],this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}#e=e=>(this.selectedTab===e||this.toolsAsList)&&`highlighted`;render(){let e=this.tabs,t=this.actions,n=t.length+e.length>1;return a`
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
                          @click=${n=>{this.selectedTab=t;let r=Oe(this,`eox-layercontrol`)||this;Ce(r,`select:tool`,{tool:e},n)}}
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
    ${Fe}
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
  `},customElements.define(`eox-layercontrol-tools-items`,ts)})))()}var rs;function is(){return(is=e((()=>{u(),_e(),Qe(),y(),Me(),Zo(),es(),Jo(),ns(),$(),rs=class extends c{static properties={layer:{attribute:!1},tools:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean},open:{type:Boolean,reflect:!0},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},embedded:{state:!0},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};constructor(){super(),this.layer=null,this.tools=[],this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1,this.open=!1,this.toolsAutoExpand=!1,setTimeout(()=>{let e=this.parentElement||this.getRootNode()?.host;this.embedded=e?.tagName===`EOX-LAYERCONTROL-LAYER`,(this.open===void 0||this.open===!1||this.open===null)&&(this.open=this.toolsAutoExpand?!!this.layer?.getVisible():this.embedded===!1||!!this.layer?.get(`layerControlToolsExpand`))}),this.customEditorInterfaces=[],this.colormapRegistry=null}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}firstUpdated(){this.layer?.on?.(`propertychange`,e=>{let t=e;(t.key===`layerConfig`||t.key===`layerDatetime`||t.key===`timeControlValues`)&&this.requestUpdate()})}updated(e){this.toolsAutoExpand&&(e.has(`toolsAutoExpand`)||e.has(`layer`))&&(this.open=!!this.layer?.getVisible())}#e(e){this.dispatchEvent(new CustomEvent(`layerConfig:change`,{bubbles:!0,detail:{jsonformValue:e.detail.jsonformValue,layer:e.detail.layer,isUser:e.detail.isUser}}))}_removeButton=e=>Mo(this,e);_sortButton=e=>No(this,e,this.unstyled);_button=(e,t)=>jo(e,t,this.unstyled);_getDefaultTools=e=>a`
      <div slot="info-content">
        ${Ze(this.layer.get(`description`))}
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
            @change=${e=>{let t=Oe(this,`eox-layercontrol`)||this;Ce(t,`change:opacity`,{layer:this.layer?.get(`id`)||this.layer?.get(`name`),opacity:parseFloat(e.target.value)},e)}}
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
              @datetime:updated=${e=>Ro(e,this)}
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
    `;#t=!1;render(){let e=ko(this.tools,this.layer),t=Ao(this.tools,this.layer),n=e?.length,r=t?.length;return a`
      <style>
        ${this.#n}
        ${!this.unstyled&&this.#r}
      </style>
      ${m(n+r>0,()=>a`
          ${m(n!==1||r!==0,()=>a`
              <details
                class="tools"
                .open=${_(this.open)}
                @toggle=${e=>{if(this.open=e.target.open,this.#t){this.#t=!1;let t=Oe(this,`eox-layercontrol`)||this;Ce(t,`toggle:tools`,{layer:this.layer?.get(`id`)||this.layer?.get(`name`),open:this.open},e)}}}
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
                  ${v(t,e=>this._button(e,Oo()[e]))}
                  <!-- Including default tools -->
                  ${this._getDefaultTools(Oo())}
                </eox-layercontrol-tools-items>
              </details>
            `)}
        `)}
    `}#n=``;#r=`
    ${this.embedded?``:Fe}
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
  `},customElements.define(`eox-layercontrol-layer-tools`,rs)})))()}var as;function os(){return(os=e((()=>{$(),_e(),Xe(),as=e=>{let t=()=>{let t=so(e.layer,e.map,e.showLayerZoomState),n=!1;!t&&e.currLayerVisibilityBasedOnZoom?(e.currLayerVisibilityBasedOnZoom=!1,n=!0):t&&!e.currLayerVisibilityBasedOnZoom&&(e.currLayerVisibilityBasedOnZoom=!0,n=!0),n&&(e.requestUpdate(),Ae(e,`change:resolution`,{bubbles:!0,composed:!1,activity:!1}))},n,r=()=>{n&&Ye(n),n=void 0,e.map&&lo(e.layer,e.showLayerZoomState)&&(n=e.map.getView().on(`change:resolution`,t)),e.map&&t()};r();let i=e.map?.on?.(`change:view`,r),a=e.layer?.on?.(`propertychange`,t=>{let n=t;(n.key===`layerDatetime`||n.key===`layerConfig`||n.key===`timeControlValues`)&&e.requestUpdate()});return()=>{n&&Ye(n),i&&Ye(i),a&&Ye(a)}}})))()}var ss;function cs(){return(cs=e((()=>{ss=(e,t)=>{let n=t.layer;if(n.setVisible(e.target.checked),t.toolsAutoExpand){let n=t.renderRoot.querySelector(`eox-layercontrol-layer-tools`);n&&(n.open=e.target.checked)}e.target.checked&&n.get(`layerControlExclusive`)&&t.closest(`${t.globallyExclusiveLayers?`.layers`:`eox-layercontrol-layer-list`} > ul`).querySelectorAll(`eox-layercontrol-layer`).forEach(e=>{if(e.layer!==n&&e.layer?.get(`layerControlExclusive`)){if(e.layer.setVisible(!1),e.toolsAutoExpand){let t=e.renderRoot.querySelector(`eox-layercontrol-layer-tools`);t&&(t.open=!1)}e.requestUpdate()}}),t.dispatchEvent(new CustomEvent(`changed`,{bubbles:!0,detail:n})),t.requestUpdate()}})))()}function ls(){return(ls=e((()=>{os(),cs()})))()}var us;function ds(){return(ds=e((()=>{u(),y(),is(),ls(),Po(),us=class extends c{static properties={layer:{attribute:!1},layerType:{attribute:!1},map:{attribute:!1,state:!0},titleProperty:{attribute:`title-property`,type:String},showLayerZoomState:{attribute:`show-layer-zoom-state`,type:Boolean},tools:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean},globallyExclusiveLayers:{type:Boolean},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};currLayerVisibilityBasedOnZoom=!0;constructor(){super(),this.layer=null,this.layerType=void 0,this.map=null,this.titleProperty=`title`,this.showLayerZoomState=!1,this.tools=[],this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1,this.toolsAutoExpand=!1,this.globallyExclusiveLayers=!1,this.customEditorInterfaces=[],this.colormapRegistry=null}#e(e){return this.layer?.get(e)}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}#t;connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.#n()}disconnectedCallback(){this.#t?.(),this.#t=void 0,super.disconnectedCallback()}updated(e){this.isConnected&&(e.has(`layer`)||e.has(`map`)||e.has(`showLayerZoomState`))&&this.#n()}#n(){this.#t?.(),this.#t=as(this)}#r(e){ss(e,this)}render(){let e=this.layer.getVisible(),t=e?`visible`:``,n=this.currLayerVisibilityBasedOnZoom?``:`zoom-state-invisible`,r=this.#e(`layerControlDisable`)?`disabled`:``,o=this.#e(`layerControlExclusive`)?`radio`:`checkbox`,s=ko(this.tools,this.layer)?.length>0,c=Ao(this.tools,this.layer)?.length>0,l=document.querySelector(`eox-layercontrol-layer-tools`);return l&&Object.assign(l,{layer:this.layer,tools:this.tools,toolsAsList:this.toolsAsList}),a`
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
                    ${Oo()[this.tools.length>1?`dots`:this.tools[0]]}
                  </i>
                  <!--<span class="tooltip top" style="pointer-events: none">Tools</span>-->
                </button>
              `)}
            ${m(!c&&s,()=>this.tools[0]===`remove`?Mo(this,Oo()[this.tools[0]]):No(this,Oo()[this.tools[0]],!1))}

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
  `},customElements.define(`eox-layercontrol-layer`,us)})))()}var fs;function ps(){return(ps=e((()=>{u(),$(),ds(),ys(),fs=class extends c{static properties={group:{attribute:!1},idProperty:{attribute:`id-property`},map:{attribute:!1,state:!0},titleProperty:{attribute:`title-property`,type:String},showLayerZoomState:{attribute:`show-layer-zoom-state`,type:Boolean},tools:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean},globallyExclusiveLayers:{type:Boolean},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};constructor(){super(),this.group=null,this.idProperty=`id`,this.map=null,this.titleProperty=`title`,this.showLayerZoomState=!1,this.tools=[],this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1,this.toolsAutoExpand=!1,this.globallyExclusiveLayers=!1,this.customEditorInterfaces=[],this.colormapRegistry=null}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}render(){let e=!!this.group?.get(`layerControlExpand`),t=Fo(this.group.getLayers())?.length;return a`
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
  `},customElements.define(`eox-layercontrol-layer-group`,fs)})))()}var ms,hs;function gs(){return(gs=e((()=>{$(),ms=t(kn(),1),hs=e=>{let{layers:t,idProperty:n,titleProperty:r,renderRoot:i}=e,a=(0,ms.default)(()=>{e.requestUpdate(),e.dispatchEvent(new CustomEvent(`changed`,{bubbles:!0}))},50),o=()=>a();if(t&&(t.hasListener(`change:length`)&&t?.un(`change:length`,o),t.on(`change:length`,o),t)){let a=i.querySelector(`ul`);ao(t,n,r,e),to(a,t,n,e)}}})))()}function _s(){return(_s=e((()=>{gs()})))()}var vs;function ys(){return(ys=e((()=>{u(),Nn(),$(),ds(),ps(),_s(),vs=class extends c{static properties={idProperty:{attribute:`id-property`},layers:{attribute:!1},map:{attribute:!1,state:!0},titleProperty:{attribute:`title-property`,type:String},showLayerZoomState:{attribute:`show-layer-zoom-state`,type:Boolean},tools:{attribute:!1},unstyled:{type:Boolean},noShadow:{type:Boolean},toolsAsList:{type:Boolean},globallyExclusiveLayers:{type:Boolean},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{attribute:!1,type:Array}};constructor(){super(),this.idProperty=`id`,this.layers=null,this.map=null,this.tools=void 0,this.titleProperty=`title`,this.showLayerZoomState=!1,this.unstyled=!1,this.noShadow=!1,this.toolsAsList=!1,this.toolsAutoExpand=!1,this.globallyExclusiveLayers=!1,this.customEditorInterfaces=[],this.colormapRegistry=null}firstUpdated(){hs(this)}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}render(){let e=this.layers?Fo(this.layers).reverse():[];return a`
      <style>
        ${this.#e}
        ${!this.unstyled&&this.#t}
      </style>
      <ul class="list no-space">
        ${m(this.layers,()=>a`
            ${jn(e,e=>e,e=>a`
                <li
                  data-layer="${e.get(this.idProperty)}"
                  data-type="${uo(e,this.map)}"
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
                            .layerType=${uo(e,this.map)}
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
  `},customElements.define(`eox-layercontrol-layer-list`,vs)})))()}var bs;function xs(){return(xs=e((()=>{$(),bs=e=>{let t=e.querySelector(`select[name=optional]`),n=t?t.value:null,r=oo(e.layers.getArray(),`layerControlOptional`,!0).find(t=>(t.get(e.idProperty)||t.ol_uid)===n);r?.set(`layerControlOptional`,!1),r?.setVisible(!0),e.dispatchEvent(new CustomEvent(`changed`,{bubbles:!0,detail:r})),e.renderRoot.parentNode.querySelectorAll(`eox-layercontrol-layer-list`).forEach(e=>e.requestUpdate()),e.requestUpdate()}})))()}function Ss(){return(Ss=e((()=>{xs()})))()}var Cs;function ws(){return(ws=e((()=>{u(),$(),Ss(),Cs=class extends c{static properties={idProperty:{attribute:`id-property`},layers:{attribute:!1},titleProperty:{attribute:`title-property`,type:String},unstyled:{type:Boolean},noShadow:{type:Boolean}};constructor(){super(),this.idProperty=`id`,this.layers=null,this.titleProperty=`title`,this.unstyled=!1,this.noShadow=!1}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}#e(){bs(this)}render(){let e=oo(this.layers.getArray(),`layerControlOptional`,!0);return a`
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
    `}},customElements.define(`eox-layercontrol-optional-list`,Cs)})))()}var Ts;function Es(){return(Es=e((()=>{Ts=(e,t)=>{t.jsonInput=e.target.value,t.requestUpdate()}})))()}var Ds;function Os(){return(Os=e((()=>{$(),_e(),Ds=e=>{let t=JSON.parse(`{"data":${Jr(e.jsonInput)}}`);Array.isArray(t.data)?t.data.forEach(t=>{e.eoxMap.addOrUpdateLayer(t)}):e.eoxMap.addOrUpdateLayer(t.data),e.jsonInput=null;let n=Oe(e,`eox-layercontrol`)||e;Ce(n,`add:layer`,{layers:t.data}),e.requestUpdate()}})))()}var ks;function As(){return(As=e((()=>{ks=(e,t)=>{t.urlInput=e.target.value,t.requestUpdate()}})))()}async function js(e){let t=e.urlInput;if(e.wmsCapabilities=null,e.searchLoad=!0,e.requestUpdate(),!t)return!1;if(Gr(t)===`XYZ`)return{Name:t};try{e.wmsCapabilities=await Ur(t)}catch{}finally{e.searchLoad=!1,e.requestUpdate()}return!1}function Ms(){return(Ms=e((()=>{$()})))()}var Ns;function Ps(){return(Ps=e((()=>{$(),Ns=(e,t)=>{let{Name:n}=e,r=Gr(t.urlInput)||`XYZ`,i={type:`Tile`,properties:{id:n,title:n},source:{type:r,url:t.urlInput,params:{LAYERS:n}}};t.jsonInput=JSON.stringify(i)}})))()}var Fs;function Is(){return(Is=e((()=>{Fs=(e,t)=>{t.open=e||null,t.urlInput=null,t.jsonInput=null,t.wmsCapabilities=null,t.requestUpdate()}})))()}function Ls(){return(Ls=e((()=>{Es(),Os(),As(),Ms(),Ps(),Is()})))()}var Rs;function zs(){return(zs=e((()=>{u(),ds(),ps(),$(),Ls(),Rs=class extends c{static properties={eoxMap:{attribute:!1,state:!0},unstyled:{type:Boolean},noShadow:{type:Boolean}};urlInput=null;jsonInput=null;open=null;searchLoad=!1;wmsCapabilities=null;constructor(){super(),this.eoxMap=null,this.unstyled=!1,this.noShadow=!1}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}#e(e){ks(e,this)}async#t(){let e=await js(this);e&&this.#n(e)}#n(e){Ns(e,this),Ds(this)}#r(){Ds(this)}#i(e){Ts(e,this)}#a(e){Fs(e,this)}render(){let e={add:a`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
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
      </svg>`},t=this.open?`open`:`close`,n=this.open===`url`,r=this.open===`json`,o=!Kr(this.urlInput)||this.searchLoad?!0:i;return a`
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
                  disabled=${!Yr(this.jsonInput)||i}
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
  `},customElements.define(`eox-layercontrol-add-layers`,Rs)})))()}var Bs;function Vs(){return(Vs=e((()=>{Bs=(e,t)=>{t.requestUpdate(),e.target.tagName===`EOX-LAYERCONTROL-LAYER-TOOLS`&&t.renderRoot.querySelector(`eox-layercontrol-optional-list`)?.requestUpdate()}})))()}var Hs;function Us(){return(Us=e((()=>{Pe(),Hs=e=>{let t=Le(e.for);return t&&t.map!==e.map&&(e.map=t.map),t}})))()}var Ws;function Gs(){return(Gs=e((()=>{u(),ys(),ws(),zs(),$(),Us(),Vs(),Me(),Ne(),_e(),_o(),Ie(),Ws=class extends c{static properties={for:{type:String},idProperty:{attribute:`id-property`},map:{attribute:!1,state:!0},titleProperty:{attribute:`title-property`,type:String},showLayerZoomState:{attribute:`show-layer-zoom-state`,type:Boolean},tools:{type:Array},addExternalLayers:{attribute:`add-external-layers`,type:Boolean},unstyled:{type:Boolean},styleOverride:{type:String},toolsAsList:{type:Boolean},globallyExclusiveLayers:{attribute:`globally-exclusive-layers`,type:Boolean},toolsAutoExpand:{attribute:`tools-auto-expand`,type:Boolean},colormapRegistry:{attribute:!1,type:Object},customEditorInterfaces:{type:Array}};#e;constructor(){super(),this.for=`eox-map`,this.idProperty=`id`,this.map=null,this.titleProperty=`title`,this.showLayerZoomState=!1,this.tools=[`info`,`opacity`,`datetime`,`config`,`remove`,`sort`],this.addExternalLayers=!1,this.unstyled=!1,this.styleOverride=``,this.toolsAsList=!1,this.globallyExclusiveLayers=!1,this.toolsAutoExpand=!1,this.customEditorInterfaces=[],this.colormapRegistry=null}firstUpdated(){this.eoxMap=Hs(this)}updated(e){e.has(`for`)&&(this.eoxMap=Hs(this))}get eoxMap(){return this.#e}set eoxMap(e){let t=this.#e;this.#e=e,this.requestUpdate(`eoxMap`,t)}#t(e){Bs(e,this);let t=!(!e.detail||`activity`in e.detail&&e.detail.activity===!1);Ae(this,`layerchange`,{detail:e.detail,activity:t,action:`layerchange`})}#n(e){Ae(this,`layerConfig:change`,{detail:e.detail,activity:e.detail?.isUser!==!1,action:`layerConfig:change`})}render(){let e=this.map?.getLayers().getArray(),t=e&&oo(e,`layerControlOptional`,!0)?.length>0;return a`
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
            @datetime:updated=${e=>Ro(e,this,e.isUser===!0)}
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
    ${Fe}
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
  `},customElements.define(`eox-layercontrol`,Ws)})))()}function Ks(e){let t=Js[e];if(t)return t;t=Js[e]=[];for(let e=0;e<128;e++){let n=String.fromCharCode(e);t.push(n)}for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t[r]=`%`+(`0`+r.toString(16).toUpperCase()).slice(-2)}return t}function qs(e,t){typeof t!=`string`&&(t=qs.defaultChars);let n=Ks(t);return e.replace(/(%[a-f0-9]{2})+/gi,function(e){let t=``;for(let r=0,i=e.length;r<i;r+=3){let a=parseInt(e.slice(r+1,r+3),16);if(a<128)t+=n[a];else{if((a&224)==192&&r+3<i){let n=parseInt(e.slice(r+4,r+6),16);if((n&192)==128){let e=a<<6&1984|n&63;t+=e<128?`��`:String.fromCharCode(e),r+=3;continue}}if((a&240)==224&&r+6<i){let n=parseInt(e.slice(r+4,r+6),16),i=parseInt(e.slice(r+7,r+9),16);if((n&192)==128&&(i&192)==128){let e=a<<12&61440|n<<6&4032|i&63;t+=e<2048||e>=55296&&e<=57343?`���`:String.fromCharCode(e),r+=6;continue}}if((a&248)==240&&r+9<i){let n=parseInt(e.slice(r+4,r+6),16),i=parseInt(e.slice(r+7,r+9),16),o=parseInt(e.slice(r+10,r+12),16);if((n&192)==128&&(i&192)==128&&(o&192)==128){let e=a<<18&1835008|n<<12&258048|i<<6&4032|o&63;e<65536||e>1114111?t+=`����`:(e-=65536,t+=String.fromCharCode(55296+(e>>10),56320+(e&1023))),r+=9;continue}}t+=`�`}}return t})}var Js;function Ys(){return(Ys=e((()=>{Js={},qs.defaultChars=`;/?:@&=+$,#`,qs.componentChars=``})))()}function Xs(e){let t=Qs[e];if(t)return t;t=Qs[e]=[];for(let e=0;e<128;e++){let n=String.fromCharCode(e);/^[0-9a-z]$/i.test(n)?t.push(n):t.push(`%`+(`0`+e.toString(16).toUpperCase()).slice(-2))}for(let n=0;n<e.length;n++)t[e.charCodeAt(n)]=e[n];return t}function Zs(e,t,n){typeof t!=`string`&&(n=t,t=Zs.defaultChars),n===void 0&&(n=!0);let r=Xs(t),i=``;for(let t=0,a=e.length;t<a;t++){let o=e.charCodeAt(t);if(n&&o===37&&t+2<a&&/^[0-9a-f]{2}$/i.test(e.slice(t+1,t+3)))i+=e.slice(t,t+3),t+=2;else if(o<128)i+=r[o];else if(o>=55296&&o<=57343){if(o>=55296&&o<=56319&&t+1<a){let n=e.charCodeAt(t+1);if(n>=56320&&n<=57343){i+=encodeURIComponent(e[t]+e[t+1]),t++;continue}}i+=`%EF%BF%BD`}else i+=encodeURIComponent(e[t])}return i}var Qs;function $s(){return($s=e((()=>{Qs={},Zs.defaultChars=`;/?:@&=+$,-_.!~*'()#`,Zs.componentChars=`-_.!~*'()`})))()}function ec(e){let t=``;return t+=e.protocol||``,t+=e.slashes?`//`:``,t+=e.auth?e.auth+`@`:``,e.hostname&&e.hostname.indexOf(`:`)!==-1?t+=`[`+e.hostname+`]`:t+=e.hostname||``,t+=e.port?`:`+e.port:``,t+=e.pathname||``,t+=e.search||``,t+=e.hash||``,t}function tc(){return(tc=e((()=>{})))()}function nc(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}function rc(e,t){if(e&&e instanceof nc)return e;let n=new nc;return n.parse(e,t),n}var ic,ac,oc,sc,cc,lc,uc,dc,fc,pc,mc,hc;function gc(){return(gc=e((()=>{ic=/^([a-z0-9.+-]+:)/i,ac=/:[0-9]*$/,oc=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,sc=[`{`,`}`,`|`,`\\`,`^`,"`",`<`,`>`,`"`,"`",` `,`\r`,`
`,`	`],cc=[`'`].concat(sc),lc=[`%`,`/`,`?`,`;`,`#`].concat(cc),uc=[`/`,`?`,`#`],dc=255,fc=/^[+a-z0-9A-Z_-]{0,63}$/,pc=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,mc={javascript:!0,"javascript:":!0},hc={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0},nc.prototype.parse=function(e,t){let n,r,i,a=e;if(a=a.trim(),!t&&e.split(`#`).length===1){let e=oc.exec(a);if(e)return this.pathname=e[1],e[2]&&(this.search=e[2]),this}let o=ic.exec(a);if(o&&(o=o[0],n=o.toLowerCase(),this.protocol=o,a=a.substr(o.length)),(t||o||a.match(/^\/\/[^@\/]+@[^@\/]+/))&&(i=a.substr(0,2)===`//`,i&&!(o&&mc[o])&&(a=a.substr(2),this.slashes=!0)),!mc[o]&&(i||o&&!hc[o])){let e=-1;for(let t=0;t<uc.length;t++)r=a.indexOf(uc[t]),r!==-1&&(e===-1||r<e)&&(e=r);let t,n;n=e===-1?a.lastIndexOf(`@`):a.lastIndexOf(`@`,e),n!==-1&&(t=a.slice(0,n),a=a.slice(n+1),this.auth=t),e=-1;for(let t=0;t<lc.length;t++)r=a.indexOf(lc[t]),r!==-1&&(e===-1||r<e)&&(e=r);e===-1&&(e=a.length),a[e-1]===`:`&&e--;let i=a.slice(0,e);a=a.slice(e),this.parseHost(i),this.hostname=this.hostname||``;let o=this.hostname[0]===`[`&&this.hostname[this.hostname.length-1]===`]`;if(!o){let e=this.hostname.split(/\./);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n&&!n.match(fc)){let r=``;for(let e=0,t=n.length;e<t;e++)n.charCodeAt(e)>127?r+=`x`:r+=n[e];if(!r.match(fc)){let r=e.slice(0,t),i=e.slice(t+1),o=n.match(pc);o&&(r.push(o[1]),i.unshift(o[2])),i.length&&(a=i.join(`.`)+a),this.hostname=r.join(`.`);break}}}}this.hostname.length>dc&&(this.hostname=``),o&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}let s=a.indexOf(`#`);s!==-1&&(this.hash=a.substr(s),a=a.slice(0,s));let c=a.indexOf(`?`);return c!==-1&&(this.search=a.substr(c),a=a.slice(0,c)),a&&(this.pathname=a),hc[n]&&this.hostname&&!this.pathname&&(this.pathname=``),this},nc.prototype.parseHost=function(e){let t=ac.exec(e);t&&(t=t[0],t!==`:`&&(this.port=t.substr(1)),e=e.substr(0,e.length-t.length)),e&&(this.hostname=e)}})))()}var _c=n({decode:()=>qs,encode:()=>Zs,format:()=>ec,parse:()=>rc});function vc(){return(vc=e((()=>{Ys(),$s(),gc()})))()}function yc(e){throw RangeError(Fc[e])}function bc(e,t){let n=[],r=e.length;for(;r--;)n[r]=t(e[r]);return n}function xc(e,t){let n=e.split(`@`),r=``;n.length>1&&(r=n[0]+`@`,e=n[1]),e=e.replace(Pc,`.`);let i=bc(e.split(`.`),t).join(`.`);return r+i}function Sc(e){let t=[],n=0,r=e.length;for(;n<r;){let i=e.charCodeAt(n++);if(i>=55296&&i<=56319&&n<r){let r=e.charCodeAt(n++);(r&64512)==56320?t.push(((i&1023)<<10)+(r&1023)+65536):(t.push(i),n--)}else t.push(i)}return t}var Cc,wc,Tc,Ec,Dc,Oc,kc,Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc,Rc,zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc;function Jc(){return(Jc=e((()=>{Cc=2147483647,wc=36,Tc=1,Ec=26,Dc=38,Oc=700,kc=72,Ac=128,jc=`-`,Mc=/^xn--/,Nc=/[^\0-\x7F]/,Pc=/[\x2E\u3002\uFF0E\uFF61]/g,Fc={overflow:`Overflow: input needs wider integers to process`,"not-basic":`Illegal input >= 0x80 (not a basic code point)`,"invalid-input":`Invalid input`},Ic=35,Lc=Math.floor,Rc=String.fromCharCode,zc=e=>String.fromCodePoint(...e),Bc=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:wc},Vc=function(e,t){return e+22+75*(e<26)-((t!=0)<<5)},Hc=function(e,t,n){let r=0;for(e=n?Lc(e/Oc):e>>1,e+=Lc(e/t);e>455;r+=wc)e=Lc(e/Ic);return Lc(r+36*e/(e+Dc))},Uc=function(e){let t=[],n=e.length,r=0,i=Ac,a=kc,o=e.lastIndexOf(jc);o<0&&(o=0);for(let n=0;n<o;++n)e.charCodeAt(n)>=128&&yc(`not-basic`),t.push(e.charCodeAt(n));for(let s=o>0?o+1:0;s<n;){let o=r;for(let t=1,i=wc;;i+=wc){s>=n&&yc(`invalid-input`);let o=Bc(e.charCodeAt(s++));o>=wc&&yc(`invalid-input`),o>Lc((Cc-r)/t)&&yc(`overflow`),r+=o*t;let c=i<=a?Tc:i>=a+Ec?Ec:i-a;if(o<c)break;let l=wc-c;t>Lc(Cc/l)&&yc(`overflow`),t*=l}let c=t.length+1;a=Hc(r-o,c,o==0),Lc(r/c)>Cc-i&&yc(`overflow`),i+=Lc(r/c),r%=c,t.splice(r++,0,i)}return String.fromCodePoint(...t)},Wc=function(e){let t=[];e=Sc(e);let n=e.length,r=Ac,i=0,a=kc;for(let n of e)n<128&&t.push(Rc(n));let o=t.length,s=o;for(o&&t.push(jc);s<n;){let n=Cc;for(let t of e)t>=r&&t<n&&(n=t);let c=s+1;n-r>Lc((Cc-i)/c)&&yc(`overflow`),i+=(n-r)*c,r=n;for(let n of e)if(n<r&&++i>Cc&&yc(`overflow`),n===r){let e=i;for(let n=wc;;n+=wc){let r=n<=a?Tc:n>=a+Ec?Ec:n-a;if(e<r)break;let i=e-r,o=wc-r;t.push(Rc(Vc(r+i%o,0))),e=Lc(i/o)}t.push(Rc(Vc(e,0))),a=Hc(i,c,s===o),i=0,++s}++i,++r}return t.join(``)},Gc=function(e){return xc(e,function(e){return Mc.test(e)?Uc(e.slice(4).toLowerCase()):e})},Kc=function(e){return xc(e,function(e){return Nc.test(e)?`xn--`+Wc(e):e})},qc={version:`2.3.1`,ucs2:{decode:Sc,encode:zc},decode:Uc,encode:Wc,toASCII:Kc,toUnicode:Gc}})))()}export{St as S,kn as _,gc as a,Ht as b,tc as c,qs as d,Ys as f,Mn as g,jn as h,_c as i,Zs as l,Nn as m,qc as n,rc as o,Gs as p,vc as r,ec as s,Jc as t,$s as u,On as v,xt as x,Bt as y};