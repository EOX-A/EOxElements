// ../../node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map(((e) => e instanceof CSSStyleSheet ? e : e.styleSheet));
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, s = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: c, defineProperty: l, getOwnPropertyDescriptor: u, getOwnPropertyNames: d, getOwnPropertySymbols: f, getPrototypeOf: p } = Object, m = globalThis, h = m.trustedTypes, g = h ? h.emptyScript : "", _ = m.reactiveElementPolyfillSupport, v = (e, t) => e, y = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? g : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, b = (e, t) => !c(e, t), ee = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	useDefault: !1,
	hasChanged: b
};
Symbol.metadata ??= Symbol("metadata"), m.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var x = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ee) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && l(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = u(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? ee;
	}
	static _$Ei() {
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = p(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
			let e = this.properties, t = [...d(e), ...f(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(s(e));
		} else e !== void 0 && t.push(s(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise(((e) => this.enableUpdating = e)), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach(((e) => e(this)));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return o(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach(((e) => e.hostConnected?.()));
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach(((e) => e.hostDisconnected?.()));
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? y : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? y : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n) {
		if (e !== void 0) {
			let r = this.constructor, i = this[e];
			if (n ??= r.getPropertyOptions(e), !((n.hasChanged ?? b)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach(((e) => e.hostUpdate?.())), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach(((e) => e.hostUpdated?.())), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach(((e) => this._$ET(e, this[e]))), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[v("elementProperties")] = /* @__PURE__ */ new Map(), x[v("finalized")] = /* @__PURE__ */ new Map(), _?.({ ReactiveElement: x }), (m.reactiveElementVersions ??= []).push("2.1.1");
// ../../node_modules/lit-html/lit-html.js
var S = globalThis, C = S.trustedTypes, te = C ? C.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ne = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, T = "?" + w, re = `<${T}>`, E = document, D = () => E.createComment(""), O = (e) => e === null || typeof e != "object" && typeof e != "function", k = Array.isArray, ie = (e) => k(e) || typeof e?.[Symbol.iterator] == "function", ae = "[ 	\n\f\r]", A = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, oe = /-->/g, se = />/g, j = RegExp(`>|${ae}(?:([^\\s"'>=/]+)(${ae}*=${ae}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), ce = /'/g, le = /"/g, ue = /^(?:script|style|textarea|title)$/i, de = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), M = Symbol.for("lit-noChange"), N = Symbol.for("lit-nothing"), fe = /* @__PURE__ */ new WeakMap(), P = E.createTreeWalker(E, 129);
function pe(e, t) {
	if (!k(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return te === void 0 ? t : te.createHTML(t);
}
var me = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = A;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === A ? c[1] === "!--" ? o = oe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = j) : (ue.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = j) : o = se : o === j ? c[0] === ">" ? (o = i ?? A, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? j : c[3] === "\"" ? le : ce) : o === le || o === ce ? o = j : o === oe || o === se ? o = A : (o = j, i = void 0);
		let d = o === j && e[t + 1].startsWith("/>") ? " " : "";
		a += o === A ? n + re : l >= 0 ? (r.push(s), n.slice(0, l) + ne + n.slice(l) + w + d) : n + w + (l === -2 ? t : d);
	}
	return [pe(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, he = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = me(t, n);
		if (this.el = e.createElement(l, r), P.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = P.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ne)) {
					let t = u[o++], n = i.getAttribute(e).split(w), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ye : r[1] === "?" ? be : r[1] === "@" ? xe : ve
					}), i.removeAttribute(e);
				} else e.startsWith(w) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ue.test(i.tagName)) {
					let e = i.textContent.split(w), t = e.length - 1;
					if (t > 0) {
						i.textContent = C ? C.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], D()), P.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], D());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === T) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(w, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += w.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = E.createElement("template");
		return n.innerHTML = e, n;
	}
};
function F(e, t, n = e, r) {
	if (t === M) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = O(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = F(e, i._$AS(e, t.values), i, r)), t;
}
var ge = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? E).importNode(t, !0);
		P.currentNode = r;
		let i = P.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new _e(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Se(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = P.nextNode(), a++);
		}
		return P.currentNode = E, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, _e = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = N, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = F(this, e, t), O(e) ? e === N || e == null || e === "" ? (this._$AH !== N && this._$AR(), this._$AH = N) : e !== this._$AH && e !== M && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ie(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== N && O(this._$AH) ? this._$AA.nextSibling.data = e : this.T(E.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = he.createElement(pe(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ge(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = fe.get(e.strings);
		return t === void 0 && fe.set(e.strings, t = new he(e)), t;
	}
	k(t) {
		k(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(D()), this.O(D()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = e.nextSibling;
			e.remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, ve = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = N, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = N;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = F(this, e, t, 0), a = !O(e) || e !== this._$AH && e !== M, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = F(this, r[n + o], t, o), s === M && (s = this._$AH[o]), a ||= !O(s) || s !== this._$AH[o], s === N ? e = N : e !== N && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === N ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ye = class extends ve {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === N ? void 0 : e;
	}
}, be = class extends ve {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== N);
	}
}, xe = class extends ve {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = F(this, e, t, 0) ?? N) === M) return;
		let n = this._$AH, r = e === N && n !== N || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== N && (n === N || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Se = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		F(this, e);
	}
};
(0, S.litHtmlPolyfillSupport)?.(he, _e), (S.litHtmlVersions ??= []).push("3.3.1");
var Ce = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new _e(t.insertBefore(D(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, we = globalThis, Te = class extends x {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ce(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return M;
	}
};
Te._$litElement$ = !0, Te.finalized = !0, we.litElementHydrateSupport?.({ LitElement: Te }), (0, we.litElementPolyfillSupport)?.({ LitElement: Te }), (we.litElementVersions ??= []).push("4.2.1");
// src/style.js
var Ee = "\n/* Minimal subset of driver.js CSS */\n.driver-popover {\n  all: unset;\n  box-sizing: border-box;\n  color: #2d2d2d;\n  margin: 0;\n  padding: 15px;\n  border-radius: 5px;\n  min-width: 250px;\n  max-width: 300px;\n  box-shadow: 0 1px 10px #0006;\n  z-index: 1000000000;\n  position: fixed;\n  top: 0;\n  right: 0;\n  background-color: #fff;\n}\n.driver-fade .driver-popover {\n  animation: animate-fade-in 0.2s;\n}\n.driver-fade .driver-overlay {\n  animation: animate-fade-in 0.2s ease-in-out;\n}\n.driver-overlay path {\n  shape-rendering: crispEdges;\n}\n.driver-active .driver-overlay,\n.driver-active * {\n  pointer-events: none;\n}\n.driver-popover-arrow-side-top.driver-popover-arrow-align-start,\n.driver-popover-arrow-side-bottom.driver-popover-arrow-align-start {\n  left: 15px;\n}\n.driver-active .driver-active-element,\n.driver-active .driver-active-element *,\n.driver-popover,\n.driver-popover * {\n  pointer-events: auto;\n}\n.driver-popover-arrow {\n  content: \"\";\n  position: absolute;\n  border: 5px solid #fff;\n}\n.driver-popover-arrow-side-bottom {\n  bottom: 100%;\n  border-left-color: transparent;\n  border-top-color: transparent;\n  border-right-color: transparent;\n  transform: translateY(1px);\n}\n.driver-popover-arrow-side-top {\n  top: 100%;\n  border-left-color: transparent;\n  border-bottom-color: transparent;\n  border-right-color: transparent;\n  transform: translateY(-1px);\n}\n\n/* Custom */\n.driver-popover-close-btn {\n  z-index: 1;\n  outline: none !important;\n}\n.driver-popover-description {\n  margin-top: 1rem;\n  font-size: .75rem;\n  line-height: 1.5rem;\n  letter-spacing: .0313rem;\n}\n.driver-popover .driver-popover-footer {\n  display: flex;\n  align-items: center;\n  background: unset;\n  min-block-size: unset;\n  padding: unset;\n  flex-direction: row;\n}\n.driver-popover .driver-popover-footer > .driver-popover-progress-text {\n  white-space: nowrap;\n  align-items: center;\n  margin-top: 0px !important;\n  margin-right: 0px !important;\n  font-size: .75rem;\n}\n.driver-popover nav {\n  margin-block-start: 0px !important;\n}\n.driver-popover .driver-popover-footer {\n  margin-top: 16px;\n  gap: 4px;\n}\n.driver-popover .driver-popover-footer > nav {\n  gap: 4px;\n}\n", De = "@import \"https://eox.at/fonts/inter/inter.css\";@import \"https://eox.at/fonts/materialdesignicons/materialdesignicons.min.css\";:root{--size:1rem;--font:Inter, Roboto, \"Helvetica Neue\", \"Arial Nova\", \"Nimbus Sans\", \"Noto Sans\", Arial, sans-serif;--font-icon:\"Material Symbols Outlined\";--speed1:.1s;--speed2:.2s;--speed3:.3s;--speed4:.4s;--active:#80808031;--overlay:#00000080;--elevate1:0 .125rem .125rem 0 #00000052;--elevate2:0 .25rem .5rem 0 #0006;--elevate3:0 .375rem .75rem 0 #0000007a;--top:env(safe-area-inset-top);--bottom:env(safe-area-inset-bottom);--left:env(safe-area-inset-left);--right:env(safe-area-inset-right)}html{font-size:var(--size)}body{color:var(--on-surface);background-color:var(--surface);font-family:var(--font);letter-spacing:.0313rem;font-size:.875rem;line-height:1.5rem;overflow-x:hidden}@media (pointer:fine){body ::-webkit-scrollbar{background:0 0;block-size:.4rem;inline-size:.4rem}body ::-webkit-scrollbar-thumb{background:0 0;block-size:.4rem;inline-size:.4rem}body ::-webkit-scrollbar-button{background:0 0;block-size:.4rem;inline-size:.4rem}body :is(:focus,:hover)::-webkit-scrollbar-thumb{background:var(--outline);border-radius:1rem}body :has(:focus,:hover)::-webkit-scrollbar-thumb{background:var(--outline);border-radius:1rem}}@media (pointer:coarse){:is(body:has(dialog[open],dialog.active),body:has(input[type=range]:focus)){overflow:hidden}}body.dark{--primary:#cfbcff;--on-primary:#381e72;--primary-container:#4f378a;--on-primary-container:#e9ddff;--secondary:#cbc2db;--on-secondary:#332d41;--secondary-container:#4a4458;--on-secondary-container:#e8def8;--tertiary:#efb8c8;--on-tertiary:#4a2532;--tertiary-container:#633b48;--on-tertiary-container:#ffd9e3;--error:#ffb4ab;--on-error:#690005;--error-container:#93000a;--on-error-container:#ffb4ab;--background:#1c1b1e;--on-background:#e6e1e6;--surface:#141316;--on-surface:#e6e1e6;--surface-variant:#49454e;--on-surface-variant:#cac4cf;--outline:#948f99;--outline-variant:#49454e;--shadow:#000;--scrim:#000;--inverse-surface:#e6e1e6;--inverse-on-surface:#313033;--inverse-primary:#6750a4;--surface-dim:#141316;--surface-bright:#3a383c;--surface-container-lowest:#0f0e11;--surface-container-low:#1c1b1e;--surface-container:#201f22;--surface-container-high:#2b292d;--surface-container-highest:#363438}@font-face{font-family:Material Symbols Outlined;font-style:normal;font-weight:400;font-display:swap;src:url(/material-symbols-outlined.woff2)format(\"woff2\"),url(https://cdn.jsdelivr.net/npm/beercss@4.0.16/dist/cdn/material-symbols-outlined.woff2)format(\"woff2\")}@font-face{font-family:Material Symbols Rounded;font-style:normal;font-weight:400;font-display:swap;src:url(/material-symbols-rounded.woff2)format(\"woff2\"),url(https://cdn.jsdelivr.net/npm/beercss@4.0.16/dist/cdn/material-symbols-rounded.woff2)format(\"woff2\")}@font-face{font-family:Material Symbols Sharp;font-style:normal;font-weight:400;font-display:swap;src:url(/material-symbols-sharp.woff2)format(\"woff2\"),url(https://cdn.jsdelivr.net/npm/beercss@4.0.16/dist/cdn/material-symbols-sharp.woff2)format(\"woff2\")}@font-face{font-family:Material Symbols Subset;font-style:normal;font-weight:400;font-display:swap;src:url(/material-symbols-subset.woff2)format(\"woff2\"),url(https://cdn.jsdelivr.net/npm/beercss@4.0.16/dist/cdn/material-symbols-subset.woff2)format(\"woff2\")}*{-webkit-tap-highlight-color:transparent;vertical-align:middle;color:inherit;border-radius:inherit;box-sizing:border-box;margin:0;padding:0;position:relative}:after,:before{all:unset}label{vertical-align:baseline;font-size:.75rem}a,b,i,span,strong,em,code{vertical-align:baseline}a,button,.button{cursor:pointer;outline:inherit;border:none;justify-content:center;align-items:center;font-family:inherit;text-decoration:none;display:inline-flex}:is(nav,.tabs,.field)>a,button,.button,.chip,i,label{-webkit-user-select:none;user-select:none}:not(.grid,nav,.row)>:not(progress.max)+:is(address,article,blockquote,code,.field,fieldset,form,.grid,h1,h2,h3,h4,h5,h6,nav,ol,p,pre,.row,section,aside,table,.tabs,ul):not([class*=margin],.right,.left,.top,.bottom){margin-block-start:1rem}:has(>[class*=margin]){padding:.1px}:is(a,button,.button,.chip,summary):focus-visible{outline:.125rem solid var(--primary);outline-offset:.25rem}:is(nav,.row,li).group>:focus-visible{z-index:1}:is(button,.button,.chip)>:is(span,i,img,svg){pointer-events:none}div:is(:not([class]),[class=active]):has(>:not(.responsive)~:is(menu,.tooltip,input)){display:inline-flex}.middle-align{display:flex;align-items:center!important}.bottom-align{display:flex;align-items:flex-end!important}.top-align{display:flex;align-items:flex-start!important}.left-align{text-align:start;justify-content:flex-start!important}.right-align{text-align:end;justify-content:flex-end!important}.center-align{text-align:center;justify-content:center!important}[class*=blur],[class*=blur].light{--_blur:1rem;-webkit-backdrop-filter:blur(var(--_blur));backdrop-filter:blur(var(--_blur));color:var(--on-surface);background-color:#ffffff80!important}.dark [class*=blur],[class*=blur].dark{background-color:#00000080!important}.small-blur{--_blur:.5rem}.large-blur{--_blur:1.5rem}.horizontal{gap:1rem;display:inline-flex;flex-direction:row!important;inline-size:auto!important;max-inline-size:none!important}.horizontal>*{margin-block:0!important}.vertical{display:flex;flex-direction:column!important}:is(a,button,.button,.chip).vertical{gap:.25rem;padding-block:.5rem;display:inline-flex;block-size:auto!important;max-block-size:none!important}.vertical>*{margin-inline:0!important}.no-elevate{box-shadow:none!important}.small-elevate,.elevate{box-shadow:var(--elevate1)!important}.medium-elevate{box-shadow:var(--elevate2)!important}.large-elevate{box-shadow:var(--elevate3)!important}.round,[class*=-round]{--_round:2rem;border-radius:var(--_round)!important}.small-round{--_round:.5rem}.large-round{--_round:3.5rem}.no-round,.square,.top-round,.bottom-round,.left-round,.right-round{border-radius:.5rem!important}.top-round{border-start-start-radius:var(--_round)!important;border-start-end-radius:var(--_round)!important}.bottom-round{border-end-end-radius:var(--_round)!important;border-end-start-radius:var(--_round)!important}.left-round{border-start-start-radius:var(--_round)!important;border-end-start-radius:var(--_round)!important}.right-round{border-start-end-radius:var(--_round)!important;border-end-end-radius:var(--_round)!important}.circle:not(.extend){border-radius:50%}:is(.circle,.square):is(button,.button,.chip){block-size:var(--_size);inline-size:var(--_size);padding:0}:is(.circle,.square)>span:not([class]){display:none}:is(.circle,.square).round{border-radius:1rem!important}.border:not(table,.field,.list,menu,article){box-sizing:border-box;border:.0625rem solid var(--outline);box-shadow:none;background-color:#0000}.no-border{border-color:#0000!important}.margin,[class*=-margin]:not(.left-margin,.right-margin,.top-margin,.bottom-margin,.horizontal-margin,.vertical-margin){margin:var(--_margin)!important}.margin,[class*=-margin]{--_margin:1rem}.no-margin{--_margin:0}.auto-margin{--_margin:auto}.tiny-margin{--_margin:.25rem}.small-margin{--_margin:.5rem}.large-margin{--_margin:1.5rem}.left-margin,.horizontal-margin{margin-inline-start:var(--_margin)!important}.right-margin,.horizontal-margin{margin-inline-end:var(--_margin)!important}.top-margin,.vertical-margin{margin-block-start:var(--_margin)!important}.bottom-margin,.vertical-margin{margin-block-end:var(--_margin)!important}.no-opacity{opacity:1!important}.opacity{opacity:0!important}.small-opacity{opacity:.75!important}.medium-opacity{opacity:.5!important}.large-opacity{opacity:.25!important}.padding,[class*=-padding]:not(.left-padding,.right-padding,.top-padding,.bottom-padding,.horizontal-padding,.vertical-padding){padding:var(--_padding)!important}.padding,[class*=-padding]{--_padding:1rem}.no-padding{--_padding:0!important}.tiny-padding{--_padding:.25rem!important}.small-padding{--_padding:.5rem!important}.large-padding{--_padding:1.5rem!important}.left-padding,.horizontal-padding{padding-inline-start:var(--_padding)!important}.right-padding,.horizontal-padding{padding-inline-end:var(--_padding)!important}.top-padding,.vertical-padding{padding-block-start:var(--_padding)!important}.bottom-padding,.vertical-padding{padding-block-end:var(--_padding)!important}.front{z-index:10!important}.back{z-index:-10!important}.left{inset-inline-start:0}.right{inset-inline-end:0}.top{inset-block-start:0}.bottom{inset-block-end:0}.center{inset-inline-start:50%;transform:translate(-50%)}[dir=rtl] .center{transform:translate(50%)}.middle{inset-block-start:50%;transform:translateY(-50%)}.middle.center{transform:translate(-50%,-50%)}[dir=rtl] .middle.center{transform:translate(50%,-50%)}.ripple{--_duration:.6s}.fast-ripple{--_duration:.2s}.slow-ripple{--_duration:1.8s}.ripple-js{pointer-events:none;position:absolute;inset:0;overflow:hidden}.ripple-js>div{opacity:.3;animation:to-ripple var(--_duration) linear;background:currentColor;border-radius:50%;position:absolute;transform:scale(0)}@keyframes to-ripple{to{opacity:0;transform:scale(4)}}.scroll{overflow:auto}.no-scroll{overflow:hidden}.shadow{background-color:#00000050}:is(.left-shadow,.right-shadow,.top-shadow,.bottom-shadow){background-color:#0000!important}.left-shadow{background-image:linear-gradient(90deg,#000,#0000)!important}.right-shadow{background-image:linear-gradient(270deg,#000,#0000)!important}.bottom-shadow{background-image:linear-gradient(#0000,#000)!important}.top-shadow{background-image:linear-gradient(#000,#0000)!important}[class*=-width]{max-inline-size:100%}.auto-width{inline-size:auto}.small-width{inline-size:12rem!important}.medium-width{inline-size:24rem!important}.large-width{inline-size:36rem!important}.auto-height{block-size:auto}.small-height{block-size:12rem!important}.medium-height{block-size:24rem!important}.large-height{block-size:36rem!important}.wrap{white-space:normal;display:block}.no-wrap:not(menu){white-space:nowrap;display:flex}.tiny-space:not(nav,.row,.grid,table,.tooltip,.list,menu,.shape){block-size:.5rem}:is(.space,.small-space):not(nav,.row,.grid,table,.tooltip,.list,menu,.shape){block-size:1rem}.medium-space:not(nav,.row,.grid,table,.tooltip,.list,menu,.shape){block-size:2rem}.large-space:not(nav,.row,.grid,table,.tooltip,.list,menu,.shape){block-size:3rem}.extra-space:not(nav,.row,.grid,table,.tooltip,.list,menu,.shape){block-size:4rem}.responsive{inline-size:-webkit-fill-available;inline-size:-moz-available}@media only screen and (width<=600px){:is(.m,.l):not(.s){display:none!important}}@media only screen and (width>=601px) and (width<=992px){:is(.s,.l):not(.m){display:none!important}}@media only screen and (width>=993px){:is(.m,.s):not(.l){display:none!important}}h1,h2,h3,h4,h5,h6,.h1,.h2,.h3,.h4,.h5,.h6{align-items:center;font-weight:400;line-height:normal;display:block}h1,.h1{font-size:3.5625rem}h2,.h2{font-size:2.8125rem}h3,.h3{font-size:2.25rem}h4,.h4{font-size:2rem}h5,.h5{font-size:1.75rem}h6,.h6{font-size:1.5rem}:is(h1,.h1).small{font-size:3.0625rem}:is(h2,.h2).small{font-size:2.3125rem}:is(h3,.h3).small{font-size:1.75rem}:is(h4,.h4).small{font-size:1.5rem}:is(h5,.h5).small{font-size:1.25rem}:is(h6,.h6).small{font-size:1rem}:is(h1,.h1).large{font-size:4.0625rem}:is(h2,.h2).large{font-size:3.3125rem}:is(h3,.h3).large{font-size:2.75rem}:is(h4,.h4).large{font-size:2.5rem}:is(h5,.h5).large{font-size:2.25rem}:is(h6,.h6).large{font-size:2rem}.link{color:var(--primary)!important}.inverse-link{color:var(--inverse-primary)!important}.truncate{text-overflow:ellipsis;flex:inherit;overflow:hidden;white-space:nowrap!important}.truncate>*{white-space:nowrap!important}.small-text{font-size:.75rem}.medium-text{font-size:.875rem}.large-text{font-size:1rem}.upper{text-transform:uppercase}.lower{text-transform:lowercase}.capitalize{text-transform:capitalize}.bold{font-weight:700}.overline{text-decoration:line-through}.underline{text-decoration:underline}.italic{font-style:italic}p{margin:.5rem 0}.no-line{line-height:normal}.tiny-line{line-height:1.25rem}.small-line{line-height:1.5rem}.medium-line{line-height:1.75rem}.large-line{line-height:2rem}.extra-line{line-height:2.25rem}pre{background-color:var(--surface-container);white-space:pre-wrap;border-inline-start:.25rem solid var(--primary);border-radius:0;padding:1rem;font-family:inherit}blockquote{border-inline-start:.25rem solid var(--primary);border-radius:0;padding:1rem;font-family:inherit}code{background-color:var(--surface-container);white-space:pre-wrap;border-radius:0;padding:.25rem}pre>code,blockquote>code{padding:0}.scroll>code{white-space:pre}pre:has(>code){text-align:start;direction:ltr}sub{vertical-align:sub}sup{vertical-align:super}:is(.wave,.chip,.button,button,nav.tabbed>a,.tabs>a,nav.toolbar>a):not(.slow-ripple,.ripple,.fast-ripple):after,nav:is(.left,.right,.bottom,.top).max>a:after,nav:is(.left,.right,.bottom,.top).max>:is(ol,ul)>li>a:after,nav:is(.left,.right,.bottom,.top):not(.max)>a>i:after,nav:is(.left,.right,.bottom,.top):not(.max)>:is(ol,ul)>li>a>i:after{content:\"\";z-index:1;border-radius:inherit;opacity:0;pointer-events:none;background-image:radial-gradient(circle,currentColor 1%,#0000 1%);background-position:50%;block-size:100%;inline-size:100%;transition:none;position:absolute;inset:0}:is(.wave,.chip,.button,button,nav.tabbed>a,.tabs>a,nav.toolbar>a):not(.slow-ripple,.ripple,.fast-ripple):is(:focus-visible,:hover):after,nav:is(.left,.right,.bottom,.top).max>a:not(.button,.chip):is(:focus-visible,:hover):after,nav:is(.left,.right,.bottom,.top).max>:is(ol,ul)>li>a:not(.button,.chip):is(:focus-visible,:hover):after,nav:is(.left,.right,.bottom,.top):not(.max)>a:not(.button,.chip):is(:focus-visible,:hover)>i:after,nav:is(.left,.right,.bottom,.top):not(.max)>:is(ol,ul)>li>a:not(.button,.chip):is(:focus-visible,:hover)>i:after{opacity:.1;transition:background-size var(--speed2) linear;background-size:22500%}:is(.wave,.chip,.button,button,nav.tabbed>a,.tabs>a,nav.toolbar>a,nav.max>a):not(.slow-ripple,.ripple,.fast-ripple):active:after,nav:is(.left,.right,.bottom,.top).max>a:active:after,nav:is(.left,.right,.bottom,.top).max>:is(ol,ul)>li>a:active:after,nav:is(.left,.right,.bottom,.top):not(.max)>a:active>i:after,nav:is(.left,.right,.bottom,.top):not(.max)>:is(ol,ul)>li>a:active>i:after{opacity:0;background-size:0%;transition:none}.no-wave:after,.no-wave:is(:hover,:active):after{display:none}.zoom,.tiny-zoom{zoom:2}.small-zoom{zoom:3}.medium-zoom{zoom:4}.large-zoom{zoom:5}.extra-zoom{zoom:6}.badge{--_x:0;--_y:-100%;text-transform:none;z-index:2;background-color:var(--error);min-block-size:1rem;min-inline-size:1rem;color:var(--on-error);transform:translate(var(--_x,50%),var(--_y,-50%));font-size:.6875rem;line-height:normal;font-family:var(--font);border-radius:1rem;justify-content:center;align-items:center;padding:0 .25rem;display:inline-flex;position:absolute;inset:50% auto auto 50%}.badge.top{--_y:-100%}.badge.bottom{--_y:0}.badge.left{--_x:-100%}.badge.right{--_x:0}.badge.border{border-color:var(--error);color:var(--error);background-color:var(--surface)}.badge:is(.circle,.square){text-align:center;border-radius:1rem;block-size:auto;inline-size:auto;padding:0 .25rem}.badge.square{border-radius:0}.badge.min>*{display:none}.badge.min{clip-path:circle(18.75%)}nav:is(.left,.right,.top,.bottom)>a>.badge,nav:is(.left,.right,.top,.bottom)>:is(ol,ul)>li>a>.badge{inset:1rem auto auto 50%}.badge.none{margin:0 .125rem;position:relative;transform:none;inset:auto!important}header,footer{border-radius:0;align-content:center;padding:0 1rem;display:grid}:is(dialog,article)>:is(header,footer){padding-inline:0;inset:0}header{min-block-size:4rem}footer{min-block-size:5rem}:is(header,footer,menu>*).fixed{z-index:11;background-color:inherit;position:sticky;inset:0}header.fixed{inset:calc(-1 * var(--_padding,0)) 0 0 0;margin-block-start:calc(-1 * var(--_padding,0))}footer.fixed{inset:0 0 calc(-1 * var(--_padding,0)) 0;margin-block-end:calc(-1 * var(--_padding,0))}:is(header,footer).fixed.min{margin-inline:auto}dialog>:is(header,footer){background:0 0}dialog>:is(header,footer).fixed{background-color:inherit}:is(main,header,footer,section).responsive{max-inline-size:min(100vw,75rem);margin:0 auto}:is(main,header,footer,section).responsive.max{max-inline-size:none}:has(>main)>:is(header,footer).fixed{box-sizing:content-box;z-index:12;position:sticky;inset:0;transform:none}:has(>main)>header{padding-block-start:var(--top,0)}:has(>main)>footer{padding-block-end:var(--bottom,0)}nav.top~header,nav.bottom~footer{padding-block:0}nav.top~header.fixed{inset-block:calc(var(--top,0) + 4.5rem) 0}nav.bottom~footer.fixed{inset-block:0 calc(var(--bottom,0) + 4.5rem)}:is(nav,.row)>header{background-color:inherit}.button,button{--_padding:1rem;--_size:2.5rem;box-sizing:content-box;block-size:var(--_size);color:var(--on-primary);padding:0 var(--_padding);background-color:var(--primary);border-radius:var(--_size);transition:transform var(--speed3),border-radius var(--speed2),padding var(--speed3);-webkit-user-select:none;user-select:none;justify-content:center;align-items:center;gap:.5rem;font-size:.875rem;font-weight:500;line-height:normal;display:inline-flex}:is(button,.button).small{--_size:2rem;--_padding:.75rem}:is(button,.button).large{--_size:3rem;--_padding:1.25rem}:is(.button,button):is(.extra,.extend){--_size:3.5rem;--_padding:1.5rem;font-size:1rem}:is(button,.button):is(.square,.circle){--_padding:0}:is(button,.button).border{border-color:var(--outline-variant);color:var(--primary)}.extend>span:not([class]){display:none}.extend:is(:hover,.active){--_padding:1.5rem;inline-size:auto;padding:0 var(--_padding)}.extend:is(:hover,.active)>i+span{display:inherit;margin-inline-start:var(--_padding)}.extend:is(:hover,.active)>:is(img,svg)+span{display:inherit;margin-inline-start:calc(1rem + var(--_padding,0))}:is(.button,button)[disabled]{opacity:.5;cursor:not-allowed}.button[disabled]{pointer-events:none}:is(.button,button)[disabled]:before,:is(.button,button)[disabled]:after{display:none}:is(.button,button):not(.chip,.extend).fill{background-color:var(--secondary-container)!important;color:var(--on-secondary-container)!important}:is(.button,button):not(.chip,.extend).active{background-color:var(--primary-container);color:var(--on-primary-container)}:is(.button,button):not(.chip,.extend).fill.active{background-color:var(--secondary)!important;color:var(--on-secondary)!important}:is(.button,button):not(.chip,.extend).border.active{background-color:var(--inverse-surface)!important;color:var(--inverse-on-surface)!important;border-color:var(--inverse-surface)!important}:is(.button,button):not(.chip):active,:is(.button,button):not(.chip).active{border-radius:.5rem!important}article{--_padding:1rem;box-shadow:var(--elevate1);background-color:var(--surface-container-low);color:var(--on-surface);padding:var(--_padding);transition:transform var(--speed3),border-radius var(--speed3),padding var(--speed3);border-radius:.75rem;display:block}article.small{block-size:12rem}article.medium{block-size:20rem}article.large{block-size:32rem}article.border{box-shadow:none;border:.0625rem solid var(--outline-variant)}.chip{--_padding:.75rem;--_size:2rem;box-sizing:border-box;block-size:var(--_size);min-inline-size:var(--_size);border:.0625rem solid var(--outline-variant);color:var(--on-surface-variant);padding:0 var(--_padding);text-transform:none;transition:transform var(--speed3),border-radius var(--speed3),padding var(--speed3);-webkit-user-select:none;user-select:none;letter-spacing:normal;background-color:#0000;border-radius:.5rem;justify-content:center;align-items:center;gap:.5rem;font-size:.875rem;font-weight:500;line-height:normal;display:inline-flex}.chip.medium{--_size:2.5rem;--_padding:1rem}.chip.large{--_padding:1.25rem;--_size:3rem}.chip.fill{border:none}dialog{--_padding:1.5rem;--_top:calc(var(--_padding,0) + var(--top,0));--_bottom:calc(var(--_padding,0) + var(--bottom,0));visibility:hidden;opacity:0;box-shadow:var(--elevate2);color:var(--on-surface);background-color:var(--surface-container-high);padding:var(--_padding);z-index:100;max-block-size:80%;min-inline-size:20rem;max-inline-size:100%;transition:all var(--speed3),0s background-color;border:none;border-radius:1.75rem;outline:none;display:block;position:fixed;inset:10% auto auto 50%;overflow:hidden auto;transform:translate(-50%,-4rem)}dialog.small{block-size:25%;inline-size:25%}dialog.medium{block-size:50%;inline-size:50%}dialog.large{block-size:75%;inline-size:75%}dialog:is(.active,[open]){visibility:visible;opacity:1;transform:translate(-50%)}dialog:popover-open{visibility:visible;opacity:1;transform:translate(-50%)}dialog:is(.top,.right,.bottom,.left,.max){--_padding:1rem}dialog:is(.top,.bottom){opacity:1;block-size:auto;max-block-size:100%;inline-size:100%;min-inline-size:auto}dialog.top{border-radius:0 0 1rem 1rem;padding-block-start:var(--_top);inset:0 auto auto 0;transform:translateY(-100%)}dialog.bottom{border-radius:1rem 1rem 0 0;padding-block-end:var(--_bottom);inset:auto auto 0 0;transform:translateY(100%)}dialog:is(.left,.right){opacity:1;background-color:var(--surface);block-size:100%;max-block-size:100%;inline-size:auto;padding-block:var(--_top) var(--_bottom);inset:0 auto auto 0}[dir=rtl] dialog.right,dialog.left{border-radius:0 1rem 1rem 0;inset:0 auto auto 0;transform:translate(-100%)}[dir=rtl] dialog.left,dialog.right{border-radius:1rem 0 0 1rem;inset:0 0 auto auto;transform:translate(100%)}dialog.max{background-color:var(--surface);block-size:100%;max-block-size:100%;inline-size:100%;max-inline-size:100%;padding-block:var(--_top) var(--_bottom);border-radius:0;inset:0 auto auto 0;transform:translateY(4rem)}dialog:is(.active,[open]):is(.left,.right,.top,.bottom,.max){transform:translate(0)}dialog:popover-open:is(.left,.right,.top,.bottom,.max){transform:translate(0)}dialog.small:is(.left,.right){inline-size:20rem}dialog.medium:is(.left,.right){inline-size:32rem}dialog.large:is(.left,.right){inline-size:44rem}dialog.small:is(.top,.bottom){block-size:16rem}dialog.medium:is(.top,.bottom){block-size:24rem}dialog.large:is(.top,.bottom){block-size:32rem}hr,[class*=divider]{all:unset;background-color:var(--outline-variant);block-size:.0625rem;min-block-size:auto;inline-size:-webkit-fill-available;display:block}hr+*,[class*=divider]+*{margin:0!important}hr.medium,.medium-divider{margin:1rem 0!important}hr.large,.large-divider{margin:1.5rem 0!important}hr.small,.small-divider{margin:.5rem 0!important}li:has(>:is(hr,.divider)){inline-size:-webkit-fill-available;background:0 0!important;align-self:normal!important;min-block-size:auto!important;min-inline-size:auto!important;padding:0!important}:is(hr,.divider).vertical{min-block-size:1.5rem;inline-size:.0625rem;min-inline-size:auto;align-self:center!important;padding:0!important}li:has(>:is(hr,.divider).vertical){min-block-size:1.5rem;inline-size:.0625rem;min-inline-size:auto;align-self:center!important;padding:0!important}summary{cursor:pointer;list-style-type:none}summary::-webkit-details-marker{display:none}summary>*{pointer-events:none;margin:0}li>details>summary+.list{margin:0!important}.field{--_input:3rem;--_start:1.2rem;--_middle:calc(var(--_input,0) / 2);min-block-size:var(--_input);border-radius:.25rem .25rem 0 0;flex-direction:column;display:flex}.field.fill{--_background:var(--surface-variant);background-color:unset!important;color:unset!important}.field.fill>:is(input,select,textarea){background-color:var(--_background);z-index:0}.field.small{--_input:2.5rem;--_start:1rem}.field.large{--_input:3.5rem;--_start:1.4rem}.field.extra{--_input:4rem;--_start:1.6rem}.field.border{border-radius:.25rem}.field[class*=round].small{border-radius:1.25rem}.field[class*=round]{border-radius:1.5rem}.field[class*=round].large{border-radius:1.75rem}.field[class*=round].extra{border-radius:2rem}.field>:is(i,img,svg,progress.circle,a){inset:calc((var(--_input,0) / 2) - .75rem) auto auto auto;cursor:pointer;z-index:10;pointer-events:none;block-size:1.5rem;inline-size:1.5rem;margin:auto 0;position:absolute}.field>:is(a,.front){pointer-events:all!important}.field>a>:is(i,img,svg,progress.circle,a){block-size:1.5rem;inline-size:1.5rem}.field>:is(i,img,svg,progress.circle,a),[dir=rtl] .field>:is(i,img,svg,progress.circle,a):first-child{inset:calc(var(--_middle,0) - .75rem) 1rem auto auto}.field>:is(i,img,svg,progress.circle,a):first-child,[dir=rtl] .field>:is(i,img,svg,progress.circle,a){inset:calc(var(--_middle,0) - .75rem) auto auto 1rem}.field.invalid>i{color:var(--error)}.field>progress.circle{border-width:.1875rem}.field>:is(input,textarea,select){all:unset;box-sizing:border-box;border-radius:inherit;min-block-size:var(--_input);z-index:1;resize:none;text-align:start;cursor:text;background:0 0;border:.0625rem solid #0000;outline:none;align-items:center;padding:0 .9375rem;font-family:inherit;font-size:1rem;display:flex;position:relative}input::-webkit-date-and-time-value{text-align:start}:-webkit-any(input,select,textarea):-webkit-any(:-webkit-autofill,:autofill){-webkit-text-fill-color:var(--on-surface);-webkit-background-clip:text}:is(input,select,textarea):is(:autofill,:autofill){-webkit-text-fill-color:var(--on-surface);-webkit-background-clip:text}.field>:is(input,textarea,select):focus{border:.125rem solid #0000;padding-inline:.875rem}.field>textarea:not([rows]){field-sizing:content;max-block-size:12rem}input[type=file],input[type=color],:not(.field)>input:is([type^=date],[type^=time],[type=month],[type=week]){opacity:0;border:0;outline:0;block-size:100%;inline-size:100%;margin:0;padding:0;position:absolute;inset:0;z-index:2!important}input::-webkit-calendar-picker-indicator{opacity:0;border:0;outline:0;block-size:100%;inline-size:100%;margin:0;padding:0;position:absolute;inset:0;z-index:2!important}@media (pointer:fine){.field>input::-webkit-calendar-picker-indicator{z-index:-1!important}}input::-webkit-search-decoration{display:none}input::-webkit-search-cancel-button{display:none}input::-webkit-search-results-button{display:none}input::-webkit-search-results-decoration{display:none}input::-webkit-inner-spin-button{display:none}input::-webkit-outer-spin-button{display:none}input[type=number]{appearance:textfield}.field.border>:is(input,textarea,select){border-color:var(--outline)}.field.border>:is(input,textarea,select):focus{border-color:var(--primary)}.field[class*=round]>:is(input,textarea,select){padding-inline:1.4376rem}.field[class*=round]>:is(input,textarea,select):focus{padding-inline:1.375rem}.field.prefix>:is(input,textarea,select){padding-inline-start:2.9375rem}.field.prefix>.slider{margin-inline-start:3.5rem}.field.prefix>:is(input,textarea,select):focus{padding-inline-start:2.875rem}.field.suffix>:is(input,textarea,select){padding-inline-end:2.9375rem}.field.suffix>.slider{margin-inline-end:3.5rem}.field.suffix>:is(input,textarea,select):focus{padding-inline-end:2.875rem}.field:not(.border,[class*=round])>:is(input,textarea,select){border-block-end-color:var(--outline)}.field:not(.border,[class*=round])>:is(input,textarea,select):focus{border-block-end-color:var(--primary)}.field[class*=round]:not(.border,.fill)>:is(input,textarea,select),.field[class*=round]:not(.border)>:is(input,textarea,select):focus{box-shadow:var(--elevate1)}.field[class*=round]:not(.border,.fill)>:is(input,textarea,select):focus{box-shadow:var(--elevate2)}.field.invalid:not(.border,[class*=round])>:is(input,textarea,select),.field.invalid:not(.border,[class*=round])>:is(input,textarea,select):focus{border-block-end-color:var(--error)}.field.invalid.border>:is(input,textarea,select),.field.invalid.border>:is(input,textarea,select):focus{border-color:var(--error)}.field:has(>:disabled){opacity:.5;cursor:not-allowed}.field>:disabled{cursor:not-allowed}.field>select{-webkit-user-select:none;user-select:none}@-moz-document url-prefix(){.field>select:focus{background-color:var(--surface)}.field.fill>select:focus{background-color:var(--surface-variant)}.field>select:focus+label{z-index:1}}.field>select>option{background-color:var(--surface)}.field>:is(input,select){padding-block-start:1rem}.field:not(.label)>:is(input,select),.field.border:not(.fill)>:is(input,select){padding-block-start:0}.field>textarea{padding-block-start:var(--_start)!important}.field>textarea:focus{padding-block-start:calc(var(--_start,0) - .01rem)!important}.field:not(.label)>textarea,.field.border:not(.fill)>textarea{padding-block-start:calc(var(--_start,0) - .5rem)!important}.field:not(.label)>textarea:focus,.field.border:not(.fill)>textarea:focus{padding-block-start:calc(var(--_start,0) - .51rem)!important}.field.label>label{--_start:1rem;inset:-.5rem 1rem 0 var(--_start);block-size:calc(var(--_input,0) + 1rem);line-height:calc(var(--_input,0) + 1rem);white-space:nowrap;pointer-events:none;gap:.25rem;font-size:1rem;transition:all .2s;display:flex;position:absolute}[dir=rtl] .field.label>label{inset:-.5rem var(--_start) 0 1rem}.field.label[class*=round]>label,[dir=rtl] .field.labell[class*=round]>label{inset:-.5rem 1.75rem 0 var(--_start)}.field.label.border.prefix:not(.fill)>:is(label.active,:focus+label,[placeholder]:not(:placeholder-shown)+label,select+label){--_start:1rem}.field.label[class*=round]>label,.field.label.border.prefix[class*=round]:not(.fill)>:is(label.active,:focus+label,[placeholder]:not(:placeholder-shown)+label,select+label){--_start:1.5rem}.field.label.prefix>label{--_start:3rem}.field.label>:is(label.active,:focus+label,[placeholder]:not(:placeholder-shown)+label,select+label){block-size:2.5rem;font-size:.75rem;line-height:2.5rem}.field.label.border:not(.fill)>:is(label.active,:focus+label,[placeholder]:not(:placeholder-shown)+label,select+label){block-size:1rem;line-height:1rem}.field.label.border:not(.fill)>label:after{content:\"\";border-block-start:.0625rem solid var(--outline);flex:auto;block-size:1rem;margin:.5rem 0 0;transition:none;display:block}.field.label.border:not(.fill)>:focus+label:after{border-block-start:.125rem solid var(--primary)}.field.label.border:not(.fill)>:is(input,textarea):is(:focus,[placeholder]:not(:placeholder-shown),.active),.field.label.border:not(.fill)>select{clip-path:polygon(-2% -2%,.75rem -2%,.75rem .5rem,calc(100% - 1rem) .5rem,calc(100% - 1rem) -2%,102% -2%,102% 102%,-2% 102%)}[dir=rtl] .field.label.border:not(.fill)>:is(input,textarea):is(:focus,[placeholder]:not(:placeholder-shown),.active),[dir=rtl] .field.label.border:not(.fill)>select{clip-path:polygon(-2% -2%,1rem -2%,1rem .5rem,calc(100% - .75rem) .5rem,calc(100% - .75rem) -2%,102% -2%,102% 102%,-2% 102%)}.field.label.border[class*=round]:not(.fill)>:is(input,textarea):is(:focus,[placeholder]:not(:placeholder-shown),.active),.field.label.border[class*=round]:not(.fill)>select{clip-path:polygon(-2% -2%,1.25rem -2%,1.25rem .5rem,calc(100% - 1.75rem) .5rem,calc(100% - 1.75rem) -2%,102% -2%,102% 102%,-2% 102%)}[dir=rtl] .field.label.border[class*=round]:not(.fill)>:is(input,textarea):is(:focus,[placeholder]:not(:placeholder-shown),.active),[dir=rtl] .field.label.border[class*=round]:not(.fill)>select{clip-path:polygon(-2% -2%,1.75rem -2%,1.75rem .5rem,calc(100% - 1.25rem) .5rem,calc(100% - 1.25rem) -2%,102% -2%,102% 102%,-2% 102%)}.field.label>:focus+label{color:var(--primary)}.field.label.invalid>label,.field.label.invalid>label:after{color:var(--error)!important;border-color:var(--error)!important}.field.label>label>a{block-size:inherit;line-height:inherit;inline-size:1rem}.field.label>label>a>:is(i,img,svg){block-size:1rem;inline-size:1rem;font-size:1rem;line-height:1rem}.field>output{align-self:start;padding:.25rem 1rem;font-size:.75rem;line-height:1.25rem;display:inline-block;background:0 0!important}.field>output.invalid{color:var(--error)!important}.field[class*=round]>output{padding:.25rem 1.5rem}.field.invalid>output:not(.invalid),.field:not(.invalid)>output.invalid{display:none}.field.invalid>output.invalid~menu,.field:not(.invalid)>output:not(.invalid)~menu{inset:auto auto 1.75rem 0}table td>.field{margin:0}fieldset{border:.0625rem solid var(--outline-variant);border-radius:.25rem;padding:1rem}fieldset>legend{margin:0 -.25rem;padding:0 .25rem}fieldset>legend+*{margin-block-start:0!important}.grid{--_gap:1rem;gap:var(--_gap);grid-template-columns:repeat(12,1fr);block-size:auto;display:grid}.grid.no-space{--_gap:0rem}.grid.medium-space{--_gap:1.5rem}.grid.large-space{--_gap:2rem}.grid>*{margin:0}.s1{grid-area:auto/span 1}.s2{grid-area:auto/span 2}.s3{grid-area:auto/span 3}.s4{grid-area:auto/span 4}.s5{grid-area:auto/span 5}.s6{grid-area:auto/span 6}.s7{grid-area:auto/span 7}.s8{grid-area:auto/span 8}.s9{grid-area:auto/span 9}.s10{grid-area:auto/span 10}.s11{grid-area:auto/span 11}.s12{grid-area:auto/span 12}@media only screen and (width>=601px){.m1{grid-area:auto/span 1}.m2{grid-area:auto/span 2}.m3{grid-area:auto/span 3}.m4{grid-area:auto/span 4}.m5{grid-area:auto/span 5}.m6{grid-area:auto/span 6}.m7{grid-area:auto/span 7}.m8{grid-area:auto/span 8}.m9{grid-area:auto/span 9}.m10{grid-area:auto/span 10}.m11{grid-area:auto/span 11}.m12{grid-area:auto/span 12}}@media only screen and (width>=993px){.l1{grid-area:auto/span 1}.l2{grid-area:auto/span 2}.l3{grid-area:auto/span 3}.l4{grid-area:auto/span 4}.l5{grid-area:auto/span 5}.l6{grid-area:auto/span 6}.l7{grid-area:auto/span 7}.l8{grid-area:auto/span 8}.l9{grid-area:auto/span 9}.l10{grid-area:auto/span 10}.l11{grid-area:auto/span 11}.l12{grid-area:auto/span 12}}i,:is(.checkbox,.radio,.switch)>span:before,:is(.checkbox,.radio,.switch)>span>i{--_size:1.5rem;font-family:var(--font-icon);font-style:normal;font-weight:400;font-size:var(--_size);letter-spacing:normal;text-transform:none;white-space:nowrap;word-wrap:normal;font-feature-settings:\"liga\";-webkit-font-smoothing:antialiased;vertical-align:middle;text-align:center;inline-size:var(--_size);min-inline-size:var(--_size);block-size:var(--_size);min-block-size:var(--_size);box-sizing:content-box;direction:ltr;border-radius:0;justify-content:center;align-items:center;line-height:normal;display:inline-flex;overflow:hidden}i:has(.badge){overflow:unset}i.tiny{--_size:1rem}.chip>i,i.small{--_size:1.25rem}i.medium{--_size:1.5rem}i.large{--_size:1.75rem}i.extra{--_size:2rem}i.fill,a.active>i,button.active>i{font-variation-settings:\"FILL\" 1}i>:is(img,svg){border-radius:inherit;block-size:100%;inline-size:100%;padding:inherit;background-size:100%;position:absolute;inset:0 auto auto 0}i[class*=fa-]{font-size:calc(var(--_size,0) * .85);block-size:auto;min-block-size:auto;line-height:normal}.absolute{position:absolute}.fixed{position:fixed}:is(.absolute,.fixed).left.right{inline-size:auto}:is(.absolute,.fixed).left.right.small{block-size:20rem}:is(.absolute,.fixed).left.right.medium{block-size:28rem}:is(.absolute,.fixed).left.right.large{block-size:44rem}:is(.absolute,.fixed).top.bottom.small{inline-size:20rem}:is(.absolute,.fixed).top.bottom.medium{inline-size:28rem}:is(.absolute,.fixed).top.bottom.large{inline-size:44rem}.list{flex-direction:column;flex:1;margin:0;padding:0;display:flex}.list>li,.list>li>details>summary,.list>li>a:only-child{all:unset;box-sizing:border-box;text-align:start;white-space:nowrap;cursor:pointer;flex:1;justify-content:flex-start;align-self:normal;align-items:center;gap:1rem;min-block-size:3.5rem;padding:.5rem 1rem;display:flex;position:relative}.list>li:has(ul,ol,details[open],a:only-child){padding:0}.list>li>.list{padding:0 0 0 1rem}.list>li>*,.list>li>a:only-child>*{margin:0}.list>li>:is(details,.max),.list>li>a:only-child>.max,.list>li>details>summary>.max{flex:1}.list.border>li:not(:last-child):before,.list.border>li>details[open]>summary:before{content:\"\";background-color:var(--outline-variant);block-size:.0625rem;inline-size:auto;position:absolute;inset:auto 0 0}.list.no-space>li,.list.no-space>li>details>summary{min-block-size:2.5rem}.list.medium-space>li,.list.medium-space>li>details>summary{min-block-size:4.5rem}.list.large-space>li,.list.large-space>li>details>summary{min-block-size:5.5rem}.list>li:focus-visible,.list>li>a:only-child:focus-visible{outline:.125rem solid var(--primary);outline-offset:-.25rem}:has(>main){box-sizing:border-box;background-color:var(--surface);grid-template:\"left top right\"\"left header right\"\"left main right\"minmax(0,1fr)\"left footer right\"\"left bottom right\"/auto minmax(0,1fr) auto;min-block-size:100dvh;display:grid}nav.left{grid-area:left}nav.right{grid-area:right}nav.top{grid-area:top}nav.bottom{grid-area:bottom}header{grid-area:header}footer{grid-area:footer}main{--_padding:.5rem;padding:var(--_padding);grid-area:main;overflow:hidden}aside{z-index:1}aside:not(.fixed,.absolute).right{float:right}aside:not(.fixed,.absolute).left{float:left}svg{fill:currentColor}:is(img,svg,video):is(.small,.medium,.large,.tiny,.extra,.round,.circle,.square,.responsive){--_size:3rem;object-fit:cover;object-position:center;transition:transform var(--speed3),border-radius var(--speed3),padding var(--speed3);block-size:var(--_size);inline-size:var(--_size)}:is(img,svg,video).round{--_round:.5rem}:is(img,svg,video).tiny{--_size:2rem}:is(img,svg,video).small{--_size:2.5rem}:is(img,svg,video).large{--_size:3.5rem}:is(img,svg,video).extra{--_size:4rem}:is(img,svg,video).responsive{--_size:100%;margin:0 auto}:is(img,svg,video).responsive.tiny{block-size:4rem;inline-size:100%}:is(img,svg,video).responsive.small{block-size:8rem;inline-size:100%}:is(img,svg,video).responsive.medium{block-size:12rem;inline-size:100%}:is(img,svg,video).responsive.large{block-size:16rem;inline-size:100%}:is(img,svg,video).responsive.extra{block-size:20rem;inline-size:100%}:is(img,svg,video).responsive.round{--_round:2rem}:is(img,svg,video).empty-state{inline-size:24rem;max-inline-size:100%}:is(button,.button,.chip):not(.transparent)>.responsive{border:.25rem solid #0000}:is(button,.button,.chip,.field)>:is(img,svg):not(.responsive),.tabs :is(img,svg):not(.responsive){min-block-size:1.5rem;max-block-size:1.5rem;min-inline-size:1.5rem;max-inline-size:1.5rem}:is(button,.button,.chip):not(.extend)>.responsive:first-child{margin-inline-start:calc(-1 * var(--_padding,0))}:is(button,.button,.chip):not(.extend)>.responsive:not(:first-child){margin-inline-end:calc(-1 * var(--_padding,0))}:is(button,.button,.chip,.circle,.square,.extend)>.responsive{--_size:inherit;margin:0 auto}.extend>:is(.responsive,i){z-index:1;margin:0;position:absolute;inset-inline:1rem}.extend>.responsive{inline-size:3.5rem;inset-inline:0}.extend.border>.responsive{inline-size:3.375rem}menu{opacity:0;visibility:hidden;box-shadow:var(--elevate2);background-color:var(--surface-container);z-index:11;text-transform:none;max-block-size:50vh;inline-size:100%;color:var(--on-surface);text-align:start;transition:all var(--speed2) var(--speed2);border-radius:1rem;flex-direction:column;justify-content:flex-start;gap:.125rem;padding:.25rem;font-size:.875rem;font-weight:400;line-height:normal;display:flex;position:absolute;inset:auto auto 0 0;overflow:hidden auto;transform:scale(.8)translateY(120%);max-inline-size:none!important}menu.no-space{gap:0}menu.small-space{gap:.25rem}menu.medium-space{gap:.375rem}menu.large-space{gap:.5rem}menu.extra-space{gap:.625rem}[dir=rtl] menu{inset:auto 0 0 auto}menu.no-wrap{white-space:nowrap!important;inline-size:max-content!important}menu.active,:not([data-ui]):focus-within>menu,menu>li:hover>menu,menu>li>menu:hover{opacity:1;visibility:visible;transition:all var(--speed2),background-color 0s;transform:scale(1)translateY(100%)}menu.top.active,:not([data-ui]):focus-within>menu.top,menu>li:hover>menu.top,menu>li>menu.top:hover{transform:scale(1)translateY(-100%)}menu:is(.min,.max).active,:not([data-ui]):focus-within>menu:is(.min,.max){transform:scale(1)}menu *{white-space:inherit!important}menu>li,menu>li>a:only-child{all:unset;box-sizing:border-box;text-align:start;align-self:normal;align-items:center;justify-content:inherit;white-space:nowrap;cursor:pointer;min-block-size:2.75rem;transition:border-radius var(--speed2);border-radius:.25rem;flex:1;gap:1rem;padding:.5rem 1rem;display:flex;position:relative;margin:0!important}menu>li:first-child{border-top-left-radius:inherit;border-top-right-radius:inherit}menu>li:last-child{border-bottom-left-radius:inherit;border-bottom-right-radius:inherit}menu>li:hover{background-color:color-mix(in srgb,currentColor 10%,transparent)}menu>li.active{background-color:var(--tertiary-container);color:var(--on-tertiary-container)}menu>li:is(.active,:active){border-radius:.75rem}menu>li>:is(.max,.field),menu>li>a:only-child>.max{flex:1;margin:0;padding:0}menu>li:has(.field,a:only-child){flex:1;margin:0;padding:0}menu.min{inset:0 0 auto;transform:scale(.8)}[dir=rtl] menu.min.right,menu.min.left,menu.top.left{inset:0 0 auto auto}[dir=rtl] menu.min.left,menu.min.right,menu.top,menu.top.right{inset:0 auto auto 0}menu.max{z-index:100;border-radius:0;block-size:100%;min-block-size:auto;max-block-size:none;position:fixed;inset:0;transform:scale(.8)}menu.max>li{flex:none!important}menu.no-wrap:is(.min,.max){min-inline-size:16rem}[dir=rtl] menu.right,[dir=rtl] menu.top.min.right,menu.left,menu.top.min.left{inset:auto 0 0 auto}[dir=rtl] menu.left,[dir=rtl] menu.top.min.left,menu.right,menu.top.min{inset:auto auto 0 0}menu.top{transform:scale(.8)translateY(-120%)}menu:has(menu){--_child:1;--_type:0;overflow:unset;white-space:nowrap;max-block-size:none;inline-size:auto;min-inline-size:12rem}menu>li>:is(menu,menu.right),[dir=rtl] menu>li>menu.left{inset:auto auto calc(3rem * (var(--_child,0) - var(--_type,0))) 100%}[dir=rtl] menu>li>:is(menu,menu.right),menu>li>menu.left{inset:auto 100% calc(3rem * (var(--_child,0) - var(--_type,0))) auto}menu>li>:is(menu.top,menu.top.right),[dir=rtl] menu>li>menu.top.left{inset:calc(3rem * (var(--_child,0) - var(--_type,0))) auto auto 100%}[dir=rtl] menu>li>:is(menu.top,menu.top.right),menu>li>menu.top.left{inset:calc(3rem * (var(--_child,0) - var(--_type,0))) 100% auto auto}menu.group{max-block-size:none;inline-size:100%;min-inline-size:auto;overflow:unset;box-shadow:none;background:0 0;padding:.5rem 0}menu.group>li{box-shadow:none;min-block-size:auto;padding:0}menu.group>li:hover{background:0 0}menu.group>li>menu,menu.group>li>menu:hover{opacity:1;visibility:visible;z-index:auto;border-radius:1rem 1rem .5rem .5rem;flex:1;max-block-size:none;transition:none;position:relative;inset:0;transform:none}menu.group>li:last-child>menu{border-radius:.5rem .5rem 1rem 1rem}menu>li:nth-last-child(2){--_child:2}menu>li:nth-last-child(3){--_child:3}menu>li:nth-last-child(4){--_child:4}menu>li:nth-last-child(5){--_child:5}menu>li:nth-last-child(6){--_child:6}menu>li:nth-last-child(7){--_child:7}menu>li:nth-last-child(8){--_child:8}menu>li:nth-last-child(9){--_child:9}menu>li:nth-last-child(10){--_child:10}menu>li:nth-last-child(11){--_child:11}menu>li:nth-last-of-type(2){--_type:1}menu>li:nth-last-of-type(3){--_type:2}menu>li:nth-last-of-type(4){--_type:3}menu>li:nth-last-of-type(5){--_type:4}menu>li:nth-last-of-type(6){--_type:5}menu>li:nth-last-of-type(7){--_type:6}menu>li:nth-last-of-type(8){--_type:7}menu>li:nth-last-of-type(9){--_type:8}menu>li:nth-last-of-type(10){--_type:9}menu>li:nth-last-of-type(11){--_type:10}@media (pointer:coarse){:not(menu,[data-ui]):hover>menu{opacity:1;visibility:visible;transform:scale(1)translateY(100%)}:not(menu,[data-ui]):hover>menu.top{transform:scale(1)translateY(-100%)}}nav>:is(ol,ul),nav>:is(ol,ul)>li{all:unset}nav,.row,a.row{text-align:start;white-space:nowrap;border-radius:0;justify-content:flex-start;align-self:normal;align-items:center;gap:1rem;display:flex}a.row,nav.row{min-block-size:3rem;margin:0}:is(nav,.row,.max)>:only-child,:is(nav,.row,.max)>span>*,nav>:is(ol,ul)>li>:only-child,nav>:is(ol,ul)>li>span>*{margin:0}:is(nav,.row)>:not(ul,ol,header,footer){white-space:normal;flex:none;margin:0}:is(nav,.row).min{display:inline-flex}:is(nav,.row,li).no-space{gap:0}:is(nav,.row,li).tiny-space{gap:.5rem}:is(nav,.row,li).medium-space{gap:1.5rem}:is(nav,.row,li).large-space{gap:2rem}:is(nav,.row)>.max,:is(nav,.row)>:is(ol,ul)>.max{flex:1}:is(nav,.row).wrap{flex-wrap:wrap;display:flex}:is(header,footer)>:is(nav,.row){min-block-size:inherit}nav:is(.left,.right,.top,.bottom){--_padding:.5rem;--_top:calc(var(--_padding,0) + var(--top,0));--_bottom:calc(var(--_padding,0) + var(--bottom,0));color:var(--on-surface);z-index:100;text-align:center;padding:var(--_padding);border:0;margin:0;position:sticky;inset:0;transform:none}nav:is(.left,.right){background-color:var(--surface);block-size:100dvh;min-inline-size:6rem;padding-block:var(--_top) var(--_bottom);flex-direction:column;justify-content:flex-start}nav:is(.top,.bottom){background-color:var(--surface-container);flex-direction:row;justify-content:center;block-size:auto;min-block-size:4.5rem;padding:.5rem;position:sticky;inset:0}nav.top{block-size:calc(var(--top,0) + 4.5rem);padding-block-start:var(--_top)}nav.bottom{block-size:calc(var(--bottom,0) + 4.5rem);padding-block-end:var(--_bottom)}nav>header{align-items:flex-start;gap:1rem;min-block-size:auto;margin:0 0 1rem;padding:0;background:0 0!important}nav:is(.top,.bottom)>header{flex-direction:row;align-items:center;margin:0 1rem 0 0}nav>header>*{margin:0;transition:none}nav.max>header>*{transition:all var(--speed1)}nav>header>.extend:hover{--_padding:0;inline-size:var(--_size)}nav>header>.extend:hover>span:not([class]){display:none}nav>:is(ol,ul){all:inherit;flex:auto;min-inline-size:auto;margin:0;padding:0}nav.max:is(.left,.right,.top,.bottom){inline-size:auto;min-inline-size:12.75rem;padding:var(--_top) 1.25rem var(--_bottom) 1.25rem;align-items:flex-start;gap:0}nav.max>:is(ol,ul){padding:0}nav.max>header{margin:0 0 1.25rem}nav.max:is(.top,.bottom)>header{margin:0 1.25rem 0 0}nav.max>header>.extend{--_padding:1.5rem;inline-size:auto;padding:0 var(--_padding)}nav.max>header>.extend>span:not([class]){margin-inline-start:var(--_padding);display:block}nav.max>header>.extend>:is(img,svg)+span{margin-inline-start:calc(1rem + var(--_padding,0))}nav.max:is(.top,.bottom){align-items:center;min-inline-size:auto;max-inline-size:none;padding:0 .5rem}nav:is(.left,.right,.top,.bottom)>a:not(.button,.chip),nav:is(.left,.right,.top,.bottom)>:is(ol,ul)>li>a:not(.button,.chip){flex-direction:column;gap:.25rem;inline-size:3.5rem;font-size:.8rem;line-height:normal;display:flex}nav:not(.max):is(.left,.right,.top,.bottom)>a:not(.button,.chip)>i,nav:not(.max):is(.left,.right,.top,.bottom)>:is(ol,ul)>li>a:not(.button,.chip)>i{border-radius:2rem;margin:0 auto;padding:.25rem 1rem}nav.max:is(.left,.right,.top,.bottom)>a:not(.button,.chip),nav.max:is(.left,.right,.top,.bottom)>:is(ol,ul)>li>a:not(.button,.chip){block-size:3.5rem;inline-size:auto;font-size:inherit;border-radius:2rem;flex-direction:row;gap:.5rem;padding:0 1rem}nav:is(.left,.right,.top,.bottom)>a.active:not(.button,.chip),nav:is(.left,.right,.top,.bottom)>:is(ol,ul)>li>a.active:not(.button,.chip){transition:padding var(--speed1) linear}nav.max:is(.top,.bottom)>a:not(.button,.chip),nav.max:is(.top,.bottom)>:is(ol,ul)>li>a:not(.button,.chip){gap:.25rem;block-size:2.5rem;font-size:.8rem}nav.max:is(.left,.right,.top,.bottom)>a.active:not(.button,.chip),nav.max:is(.left,.right,.top,.bottom)>:is(ol,ul)>li>a.active:not(.button,.chip),nav:is(.left,.right,.top,.bottom):not(.max)>a.active:not(.button,.chip)>i,nav:is(.left,.right,.top,.bottom):not(.max)>:is(ol,ul)>li>a.active:not(.button,.chip)>i{background-color:var(--secondary-container);color:var(--on-secondary-container)}nav.vertical>:is(ol,ul){align-items:normal}:is(nav,.row):is(.left-align,.top-align,.vertical){justify-content:flex-start}:is(nav,.row):is(.right-align,.bottom-align){justify-content:flex-end}:is(nav,.row):is(.center-align,.middle-align){justify-content:center}:is(nav,.row):is(.left-align,.top-align,.vertical).vertical{align-items:flex-start}:is(nav,.row):is(.right-align,.bottom-align).vertical{align-items:flex-end}:is(nav,.row):is(.center-align,.middle-align).vertical{align-items:center}nav:not(.left,.right)>.space{inline-size:.5rem}nav:not(.left,.right)>.medium-space{inline-size:1rem}nav:not(.left,.right)>.large-space{inline-size:1.5rem}nav.tabbed{background-color:var(--surface-container);gap:0;block-size:4rem;border-radius:4rem!important}nav.tabbed.small{block-size:3rem}nav.tabbed.large{block-size:5rem}nav.tabbed>a{border-radius:inherit;block-size:inherit;flex:1;align-items:center;gap:.5rem;padding-inline:1rem;font-size:1rem;display:inline-flex}nav.tabbed>a.active{background-color:var(--primary-container)}nav.toolbar{background-color:var(--surface-container);color:var(--on-surface);border-radius:2rem;justify-content:space-around;gap:.5rem;min-block-size:4rem;min-inline-size:4rem;padding:0 1rem;display:inline-flex}nav.toolbar>a{border-radius:1.75rem;gap:.5rem;min-block-size:2.5rem;min-inline-size:2.5rem;display:inline-flex}nav.toolbar>a:has(>:not(i)){padding:0 1rem}nav.toolbar>a.active{background-color:var(--secondary-container);color:var(--on-secondary-container)}nav.toolbar.fill{background-color:var(--primary-container)!important;color:var(--on-primary-container)!important}nav.toolbar.fill>a.active{background-color:var(--surface-container)!important;color:var(--on-surface)!important}nav.toolbar.vertical{align-self:center;min-inline-size:4rem;padding:1rem 0;flex-direction:column!important;align-items:center!important}nav.toolbar.vertical>a{block-size:2.5rem;inline-size:2.5rem}nav.toolbar.vertical>a>:is(div,span):not(.badge,.tooltip){display:none}nav.toolbar.max{border-radius:0;display:flex}nav.group{background:0 0!important}nav.group:is(.connected,.split){gap:.125rem}nav.group:not(.split)>:is(.button,button):not(.border){background-color:var(--surface-container);color:var(--on-surface-container)}nav.group:not(.split)>:is(.button,button).active{background-color:var(--primary);color:var(--on-primary)}nav.group.connected>:is(.button,button):not(.border){background-color:var(--surface-container);color:var(--on-surface-container)}nav.group.connected>:is(.button,button).active{background-color:var(--secondary-container);color:var(--on-secondary-container)}nav.group:is(.connected,.split)>:is(.button,button).active,nav.split>:is(.button,button):active{border-radius:2rem!important}:not(nav)>:is(ul,ol){all:revert}:is(.scroll,.no-scroll,.no-space,.tabs,.tabbed)>:focus-visible{outline:.125rem solid var(--primary);outline-offset:-.125rem}nav.split>:is(.button,button):not(.chip,.fill,.border){background-color:var(--primary);color:var(--on-primary)}@media only screen and (width<=600px){nav.top,nav.bottom{justify-content:space-around}}.overlay,dialog::backdrop{opacity:0;visibility:hidden;color:var(--on-surface);background-color:var(--overlay);z-index:100;transition:all var(--speed3),0s background-color;border-radius:0;position:fixed;inset:0;display:block!important}.overlay.active{opacity:1;visibility:visible}dialog:popover-open::backdrop{opacity:1;visibility:visible}.overlay+dialog::backdrop,.snackbar::backdrop{display:none}[popover]{border:0}.page{--_transform:translate(0, 0);opacity:0;display:none;position:absolute}.page.active{opacity:1;position:inherit;display:inherit;animation:var(--speed4) to-page ease}.page.active.top{--_transform:translate(0, -4rem)}.page.active.bottom{--_transform:translate(0, 4rem)}.page.active.left{--_transform:translate(-4rem, 0)}.page.active.right{--_transform:translate(4rem, 0)}@keyframes to-page{0%{opacity:0;transform:var(--_transform)}to{opacity:1;transform:translate(0)}}progress{--_light:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4AWJiYGAQBgAAAP//ZyYa+wAAAAZJREFUAwAAIgAWeX9MsQAAAABJRU5ErkJggg==);--_dark:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4AWL6//+/FAAAAP//qSv5QwAAAAZJREFUAwAJIAMaJWjIvQAAAABJRU5ErkJggg==);--_size:.25rem;inline-size:100%;block-size:var(--_size);color:var(--primary);background:var(--_light);writing-mode:horizontal-tb;appearance:none;direction:ltr;border:none;border-radius:1rem;flex:none;position:relative;overflow:hidden}.dark progress{background:var(--_dark)}progress.small{--_size:.25rem}progress.medium{--_size:.35rem}progress.large{--_size:.45rem}progress.indeterminate{--_value:100;animation:3.2s infinite to-indeterminate}progress:not(.circle,[value]):after{content:\"\";clip-path:none;background:currentColor;block-size:100%;inline-size:100%;animation:3.2s infinite to-linear;position:absolute;inset:0}progress:not(.circle,[value])::-moz-progress-bar{animation:3.2s infinite to-linear}progress:not(.circle,[value])::-webkit-progress-value{animation:3.2s infinite to-linear}progress::-webkit-progress-bar{background:0 0}progress::-webkit-progress-value{background:currentColor}progress::-moz-progress-bar{background:currentColor}progress.wavy{block-size:calc(var(--_size,0) * 2);background:0 0;background-image:var(--_light);background-position:0;background-repeat:repeat-x;background-size:auto calc(var(--_size,0) / 2)}.dark progress.wavy{background-image:var(--_dark)}progress.wavy:not(.circle,[value]):after{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1220'%20height='75'%20viewBox='610%201101%201220%2075'%3e%3cpath%20fill='%23d0bcff'%20d='M1870.425%201173.746c-29.448%200-58.665-7.477-84.493-21.622l-.09-.049c-43.555-23.82-95.546-23.809-139.091.039l-.113.062c-25.803%2014.109-54.984%2021.567-84.394%2021.568-29.449%200-58.667-7.478-84.495-21.623-43.554-23.852-95.539-23.865-139.089-.052l-.092.051c-25.83%2014.146-55.048%2021.623-84.497%2021.623-29.423%200-58.613-7.463-84.425-21.584l-.077-.042c-43.572-23.863-95.596-23.862-139.164-.001l-.085.046c-25.809%2014.117-55.001%2021.581-84.418%2021.581h-.001c-29.45-.001-58.669-7.479-84.498-21.625-43.534-23.845-95.513-23.863-139.063-.058l-.108.06c-25.829%2014.146-55.047%2021.623-84.496%2021.623-29.398%200-58.566-7.451-84.362-21.551l-.142-.075c-43.568-23.863-95.593-23.863-139.163%200l-.081.043c-25.811%2014.12-55.001%2021.583-84.421%2021.583-29.45%200-58.668-7.478-84.497-21.624-7.521-4.118-10.278-13.554-6.159-21.074s13.554-10.277%2021.074-6.158c43.57%2023.862%2095.593%2023.864%20139.163%200l.098-.053c25.807-14.114%2054.991-21.573%2084.406-21.573%2029.398%200%2058.567%207.451%2084.364%2021.55l.14.076c43.534%2023.843%2095.508%2023.864%20139.056.059l.113-.063c25.828-14.145%2055.049-21.622%2084.496-21.622h.002c29.449%200%2058.668%207.478%2084.497%2021.625%2043.57%2023.863%2095.595%2023.862%20139.165.001q.032-.019.065-.036c25.813-14.124%2055.011-21.591%2084.438-21.591%2029.42%200%2058.61%207.463%2084.421%2021.582l.082.045c43.539%2023.847%2095.521%2023.862%20139.074.049l.096-.053c25.829-14.146%2055.047-21.623%2084.496-21.623s58.667%207.477%2084.496%2021.623c43.58%2023.867%2095.604%2023.866%20139.172.005l.118-.064c25.803-14.108%2054.98-21.564%2084.389-21.564%2029.448-.001%2058.666%207.476%2084.494%2021.62l.114.063c43.549%2023.807%2095.528%2023.791%20139.063-.051%207.52-4.121%2016.955-1.361%2021.073%206.159%204.119%207.521%201.361%2016.955-6.159%2021.073-25.828%2014.146-55.045%2021.622-84.492%2021.622'%3e%3canimateTransform%20attributeName='transform'%20calcMode='linear'%20dur='1s'%20from='0%200'%20repeatCount='indefinite'%20to='312.5%200'%20type='translate'/%3e%3c/path%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1220'%20height='75'%20viewBox='610%201101%201220%2075'%3e%3cpath%20fill='%23d0bcff'%20d='M1870.425%201173.746c-29.448%200-58.665-7.477-84.493-21.622l-.09-.049c-43.555-23.82-95.546-23.809-139.091.039l-.113.062c-25.803%2014.109-54.984%2021.567-84.394%2021.568-29.449%200-58.667-7.478-84.495-21.623-43.554-23.852-95.539-23.865-139.089-.052l-.092.051c-25.83%2014.146-55.048%2021.623-84.497%2021.623-29.423%200-58.613-7.463-84.425-21.584l-.077-.042c-43.572-23.863-95.596-23.862-139.164-.001l-.085.046c-25.809%2014.117-55.001%2021.581-84.418%2021.581h-.001c-29.45-.001-58.669-7.479-84.498-21.625-43.534-23.845-95.513-23.863-139.063-.058l-.108.06c-25.829%2014.146-55.047%2021.623-84.496%2021.623-29.398%200-58.566-7.451-84.362-21.551l-.142-.075c-43.568-23.863-95.593-23.863-139.163%200l-.081.043c-25.811%2014.12-55.001%2021.583-84.421%2021.583-29.45%200-58.668-7.478-84.497-21.624-7.521-4.118-10.278-13.554-6.159-21.074s13.554-10.277%2021.074-6.158c43.57%2023.862%2095.593%2023.864%20139.163%200l.098-.053c25.807-14.114%2054.991-21.573%2084.406-21.573%2029.398%200%2058.567%207.451%2084.364%2021.55l.14.076c43.534%2023.843%2095.508%2023.864%20139.056.059l.113-.063c25.828-14.145%2055.049-21.622%2084.496-21.622h.002c29.449%200%2058.668%207.478%2084.497%2021.625%2043.57%2023.863%2095.595%2023.862%20139.165.001q.032-.019.065-.036c25.813-14.124%2055.011-21.591%2084.438-21.591%2029.42%200%2058.61%207.463%2084.421%2021.582l.082.045c43.539%2023.847%2095.521%2023.862%20139.074.049l.096-.053c25.829-14.146%2055.047-21.623%2084.496-21.623s58.667%207.477%2084.496%2021.623c43.58%2023.867%2095.604%2023.866%20139.172.005l.118-.064c25.803-14.108%2054.98-21.564%2084.389-21.564%2029.448-.001%2058.666%207.476%2084.494%2021.62l.114.063c43.549%2023.807%2095.528%2023.791%20139.063-.051%207.52-4.121%2016.955-1.361%2021.073%206.159%204.119%207.521%201.361%2016.955-6.159%2021.073-25.828%2014.146-55.045%2021.622-84.492%2021.622'%3e%3canimateTransform%20attributeName='transform'%20calcMode='linear'%20dur='1s'%20from='0%200'%20repeatCount='indefinite'%20to='312.5%200'%20type='translate'/%3e%3c/path%3e%3c/svg%3e\");-webkit-mask-position:0;mask-position:0;-webkit-mask-size:auto 100%;mask-size:auto 100%;-webkit-mask-repeat:repeat-x;mask-repeat:repeat-x}progress.wavy::-webkit-progress-value{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1220'%20height='75'%20viewBox='610%201101%201220%2075'%3e%3cpath%20fill='%23d0bcff'%20d='M1870.425%201173.746c-29.448%200-58.665-7.477-84.493-21.622l-.09-.049c-43.555-23.82-95.546-23.809-139.091.039l-.113.062c-25.803%2014.109-54.984%2021.567-84.394%2021.568-29.449%200-58.667-7.478-84.495-21.623-43.554-23.852-95.539-23.865-139.089-.052l-.092.051c-25.83%2014.146-55.048%2021.623-84.497%2021.623-29.423%200-58.613-7.463-84.425-21.584l-.077-.042c-43.572-23.863-95.596-23.862-139.164-.001l-.085.046c-25.809%2014.117-55.001%2021.581-84.418%2021.581h-.001c-29.45-.001-58.669-7.479-84.498-21.625-43.534-23.845-95.513-23.863-139.063-.058l-.108.06c-25.829%2014.146-55.047%2021.623-84.496%2021.623-29.398%200-58.566-7.451-84.362-21.551l-.142-.075c-43.568-23.863-95.593-23.863-139.163%200l-.081.043c-25.811%2014.12-55.001%2021.583-84.421%2021.583-29.45%200-58.668-7.478-84.497-21.624-7.521-4.118-10.278-13.554-6.159-21.074s13.554-10.277%2021.074-6.158c43.57%2023.862%2095.593%2023.864%20139.163%200l.098-.053c25.807-14.114%2054.991-21.573%2084.406-21.573%2029.398%200%2058.567%207.451%2084.364%2021.55l.14.076c43.534%2023.843%2095.508%2023.864%20139.056.059l.113-.063c25.828-14.145%2055.049-21.622%2084.496-21.622h.002c29.449%200%2058.668%207.478%2084.497%2021.625%2043.57%2023.863%2095.595%2023.862%20139.165.001q.032-.019.065-.036c25.813-14.124%2055.011-21.591%2084.438-21.591%2029.42%200%2058.61%207.463%2084.421%2021.582l.082.045c43.539%2023.847%2095.521%2023.862%20139.074.049l.096-.053c25.829-14.146%2055.047-21.623%2084.496-21.623s58.667%207.477%2084.496%2021.623c43.58%2023.867%2095.604%2023.866%20139.172.005l.118-.064c25.803-14.108%2054.98-21.564%2084.389-21.564%2029.448-.001%2058.666%207.476%2084.494%2021.62l.114.063c43.549%2023.807%2095.528%2023.791%20139.063-.051%207.52-4.121%2016.955-1.361%2021.073%206.159%204.119%207.521%201.361%2016.955-6.159%2021.073-25.828%2014.146-55.045%2021.622-84.492%2021.622'%3e%3canimateTransform%20attributeName='transform'%20calcMode='linear'%20dur='1s'%20from='0%200'%20repeatCount='indefinite'%20to='312.5%200'%20type='translate'/%3e%3c/path%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1220'%20height='75'%20viewBox='610%201101%201220%2075'%3e%3cpath%20fill='%23d0bcff'%20d='M1870.425%201173.746c-29.448%200-58.665-7.477-84.493-21.622l-.09-.049c-43.555-23.82-95.546-23.809-139.091.039l-.113.062c-25.803%2014.109-54.984%2021.567-84.394%2021.568-29.449%200-58.667-7.478-84.495-21.623-43.554-23.852-95.539-23.865-139.089-.052l-.092.051c-25.83%2014.146-55.048%2021.623-84.497%2021.623-29.423%200-58.613-7.463-84.425-21.584l-.077-.042c-43.572-23.863-95.596-23.862-139.164-.001l-.085.046c-25.809%2014.117-55.001%2021.581-84.418%2021.581h-.001c-29.45-.001-58.669-7.479-84.498-21.625-43.534-23.845-95.513-23.863-139.063-.058l-.108.06c-25.829%2014.146-55.047%2021.623-84.496%2021.623-29.398%200-58.566-7.451-84.362-21.551l-.142-.075c-43.568-23.863-95.593-23.863-139.163%200l-.081.043c-25.811%2014.12-55.001%2021.583-84.421%2021.583-29.45%200-58.668-7.478-84.497-21.624-7.521-4.118-10.278-13.554-6.159-21.074s13.554-10.277%2021.074-6.158c43.57%2023.862%2095.593%2023.864%20139.163%200l.098-.053c25.807-14.114%2054.991-21.573%2084.406-21.573%2029.398%200%2058.567%207.451%2084.364%2021.55l.14.076c43.534%2023.843%2095.508%2023.864%20139.056.059l.113-.063c25.828-14.145%2055.049-21.622%2084.496-21.622h.002c29.449%200%2058.668%207.478%2084.497%2021.625%2043.57%2023.863%2095.595%2023.862%20139.165.001q.032-.019.065-.036c25.813-14.124%2055.011-21.591%2084.438-21.591%2029.42%200%2058.61%207.463%2084.421%2021.582l.082.045c43.539%2023.847%2095.521%2023.862%20139.074.049l.096-.053c25.829-14.146%2055.047-21.623%2084.496-21.623s58.667%207.477%2084.496%2021.623c43.58%2023.867%2095.604%2023.866%20139.172.005l.118-.064c25.803-14.108%2054.98-21.564%2084.389-21.564%2029.448-.001%2058.666%207.476%2084.494%2021.62l.114.063c43.549%2023.807%2095.528%2023.791%20139.063-.051%207.52-4.121%2016.955-1.361%2021.073%206.159%204.119%207.521%201.361%2016.955-6.159%2021.073-25.828%2014.146-55.045%2021.622-84.492%2021.622'%3e%3canimateTransform%20attributeName='transform'%20calcMode='linear'%20dur='1s'%20from='0%200'%20repeatCount='indefinite'%20to='312.5%200'%20type='translate'/%3e%3c/path%3e%3c/svg%3e\");-webkit-mask-position:0;mask-position:0;-webkit-mask-size:auto 100%;mask-size:auto 100%;-webkit-mask-repeat:repeat-x;mask-repeat:repeat-x}progress.wavy::-moz-progress-bar{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1220'%20height='75'%20viewBox='610%201101%201220%2075'%3e%3cpath%20fill='%23d0bcff'%20d='M1870.425%201173.746c-29.448%200-58.665-7.477-84.493-21.622l-.09-.049c-43.555-23.82-95.546-23.809-139.091.039l-.113.062c-25.803%2014.109-54.984%2021.567-84.394%2021.568-29.449%200-58.667-7.478-84.495-21.623-43.554-23.852-95.539-23.865-139.089-.052l-.092.051c-25.83%2014.146-55.048%2021.623-84.497%2021.623-29.423%200-58.613-7.463-84.425-21.584l-.077-.042c-43.572-23.863-95.596-23.862-139.164-.001l-.085.046c-25.809%2014.117-55.001%2021.581-84.418%2021.581h-.001c-29.45-.001-58.669-7.479-84.498-21.625-43.534-23.845-95.513-23.863-139.063-.058l-.108.06c-25.829%2014.146-55.047%2021.623-84.496%2021.623-29.398%200-58.566-7.451-84.362-21.551l-.142-.075c-43.568-23.863-95.593-23.863-139.163%200l-.081.043c-25.811%2014.12-55.001%2021.583-84.421%2021.583-29.45%200-58.668-7.478-84.497-21.624-7.521-4.118-10.278-13.554-6.159-21.074s13.554-10.277%2021.074-6.158c43.57%2023.862%2095.593%2023.864%20139.163%200l.098-.053c25.807-14.114%2054.991-21.573%2084.406-21.573%2029.398%200%2058.567%207.451%2084.364%2021.55l.14.076c43.534%2023.843%2095.508%2023.864%20139.056.059l.113-.063c25.828-14.145%2055.049-21.622%2084.496-21.622h.002c29.449%200%2058.668%207.478%2084.497%2021.625%2043.57%2023.863%2095.595%2023.862%20139.165.001q.032-.019.065-.036c25.813-14.124%2055.011-21.591%2084.438-21.591%2029.42%200%2058.61%207.463%2084.421%2021.582l.082.045c43.539%2023.847%2095.521%2023.862%20139.074.049l.096-.053c25.829-14.146%2055.047-21.623%2084.496-21.623s58.667%207.477%2084.496%2021.623c43.58%2023.867%2095.604%2023.866%20139.172.005l.118-.064c25.803-14.108%2054.98-21.564%2084.389-21.564%2029.448-.001%2058.666%207.476%2084.494%2021.62l.114.063c43.549%2023.807%2095.528%2023.791%20139.063-.051%207.52-4.121%2016.955-1.361%2021.073%206.159%204.119%207.521%201.361%2016.955-6.159%2021.073-25.828%2014.146-55.045%2021.622-84.492%2021.622'%3e%3canimateTransform%20attributeName='transform'%20calcMode='linear'%20dur='1s'%20from='0%200'%20repeatCount='indefinite'%20to='312.5%200'%20type='translate'/%3e%3c/path%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1220'%20height='75'%20viewBox='610%201101%201220%2075'%3e%3cpath%20fill='%23d0bcff'%20d='M1870.425%201173.746c-29.448%200-58.665-7.477-84.493-21.622l-.09-.049c-43.555-23.82-95.546-23.809-139.091.039l-.113.062c-25.803%2014.109-54.984%2021.567-84.394%2021.568-29.449%200-58.667-7.478-84.495-21.623-43.554-23.852-95.539-23.865-139.089-.052l-.092.051c-25.83%2014.146-55.048%2021.623-84.497%2021.623-29.423%200-58.613-7.463-84.425-21.584l-.077-.042c-43.572-23.863-95.596-23.862-139.164-.001l-.085.046c-25.809%2014.117-55.001%2021.581-84.418%2021.581h-.001c-29.45-.001-58.669-7.479-84.498-21.625-43.534-23.845-95.513-23.863-139.063-.058l-.108.06c-25.829%2014.146-55.047%2021.623-84.496%2021.623-29.398%200-58.566-7.451-84.362-21.551l-.142-.075c-43.568-23.863-95.593-23.863-139.163%200l-.081.043c-25.811%2014.12-55.001%2021.583-84.421%2021.583-29.45%200-58.668-7.478-84.497-21.624-7.521-4.118-10.278-13.554-6.159-21.074s13.554-10.277%2021.074-6.158c43.57%2023.862%2095.593%2023.864%20139.163%200l.098-.053c25.807-14.114%2054.991-21.573%2084.406-21.573%2029.398%200%2058.567%207.451%2084.364%2021.55l.14.076c43.534%2023.843%2095.508%2023.864%20139.056.059l.113-.063c25.828-14.145%2055.049-21.622%2084.496-21.622h.002c29.449%200%2058.668%207.478%2084.497%2021.625%2043.57%2023.863%2095.595%2023.862%20139.165.001q.032-.019.065-.036c25.813-14.124%2055.011-21.591%2084.438-21.591%2029.42%200%2058.61%207.463%2084.421%2021.582l.082.045c43.539%2023.847%2095.521%2023.862%20139.074.049l.096-.053c25.829-14.146%2055.047-21.623%2084.496-21.623s58.667%207.477%2084.496%2021.623c43.58%2023.867%2095.604%2023.866%20139.172.005l.118-.064c25.803-14.108%2054.98-21.564%2084.389-21.564%2029.448-.001%2058.666%207.476%2084.494%2021.62l.114.063c43.549%2023.807%2095.528%2023.791%20139.063-.051%207.52-4.121%2016.955-1.361%2021.073%206.159%204.119%207.521%201.361%2016.955-6.159%2021.073-25.828%2014.146-55.045%2021.622-84.492%2021.622'%3e%3canimateTransform%20attributeName='transform'%20calcMode='linear'%20dur='1s'%20from='0%200'%20repeatCount='indefinite'%20to='312.5%200'%20type='translate'/%3e%3c/path%3e%3c/svg%3e\");-webkit-mask-position:0;mask-position:0;-webkit-mask-size:auto 100%;mask-size:auto 100%;-webkit-mask-repeat:repeat-x;mask-repeat:repeat-x}progress.circle{--_value:attr(value type(<number>), 50);background:conic-gradient(currentColor calc(var(--_value,0) * 1%),var(--active) 0%);border-radius:50%;block-size:2.5rem;inline-size:2.5rem;-webkit-mask-image:radial-gradient(circle,#0000 57%,currentColor 60%);mask-image:radial-gradient(circle,#0000 57%,currentColor 60%)}progress.circle::-webkit-progress-value{background:0 0}progress.circle::-moz-progress-bar{background:0 0}progress.circle.wavy{background:conic-gradient(currentColor calc(var(--_value,0) * 1%),var(--active) 0);-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='480'%20height='480'%20fill='none'%3e%3cpath%20fill='%23d0bcff'%20d='M295.84%2018.168c4.163%203.594%207.898%207.636%2011.723%2011.582%208.982%209.199%2015.965%2013.623%2029.054%2014.21%203.442.04%206.879.016%2010.32-.023%2024.023-.106%2046.223%208.762%2063.445%2025.426%2015.466%2015.648%2025.276%2037.002%2025.662%2059.176-.023%203.55-.086%207.096-.171%2010.645-.133%2010.66%201.763%2019.84%209.074%2027.985%202.227%202.22%204.504%204.374%206.803%206.518%207.48%207.24%2013.335%2014.117%2018.25%2023.313l1.723%203.156c9.935%2019.724%2011.982%2044.682%205.664%2065.89-5.617%2016.737-14.542%2029.311-27.137%2041.517-8.844%208.627-13.592%2015.6-14.21%2028.21-.044%203.536-.014%207.067.022%2010.602.1%2024.28-8.555%2046.572-25.425%2064.007-15.648%2015.466-37.002%2025.276-59.176%2025.662-3.55-.023-7.096-.086-10.645-.171-10.66-.133-19.84%201.763-27.985%209.074-2.22%202.227-4.374%204.504-6.519%206.803-7.238%207.48-14.116%2013.335-23.312%2018.25l-3.156%201.723c-19.724%209.935-44.682%2011.982-65.89%205.664-16.738-5.617-29.31-14.543-41.517-27.137-8.982-9.199-15.965-13.623-29.054-14.21-3.442-.04-6.879-.016-10.32.022-24.023.107-46.223-8.761-63.445-25.425-15.466-15.648-25.276-37.002-25.662-59.176.023-3.55.086-7.096.171-10.645.133-10.66-1.763-19.84-9.074-27.985-2.227-2.22-4.504-4.374-6.803-6.519C20.77%20299.075%2014.915%20292.197%2010%20283l-1.723-3.156c-9.935-19.724-11.982-44.682-5.664-65.89%205.617-16.737%2014.542-29.311%2027.137-41.517%208.844-8.627%2013.592-15.6%2014.21-28.21.044-3.536.014-7.067-.023-10.602-.098-24.28%208.556-46.572%2025.426-64.007%2015.648-15.466%2037.002-25.276%2059.176-25.662%203.55.023%207.096.086%2010.645.171%2010.66.133%2019.84-1.763%2027.985-9.074%202.22-2.227%204.374-4.504%206.518-6.803C180.928%2020.77%20187.804%2014.915%20197%2010l3.156-1.723c30.418-15.321%2069.005-11.063%2095.684%209.891M196%2050a154%20154%200%200%200-2.875%203.5c-9.82%2011.895-25.259%2019.027-40.367%2020.902a164%20164%200%200%201-16.782.508c-16.253-.278-30.131%204.27-42.66%2014.828-10.325%2010.081-17.964%2024.122-18.388%2038.735-.002%202.78.027%205.56.072%208.34.309%2019.165-3.59%2037.379-17.352%2051.62a813%20813%200%200%201-5.515%205.294c-11.667%2011.161-20.677%2023.997-21.371%2040.68-.409%2018.723%203.98%2033.495%2017.015%2047.402a71%2071%200%200%200%205.723%205.066c11.895%209.82%2019.027%2025.259%2020.902%2040.367.465%205.61.617%2011.153.508%2016.782-.278%2016.253%204.27%2030.131%2014.828%2042.66%2010.081%2010.325%2024.122%2017.964%2038.735%2018.388%202.78.002%205.56-.027%208.34-.072%2019.165-.309%2037.379%203.59%2051.62%2017.352a810%20810%200%200%201%205.294%205.515c11.161%2011.667%2023.997%2020.677%2040.68%2021.371%2018.723.409%2033.495-3.98%2047.402-17.015a71%2071%200%200%200%205.066-5.723c9.82-11.895%2025.259-19.027%2040.367-20.902a164%20164%200%200%201%2016.782-.508c16.253.278%2030.131-4.27%2042.66-14.828%2010.325-10.081%2017.964-24.122%2018.388-38.735a487%20487%200%200%200-.072-8.34c-.309-19.165%203.59-37.379%2017.352-51.62a810%20810%200%200%201%205.515-5.294c11.667-11.161%2020.677-23.997%2021.371-40.68.409-18.723-3.98-33.495-17.015-47.402a71%2071%200%200%200-5.723-5.066c-11.895-9.82-19.027-25.259-20.902-40.367a164%20164%200%200%201-.508-16.782c.278-16.253-4.27-30.131-14.828-42.66-10.081-10.325-24.122-17.964-38.735-18.388a487%20487%200%200%200-8.34.072c-19.165.309-37.379-3.59-51.62-17.352a813%20813%200%200%201-5.294-5.515c-11.161-11.667-23.997-20.677-40.68-21.371C225.65%2030.327%20210.23%2035.567%20196%2050'/%3e%3canimateTransform%20attributeName='transform'%20calcMode='linear'%20dur='8s'%20from='360'%20repeatCount='indefinite'%20to='0'%20type='rotate'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='480'%20height='480'%20fill='none'%3e%3cpath%20fill='%23d0bcff'%20d='M295.84%2018.168c4.163%203.594%207.898%207.636%2011.723%2011.582%208.982%209.199%2015.965%2013.623%2029.054%2014.21%203.442.04%206.879.016%2010.32-.023%2024.023-.106%2046.223%208.762%2063.445%2025.426%2015.466%2015.648%2025.276%2037.002%2025.662%2059.176-.023%203.55-.086%207.096-.171%2010.645-.133%2010.66%201.763%2019.84%209.074%2027.985%202.227%202.22%204.504%204.374%206.803%206.518%207.48%207.24%2013.335%2014.117%2018.25%2023.313l1.723%203.156c9.935%2019.724%2011.982%2044.682%205.664%2065.89-5.617%2016.737-14.542%2029.311-27.137%2041.517-8.844%208.627-13.592%2015.6-14.21%2028.21-.044%203.536-.014%207.067.022%2010.602.1%2024.28-8.555%2046.572-25.425%2064.007-15.648%2015.466-37.002%2025.276-59.176%2025.662-3.55-.023-7.096-.086-10.645-.171-10.66-.133-19.84%201.763-27.985%209.074-2.22%202.227-4.374%204.504-6.519%206.803-7.238%207.48-14.116%2013.335-23.312%2018.25l-3.156%201.723c-19.724%209.935-44.682%2011.982-65.89%205.664-16.738-5.617-29.31-14.543-41.517-27.137-8.982-9.199-15.965-13.623-29.054-14.21-3.442-.04-6.879-.016-10.32.022-24.023.107-46.223-8.761-63.445-25.425-15.466-15.648-25.276-37.002-25.662-59.176.023-3.55.086-7.096.171-10.645.133-10.66-1.763-19.84-9.074-27.985-2.227-2.22-4.504-4.374-6.803-6.519C20.77%20299.075%2014.915%20292.197%2010%20283l-1.723-3.156c-9.935-19.724-11.982-44.682-5.664-65.89%205.617-16.737%2014.542-29.311%2027.137-41.517%208.844-8.627%2013.592-15.6%2014.21-28.21.044-3.536.014-7.067-.023-10.602-.098-24.28%208.556-46.572%2025.426-64.007%2015.648-15.466%2037.002-25.276%2059.176-25.662%203.55.023%207.096.086%2010.645.171%2010.66.133%2019.84-1.763%2027.985-9.074%202.22-2.227%204.374-4.504%206.518-6.803C180.928%2020.77%20187.804%2014.915%20197%2010l3.156-1.723c30.418-15.321%2069.005-11.063%2095.684%209.891M196%2050a154%20154%200%200%200-2.875%203.5c-9.82%2011.895-25.259%2019.027-40.367%2020.902a164%20164%200%200%201-16.782.508c-16.253-.278-30.131%204.27-42.66%2014.828-10.325%2010.081-17.964%2024.122-18.388%2038.735-.002%202.78.027%205.56.072%208.34.309%2019.165-3.59%2037.379-17.352%2051.62a813%20813%200%200%201-5.515%205.294c-11.667%2011.161-20.677%2023.997-21.371%2040.68-.409%2018.723%203.98%2033.495%2017.015%2047.402a71%2071%200%200%200%205.723%205.066c11.895%209.82%2019.027%2025.259%2020.902%2040.367.465%205.61.617%2011.153.508%2016.782-.278%2016.253%204.27%2030.131%2014.828%2042.66%2010.081%2010.325%2024.122%2017.964%2038.735%2018.388%202.78.002%205.56-.027%208.34-.072%2019.165-.309%2037.379%203.59%2051.62%2017.352a810%20810%200%200%201%205.294%205.515c11.161%2011.667%2023.997%2020.677%2040.68%2021.371%2018.723.409%2033.495-3.98%2047.402-17.015a71%2071%200%200%200%205.066-5.723c9.82-11.895%2025.259-19.027%2040.367-20.902a164%20164%200%200%201%2016.782-.508c16.253.278%2030.131-4.27%2042.66-14.828%2010.325-10.081%2017.964-24.122%2018.388-38.735a487%20487%200%200%200-.072-8.34c-.309-19.165%203.59-37.379%2017.352-51.62a810%20810%200%200%201%205.515-5.294c11.667-11.161%2020.677-23.997%2021.371-40.68.409-18.723-3.98-33.495-17.015-47.402a71%2071%200%200%200-5.723-5.066c-11.895-9.82-19.027-25.259-20.902-40.367a164%20164%200%200%201-.508-16.782c.278-16.253-4.27-30.131-14.828-42.66-10.081-10.325-24.122-17.964-38.735-18.388a487%20487%200%200%200-8.34.072c-19.165.309-37.379-3.59-51.62-17.352a813%20813%200%200%201-5.294-5.515c-11.161-11.667-23.997-20.677-40.68-21.371C225.65%2030.327%20210.23%2035.567%20196%2050'/%3e%3canimateTransform%20attributeName='transform'%20calcMode='linear'%20dur='8s'%20from='360'%20repeatCount='indefinite'%20to='0'%20type='rotate'/%3e%3c/svg%3e\");-webkit-mask-position:50%;mask-position:50%;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}progress.circle.small{block-size:1.5rem;inline-size:1.5rem}progress.circle.large{block-size:3.5rem;inline-size:3.5rem}progress.circle:not([value]),progress.circle.indeterminate{--_value:50;animation:1s linear infinite to-rotate}:is(nav,.row,.field)>progress:not(.circle,.small,.medium,.large){flex:auto}progress.max{display:unset;color:currentColor;border-radius:inherit;writing-mode:horizontal-tb;opacity:.33;background:0 0;animation:none;position:absolute;inset:0;block-size:100%!important;inline-size:100%!important}progress.max[class*=-text]{opacity:1}progress.max+*{margin-block-start:0}:is(.button,button,.chip)>progress.circle{color:inherit}@keyframes to-linear{0%{margin:0 0 0 -100%}50%{margin:0}to{margin:0 0 0 100%}}@keyframes to-indeterminate{0%{padding:0 100% 0 0}50%{padding:0}to{padding:0 0 0 100%}}@keyframes to-rotate{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.shape{color:var(--on-primary);background-color:var(--primary);border-radius:0;justify-content:center;align-items:center;block-size:3.5rem;inline-size:3.5rem;display:flex;-webkit-mask-position:50%;mask-position:50%;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;border:0!important;margin:0!important;padding:0!important}.transparent>.shape>i{filter:invert()}.shape.tiny-space{-webkit-mask-size:90%;mask-size:90%}.shape.space,.shape.small-space{-webkit-mask-size:80%;mask-size:80%}.shape.medium-space{-webkit-mask-size:70%;mask-size:70%}.shape.large-space{-webkit-mask-size:60%;mask-size:60%}.shape.extra-space{-webkit-mask-size:50%;mask-size:50%}.shape.tiny{block-size:2.5rem;inline-size:2.5rem}.shape.medium{block-size:4.5rem;inline-size:4.5rem}.shape.large{block-size:5.5rem;inline-size:5.5rem}.shape.extra{block-size:6.5rem;inline-size:6.5rem}.shape.max,.shape>.responsive,.shape>.responsive>.responsive{block-size:100%;inline-size:100%;position:absolute;inset:0;border:0!important;margin:0!important;padding:0!important}.shape>.responsive{background:inherit;color:inherit}.shape.rotate{animation:12s linear infinite to-shape-rotate}.shape.rotate>*{animation:12s linear infinite reverse to-shape-rotate}.shape.fast-rotate{animation:6s linear infinite to-shape-rotate}.shape.fast-rotate>*{animation:6s linear infinite reverse to-shape-rotate}.shape.slow-rotate{animation:24s linear infinite to-shape-rotate}.shape.slow-rotate>*{animation:24s linear infinite reverse to-shape-rotate}:is(button,.button,.chip):has(>.shape)>.responsive{border:none}.shape.arch{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='304'%20height='304'%20fill='none'%20viewBox='0%200%20304%20304'%3e%3cpath%20fill='%23d0bcff'%20d='M304%20253.72c0%206.11%200%209.17-.31%2011.74-2.38%2020.05-18.18%2035.85-38.23%2038.23-2.57.31-5.63.31-11.74.31H50.281c-6.112%200-9.168%200-11.737-.31-20.049-2.38-35.856-18.18-38.239-38.23C0%20262.89%200%20259.83%200%20253.72V152C0%2068.05%2068.053%200%20152%200c83.95%200%20152%2068.05%20152%20152z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='304'%20height='304'%20fill='none'%20viewBox='0%200%20304%20304'%3e%3cpath%20fill='%23d0bcff'%20d='M304%20253.72c0%206.11%200%209.17-.31%2011.74-2.38%2020.05-18.18%2035.85-38.23%2038.23-2.57.31-5.63.31-11.74.31H50.281c-6.112%200-9.168%200-11.737-.31-20.049-2.38-35.856-18.18-38.239-38.23C0%20262.89%200%20259.83%200%20253.72V152C0%2068.05%2068.053%200%20152%200c83.95%200%20152%2068.05%20152%20152z'/%3e%3c/svg%3e\")}.shape.arrow{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='316'%20height='278'%20fill='none'%20viewBox='0%200%20316%20278'%3e%3cpath%20fill='%23d0bcff'%20d='M271.57%20122.2c-14.018-21.58-28.035-43.19-42.053-64.77-9.094-14.01-18.35-28.21-30.645-39.34-12.296-11.15-28.224-19.03-44.556-18-14.34.92-27.632%208.63-38.125%2018.7S97.546%2041.26%2089.528%2053.54C67.842%2086.72%2046.13%20119.9%2024.444%20153.1%2014.139%20168.86%203.565%20185.31.713%20204.09c-3.444%2022.69%205.839%2045.8%2022.305%2060.89%2017.219%2015.78%2045.12%2014.5%2066.08%2010.18%2022.977-4.75%2045.443-13.68%2068.877-13.65%2020.072%200%2039.471%206.6%2059.004%2011.4%2019.506%204.77%2040.466%207.71%2059.3.61%2023.38-8.79%2040.169-33.79%2039.712-59.45-.431-23.41-13.534-44.32-26.152-63.8-6.081-9.35-12.161-18.72-18.242-28.07z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='316'%20height='278'%20fill='none'%20viewBox='0%200%20316%20278'%3e%3cpath%20fill='%23d0bcff'%20d='M271.57%20122.2c-14.018-21.58-28.035-43.19-42.053-64.77-9.094-14.01-18.35-28.21-30.645-39.34-12.296-11.15-28.224-19.03-44.556-18-14.34.92-27.632%208.63-38.125%2018.7S97.546%2041.26%2089.528%2053.54C67.842%2086.72%2046.13%20119.9%2024.444%20153.1%2014.139%20168.86%203.565%20185.31.713%20204.09c-3.444%2022.69%205.839%2045.8%2022.305%2060.89%2017.219%2015.78%2045.12%2014.5%2066.08%2010.18%2022.977-4.75%2045.443-13.68%2068.877-13.65%2020.072%200%2039.471%206.6%2059.004%2011.4%2019.506%204.77%2040.466%207.71%2059.3.61%2023.38-8.79%2040.169-33.79%2039.712-59.45-.431-23.41-13.534-44.32-26.152-63.8-6.081-9.35-12.161-18.72-18.242-28.07z'/%3e%3c/svg%3e\")}.shape.boom{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M156.818%2010.16c.753-6.02%201.13-9.03%201.702-9.57a2.145%202.145%200%200%201%202.96%200c.572.54.949%203.55%201.702%209.57l9.578%2076.58c.304%202.43.456%203.64.892%204.15.633.72%201.668.95%202.541.54.601-.28%201.232-1.33%202.493-3.43l39.729-66.04c3.124-5.19%204.686-7.79%205.427-8.05%201.078-.37%202.26.16%202.704%201.22.305.72-.569%203.63-2.317%209.44l-22.23%2073.87c-.706%202.35-1.058%203.52-.863%204.15a2.17%202.17%200%200%200%202.102%201.54c.663-.01%201.663-.71%203.663-2.11l63.01-44.08c4.956-3.47%207.433-5.2%208.214-5.14a2.177%202.177%200%200%201%201.98%202.21c-.014.79-1.988%203.09-5.935%207.68l-50.194%2058.4c-1.593%201.85-2.389%202.78-2.468%203.44-.115.96.414%201.88%201.299%202.26.609.27%201.806.03%204.199-.43l75.397-14.5c5.929-1.14%208.894-1.71%209.58-1.33.998.55%201.398%201.79.915%202.83-.332.71-3.064%202-8.528%204.58l-69.478%2032.83c-2.206%201.04-3.308%201.56-3.648%202.13-.493.83-.382%201.89.272%202.6.45.49%201.636.77%204.009%201.32l74.747%2017.59c5.878%201.38%208.818%202.07%209.29%202.7.687.91.552%202.21-.309%202.96-.593.51-3.61.58-9.646.7l-76.75%201.57c-2.436.05-3.654.08-4.195.46a2.19%202.19%200%200%200-.803%202.49c.214.63%201.184%201.37%203.126%202.85l61.173%2046.62c4.81%203.67%207.216%205.51%207.393%206.27a2.18%202.18%200%200%201-1.48%202.58c-.749.23-3.531-.95-9.096-3.3l-70.749-29.95c-2.246-.95-3.369-1.43-4.019-1.3a2.18%202.18%200%200%200-1.739%201.94c-.059.66.528%201.74%201.703%203.88l37.021%2067.62c2.911%205.31%204.367%207.97%204.219%208.75a2.175%202.175%200%200%201-2.395%201.75c-.778-.1-2.843-2.31-6.973-6.74l-52.517-56.3c-1.667-1.78-2.501-2.68-3.146-2.82a2.15%202.15%200%200%200-2.374%201.06c-.323.58-.22%201.8-.015%204.24l6.467%2076.91c.509%206.05.763%209.07.315%209.72a2.16%202.16%200%200%201-2.895.62c-.672-.41-1.663-3.28-3.645-9.01l-25.204-72.9c-.8-2.32-1.2-3.47-1.73-3.87a2.16%202.16%200%200%200-2.598%200c-.53.4-.93%201.55-1.73%203.87l-25.204%2072.9c-1.982%205.73-2.973%208.6-3.645%209.01-.976.59-2.242.32-2.895-.62-.448-.65-.194-3.67.315-9.72l6.467-76.91c.205-2.44.308-3.66-.015-4.24a2.146%202.146%200%200%200-2.373-1.06c-.646.14-1.48%201.04-3.147%202.82l-52.517%2056.3c-4.13%204.43-6.195%206.64-6.973%206.74a2.175%202.175%200%200%201-2.395-1.75c-.148-.78%201.308-3.44%204.219-8.75l37.021-67.62c1.175-2.14%201.762-3.22%201.703-3.88a2.18%202.18%200%200%200-1.739-1.94c-.65-.13-1.773.35-4.019%201.3l-70.75%2029.95c-5.564%202.35-8.346%203.53-9.095%203.3a2.18%202.18%200%200%201-1.48-2.58c.177-.76%202.583-2.6%207.393-6.27l61.173-46.62c1.942-1.48%202.912-2.22%203.126-2.85a2.19%202.19%200%200%200-.803-2.49c-.541-.38-1.76-.41-4.195-.46l-76.75-1.57c-6.036-.12-9.054-.19-9.646-.7a2.19%202.19%200%200%201-.309-2.96c.472-.63%203.412-1.32%209.29-2.7l74.747-17.59c2.373-.55%203.559-.83%204.01-1.32.653-.71.764-1.77.271-2.6-.34-.57-1.442-1.09-3.648-2.13L15.63%20117.94c-5.464-2.58-8.196-3.87-8.528-4.58a2.18%202.18%200%200%201%20.915-2.83c.686-.38%203.65.19%209.58%201.33l75.397%2014.5c2.393.46%203.59.7%204.199.43a2.18%202.18%200%200%200%201.299-2.26c-.078-.66-.875-1.59-2.468-3.44L45.83%2062.69c-3.947-4.59-5.92-6.89-5.935-7.68a2.18%202.18%200%200%201%201.98-2.21c.78-.06%203.258%201.67%208.214%205.14l63.01%2044.08c2%201.4%203%202.1%203.663%202.11a2.17%202.17%200%200%200%202.102-1.54c.195-.63-.157-1.8-.863-4.15l-22.23-73.87c-1.748-5.81-2.622-8.72-2.317-9.44a2.17%202.17%200%200%201%202.704-1.22c.741.26%202.303%202.86%205.427%208.05L141.314%2088c1.261%202.1%201.892%203.15%202.493%203.43.873.41%201.908.18%202.541-.54.436-.51.588-1.72.892-4.15z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M156.818%2010.16c.753-6.02%201.13-9.03%201.702-9.57a2.145%202.145%200%200%201%202.96%200c.572.54.949%203.55%201.702%209.57l9.578%2076.58c.304%202.43.456%203.64.892%204.15.633.72%201.668.95%202.541.54.601-.28%201.232-1.33%202.493-3.43l39.729-66.04c3.124-5.19%204.686-7.79%205.427-8.05%201.078-.37%202.26.16%202.704%201.22.305.72-.569%203.63-2.317%209.44l-22.23%2073.87c-.706%202.35-1.058%203.52-.863%204.15a2.17%202.17%200%200%200%202.102%201.54c.663-.01%201.663-.71%203.663-2.11l63.01-44.08c4.956-3.47%207.433-5.2%208.214-5.14a2.177%202.177%200%200%201%201.98%202.21c-.014.79-1.988%203.09-5.935%207.68l-50.194%2058.4c-1.593%201.85-2.389%202.78-2.468%203.44-.115.96.414%201.88%201.299%202.26.609.27%201.806.03%204.199-.43l75.397-14.5c5.929-1.14%208.894-1.71%209.58-1.33.998.55%201.398%201.79.915%202.83-.332.71-3.064%202-8.528%204.58l-69.478%2032.83c-2.206%201.04-3.308%201.56-3.648%202.13-.493.83-.382%201.89.272%202.6.45.49%201.636.77%204.009%201.32l74.747%2017.59c5.878%201.38%208.818%202.07%209.29%202.7.687.91.552%202.21-.309%202.96-.593.51-3.61.58-9.646.7l-76.75%201.57c-2.436.05-3.654.08-4.195.46a2.19%202.19%200%200%200-.803%202.49c.214.63%201.184%201.37%203.126%202.85l61.173%2046.62c4.81%203.67%207.216%205.51%207.393%206.27a2.18%202.18%200%200%201-1.48%202.58c-.749.23-3.531-.95-9.096-3.3l-70.749-29.95c-2.246-.95-3.369-1.43-4.019-1.3a2.18%202.18%200%200%200-1.739%201.94c-.059.66.528%201.74%201.703%203.88l37.021%2067.62c2.911%205.31%204.367%207.97%204.219%208.75a2.175%202.175%200%200%201-2.395%201.75c-.778-.1-2.843-2.31-6.973-6.74l-52.517-56.3c-1.667-1.78-2.501-2.68-3.146-2.82a2.15%202.15%200%200%200-2.374%201.06c-.323.58-.22%201.8-.015%204.24l6.467%2076.91c.509%206.05.763%209.07.315%209.72a2.16%202.16%200%200%201-2.895.62c-.672-.41-1.663-3.28-3.645-9.01l-25.204-72.9c-.8-2.32-1.2-3.47-1.73-3.87a2.16%202.16%200%200%200-2.598%200c-.53.4-.93%201.55-1.73%203.87l-25.204%2072.9c-1.982%205.73-2.973%208.6-3.645%209.01-.976.59-2.242.32-2.895-.62-.448-.65-.194-3.67.315-9.72l6.467-76.91c.205-2.44.308-3.66-.015-4.24a2.146%202.146%200%200%200-2.373-1.06c-.646.14-1.48%201.04-3.147%202.82l-52.517%2056.3c-4.13%204.43-6.195%206.64-6.973%206.74a2.175%202.175%200%200%201-2.395-1.75c-.148-.78%201.308-3.44%204.219-8.75l37.021-67.62c1.175-2.14%201.762-3.22%201.703-3.88a2.18%202.18%200%200%200-1.739-1.94c-.65-.13-1.773.35-4.019%201.3l-70.75%2029.95c-5.564%202.35-8.346%203.53-9.095%203.3a2.18%202.18%200%200%201-1.48-2.58c.177-.76%202.583-2.6%207.393-6.27l61.173-46.62c1.942-1.48%202.912-2.22%203.126-2.85a2.19%202.19%200%200%200-.803-2.49c-.541-.38-1.76-.41-4.195-.46l-76.75-1.57c-6.036-.12-9.054-.19-9.646-.7a2.19%202.19%200%200%201-.309-2.96c.472-.63%203.412-1.32%209.29-2.7l74.747-17.59c2.373-.55%203.559-.83%204.01-1.32.653-.71.764-1.77.271-2.6-.34-.57-1.442-1.09-3.648-2.13L15.63%20117.94c-5.464-2.58-8.196-3.87-8.528-4.58a2.18%202.18%200%200%201%20.915-2.83c.686-.38%203.65.19%209.58%201.33l75.397%2014.5c2.393.46%203.59.7%204.199.43a2.18%202.18%200%200%200%201.299-2.26c-.078-.66-.875-1.59-2.468-3.44L45.83%2062.69c-3.947-4.59-5.92-6.89-5.935-7.68a2.18%202.18%200%200%201%201.98-2.21c.78-.06%203.258%201.67%208.214%205.14l63.01%2044.08c2%201.4%203%202.1%203.663%202.11a2.17%202.17%200%200%200%202.102-1.54c.195-.63-.157-1.8-.863-4.15l-22.23-73.87c-1.748-5.81-2.622-8.72-2.317-9.44a2.17%202.17%200%200%201%202.704-1.22c.741.26%202.303%202.86%205.427%208.05L141.314%2088c1.261%202.1%201.892%203.15%202.493%203.43.873.41%201.908.18%202.541-.54.436-.51.588-1.72.892-4.15z'/%3e%3c/svg%3e\")}.shape.bun{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='310'%20height='320'%20fill='none'%20viewBox='0%200%20310%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M0%2081.36A81.35%2081.35%200%200%201%2081.36%200h147.28a81.35%2081.35%200%200%201%2022.7%20159.5.5.5%200%200%200-.37.5c0%20.23.15.43.37.5a81.38%2081.38%200%200%201-22.7%20159.5H81.36A81.35%2081.35%200%200%201%200%20238.64a81.4%2081.4%200%200%201%2058-77.95.72.72%200%200%200%200-1.38A81.4%2081.4%200%200%201%200%2081.36'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='310'%20height='320'%20fill='none'%20viewBox='0%200%20310%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M0%2081.36A81.35%2081.35%200%200%201%2081.36%200h147.28a81.35%2081.35%200%200%201%2022.7%20159.5.5.5%200%200%200-.37.5c0%20.23.15.43.37.5a81.38%2081.38%200%200%201-22.7%20159.5H81.36A81.35%2081.35%200%200%201%200%20238.64a81.4%2081.4%200%200%201%2058-77.95.72.72%200%200%200%200-1.38A81.4%2081.4%200%200%201%200%2081.36'/%3e%3c/svg%3e\")}.shape.burst{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M157.39%202.55c.74-1.32%201.1-1.97%201.55-2.25.65-.4%201.47-.4%202.12%200%20.45.28.81.93%201.55%202.25l25.26%2045.15c.45.81.68%201.22.99%201.46.44.36%201.01.51%201.57.42.39-.06.79-.29%201.58-.77l44.46-26.47c1.29-.77%201.94-1.16%202.46-1.17.77-.03%201.47.38%201.84%201.05.25.47.24%201.22.22%202.73l-.7%2051.73c-.02.93-.02%201.39.12%201.76.2.53.62.95%201.15%201.15.37.14.83.14%201.76.12l51.73-.7c1.51-.02%202.26-.03%202.73.22.67.37%201.08%201.07%201.05%201.84-.01.52-.4%201.17-1.17%202.46l-26.47%2044.46c-.48.79-.71%201.19-.77%201.58-.09.56.06%201.13.42%201.57.24.31.65.54%201.46.99l45.15%2025.26c1.32.74%201.97%201.1%202.25%201.55.4.65.4%201.47%200%202.12-.28.45-.93.81-2.25%201.55l-45.15%2025.26c-.81.45-1.22.68-1.46.99-.36.44-.51%201.01-.42%201.57.06.39.29.79.77%201.58l26.47%2044.46c.77%201.29%201.16%201.94%201.17%202.46.03.77-.38%201.47-1.05%201.84-.47.25-1.22.24-2.73.22l-51.73-.7c-.93-.02-1.39-.02-1.76.12-.53.2-.95.62-1.15%201.15-.14.37-.14.83-.12%201.76l.7%2051.73c.02%201.51.03%202.26-.22%202.73-.37.67-1.07%201.08-1.84%201.05-.52-.01-1.17-.4-2.46-1.17l-44.46-26.47c-.79-.48-1.19-.71-1.58-.77-.56-.09-1.13.06-1.57.42-.31.24-.54.65-.99%201.46l-25.26%2045.15c-.74%201.32-1.1%201.97-1.55%202.25-.65.4-1.47.4-2.12%200-.45-.28-.81-.93-1.55-2.25l-25.26-45.15c-.45-.81-.68-1.22-.99-1.46-.44-.36-1.01-.51-1.57-.42-.39.06-.79.29-1.58.77l-44.46%2026.47c-1.29.77-1.94%201.16-2.46%201.17-.77.03-1.47-.38-1.84-1.05-.25-.47-.24-1.22-.22-2.73l.7-51.73c.02-.93.02-1.39-.12-1.76-.2-.53-.62-.95-1.15-1.15-.37-.14-.83-.14-1.76-.12l-51.73.7c-1.51.02-2.26.03-2.73-.22a2.01%202.01%200%200%201-1.05-1.84c.01-.52.4-1.17%201.17-2.46l26.47-44.46c.48-.79.71-1.19.77-1.58.09-.56-.06-1.13-.42-1.57-.24-.31-.65-.54-1.46-.99L2.55%20162.61c-1.32-.74-1.97-1.1-2.25-1.55-.4-.65-.4-1.47%200-2.12.28-.45.93-.81%202.25-1.55l45.15-25.26c.81-.45%201.22-.68%201.46-.99.36-.44.51-1.01.42-1.57-.06-.39-.29-.79-.77-1.58L22.34%2083.53c-.77-1.29-1.16-1.94-1.17-2.46-.03-.77.38-1.47%201.05-1.84.47-.25%201.22-.24%202.73-.22l51.73.7c.93.02%201.39.02%201.76-.12.53-.2.95-.62%201.15-1.15.14-.37.14-.83.12-1.76l-.7-51.73c-.02-1.51-.03-2.26.22-2.73.37-.67%201.07-1.08%201.84-1.05.52.01%201.17.4%202.46%201.17l44.46%2026.47c.79.48%201.19.71%201.58.77.56.09%201.13-.06%201.57-.42.31-.24.54-.65.99-1.46z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M157.39%202.55c.74-1.32%201.1-1.97%201.55-2.25.65-.4%201.47-.4%202.12%200%20.45.28.81.93%201.55%202.25l25.26%2045.15c.45.81.68%201.22.99%201.46.44.36%201.01.51%201.57.42.39-.06.79-.29%201.58-.77l44.46-26.47c1.29-.77%201.94-1.16%202.46-1.17.77-.03%201.47.38%201.84%201.05.25.47.24%201.22.22%202.73l-.7%2051.73c-.02.93-.02%201.39.12%201.76.2.53.62.95%201.15%201.15.37.14.83.14%201.76.12l51.73-.7c1.51-.02%202.26-.03%202.73.22.67.37%201.08%201.07%201.05%201.84-.01.52-.4%201.17-1.17%202.46l-26.47%2044.46c-.48.79-.71%201.19-.77%201.58-.09.56.06%201.13.42%201.57.24.31.65.54%201.46.99l45.15%2025.26c1.32.74%201.97%201.1%202.25%201.55.4.65.4%201.47%200%202.12-.28.45-.93.81-2.25%201.55l-45.15%2025.26c-.81.45-1.22.68-1.46.99-.36.44-.51%201.01-.42%201.57.06.39.29.79.77%201.58l26.47%2044.46c.77%201.29%201.16%201.94%201.17%202.46.03.77-.38%201.47-1.05%201.84-.47.25-1.22.24-2.73.22l-51.73-.7c-.93-.02-1.39-.02-1.76.12-.53.2-.95.62-1.15%201.15-.14.37-.14.83-.12%201.76l.7%2051.73c.02%201.51.03%202.26-.22%202.73-.37.67-1.07%201.08-1.84%201.05-.52-.01-1.17-.4-2.46-1.17l-44.46-26.47c-.79-.48-1.19-.71-1.58-.77-.56-.09-1.13.06-1.57.42-.31.24-.54.65-.99%201.46l-25.26%2045.15c-.74%201.32-1.1%201.97-1.55%202.25-.65.4-1.47.4-2.12%200-.45-.28-.81-.93-1.55-2.25l-25.26-45.15c-.45-.81-.68-1.22-.99-1.46-.44-.36-1.01-.51-1.57-.42-.39.06-.79.29-1.58.77l-44.46%2026.47c-1.29.77-1.94%201.16-2.46%201.17-.77.03-1.47-.38-1.84-1.05-.25-.47-.24-1.22-.22-2.73l.7-51.73c.02-.93.02-1.39-.12-1.76-.2-.53-.62-.95-1.15-1.15-.37-.14-.83-.14-1.76-.12l-51.73.7c-1.51.02-2.26.03-2.73-.22a2.01%202.01%200%200%201-1.05-1.84c.01-.52.4-1.17%201.17-2.46l26.47-44.46c.48-.79.71-1.19.77-1.58.09-.56-.06-1.13-.42-1.57-.24-.31-.65-.54-1.46-.99L2.55%20162.61c-1.32-.74-1.97-1.1-2.25-1.55-.4-.65-.4-1.47%200-2.12.28-.45.93-.81%202.25-1.55l45.15-25.26c.81-.45%201.22-.68%201.46-.99.36-.44.51-1.01.42-1.57-.06-.39-.29-.79-.77-1.58L22.34%2083.53c-.77-1.29-1.16-1.94-1.17-2.46-.03-.77.38-1.47%201.05-1.84.47-.25%201.22-.24%202.73-.22l51.73.7c.93.02%201.39.02%201.76-.12.53-.2.95-.62%201.15-1.15.14-.37.14-.83.12-1.76l-.7-51.73c-.02-1.51-.03-2.26.22-2.73.37-.67%201.07-1.08%201.84-1.05.52.01%201.17.4%202.46%201.17l44.46%2026.47c.79.48%201.19.71%201.58.77.56.09%201.13-.06%201.57-.42.31-.24.54-.65.99-1.46z'/%3e%3c/svg%3e\")}.shape.circle{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M320%20160c0%2088.366-71.634%20160-160%20160S0%20248.366%200%20160%2071.635%200%20160%200c88.366%200%20160%2071.635%20160%20160'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M320%20160c0%2088.366-71.634%20160-160%20160S0%20248.366%200%20160%2071.635%200%20160%200c88.366%200%20160%2071.635%20160%20160'/%3e%3c/svg%3e\")}.shape.clamshell{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='254'%20fill='none'%20viewBox='0%200%20320%20254'%3e%3cpath%20fill='%23d0bcff'%20d='M306.405%2084.081c6.709%2013.51%2010.063%2020.265%2011.757%2027.322a67.1%2067.1%200%200%201%200%2031.194c-1.694%207.057-5.048%2013.812-11.757%2027.322l-20.438%2041.16c-6.709%2013.51-10.063%2020.265-14.472%2025.501-6.375%207.568-14.411%2012.963-23.236%2015.597C242.155%20254%20235.446%20254%20222.028%20254H97.972c-13.418%200-20.127%200-26.231-1.822-8.825-2.635-16.861-8.029-23.236-15.598-4.409-5.235-7.763-11.991-14.472-25.501l-20.438-41.16c-6.709-13.51-10.063-20.265-11.757-27.322a67.1%2067.1%200%200%201%200-31.194c1.694-7.057%205.048-13.812%2011.757-27.322l20.438-41.16c6.709-13.51%2010.063-20.266%2014.472-25.501C54.88%209.851%2062.916%204.457%2071.741%201.822%2077.845%200%2084.554%200%2097.972%200h124.056c13.418%200%2020.127%200%2026.231%201.822%208.825%202.635%2016.861%208.029%2023.236%2015.598%204.409%205.235%207.763%2011.99%2014.472%2025.501z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='254'%20fill='none'%20viewBox='0%200%20320%20254'%3e%3cpath%20fill='%23d0bcff'%20d='M306.405%2084.081c6.709%2013.51%2010.063%2020.265%2011.757%2027.322a67.1%2067.1%200%200%201%200%2031.194c-1.694%207.057-5.048%2013.812-11.757%2027.322l-20.438%2041.16c-6.709%2013.51-10.063%2020.265-14.472%2025.501-6.375%207.568-14.411%2012.963-23.236%2015.597C242.155%20254%20235.446%20254%20222.028%20254H97.972c-13.418%200-20.127%200-26.231-1.822-8.825-2.635-16.861-8.029-23.236-15.598-4.409-5.235-7.763-11.991-14.472-25.501l-20.438-41.16c-6.709-13.51-10.063-20.265-11.757-27.322a67.1%2067.1%200%200%201%200-31.194c1.694-7.057%205.048-13.812%2011.757-27.322l20.438-41.16c6.709-13.51%2010.063-20.266%2014.472-25.501C54.88%209.851%2062.916%204.457%2071.741%201.822%2077.845%200%2084.554%200%2097.972%200h124.056c13.418%200%2020.127%200%2026.231%201.822%208.825%202.635%2016.861%208.029%2023.236%2015.598%204.409%205.235%207.763%2011.99%2014.472%2025.501z'/%3e%3c/svg%3e\")}.shape.diamond{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='268'%20height='320'%20fill='none'%20viewBox='0%200%20268%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M191.442%20276.481c-16.836%2022.033-25.254%2033.049-34.976%2038.067a49.02%2049.02%200%200%201-44.932%200c-9.722-5.018-18.14-16.034-34.976-38.067l-55.912-73.173c-10.24-13.402-15.36-20.102-17.895-27.276a48.1%2048.1%200%200%201%200-32.064c2.535-7.174%207.655-13.874%2017.895-27.276l55.912-73.173c16.836-22.033%2025.254-33.05%2034.976-38.067a49.02%2049.02%200%200%201%2044.932%200c9.722%205.018%2018.14%2016.034%2034.976%2038.068l55.912%2073.172c10.24%2013.402%2015.36%2020.102%2017.895%2027.276a48.1%2048.1%200%200%201%200%2032.064c-2.535%207.174-7.655%2013.874-17.895%2027.276z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='268'%20height='320'%20fill='none'%20viewBox='0%200%20268%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M191.442%20276.481c-16.836%2022.033-25.254%2033.049-34.976%2038.067a49.02%2049.02%200%200%201-44.932%200c-9.722-5.018-18.14-16.034-34.976-38.067l-55.912-73.173c-10.24-13.402-15.36-20.102-17.895-27.276a48.1%2048.1%200%200%201%200-32.064c2.535-7.174%207.655-13.874%2017.895-27.276l55.912-73.173c16.836-22.033%2025.254-33.05%2034.976-38.067a49.02%2049.02%200%200%201%2044.932%200c9.722%205.018%2018.14%2016.034%2034.976%2038.068l55.912%2073.172c10.24%2013.402%2015.36%2020.102%2017.895%2027.276a48.1%2048.1%200%200%201%200%2032.064c-2.535%207.174-7.655%2013.874-17.895%2027.276z'/%3e%3c/svg%3e\")}.shape.fan{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='280'%20height='280'%20fill='none'%20viewBox='0%200%20280%20280'%3e%3cpath%20fill='%23d0bcff'%20d='M0%2044.21c0-1.56%200-2.34.02-2.999C.717%2018.757%2018.757.717%2041.211.021c.66-.021%201.44-.021%203-.021C52.53%200%2056.69%200%2060.208.11%20179.96%203.825%20276.17%20100.037%20279.89%20219.791c.11%203.518.11%207.678.11%2015.997%200%201.56%200%202.34-.02%203-.7%2022.454-18.74%2040.494-41.19%2041.191-.66.02-1.44.02-3%20.02H62.945c-19.018%200-28.528%200-36.071-2.987a42.53%2042.53%200%200%201-23.887-23.887C0%20245.583%200%20236.073%200%20217.055z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='280'%20height='280'%20fill='none'%20viewBox='0%200%20280%20280'%3e%3cpath%20fill='%23d0bcff'%20d='M0%2044.21c0-1.56%200-2.34.02-2.999C.717%2018.757%2018.757.717%2041.211.021c.66-.021%201.44-.021%203-.021C52.53%200%2056.69%200%2060.208.11%20179.96%203.825%20276.17%20100.037%20279.89%20219.791c.11%203.518.11%207.678.11%2015.997%200%201.56%200%202.34-.02%203-.7%2022.454-18.74%2040.494-41.19%2041.191-.66.02-1.44.02-3%20.02H62.945c-19.018%200-28.528%200-36.071-2.987a42.53%2042.53%200%200%201-23.887-23.887C0%20245.583%200%20236.073%200%20217.055z'/%3e%3c/svg%3e\")}.shape.flower{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20fill-rule='evenodd'%20d='M273.13%2046.863c-11.88-11.875-38.94-6.003-71.58%2012.818C191.77%2023.286%20176.79%200%20160%200c-16.8%200-31.78%2023.284-41.55%2059.678-32.65-18.82-59.7-24.69-71.58-12.817-11.87%2011.876-6%2038.935%2012.82%2071.585C23.29%20128.222%200%20143.204%200%20160c0%2016.793%2023.28%2031.773%2059.68%2041.549-18.83%2032.651-24.7%2059.712-12.83%2071.588%2011.88%2011.876%2038.94%206.001%2071.59-12.827C128.22%20296.711%20143.2%20320%20160%20320c16.79%200%2031.77-23.291%2041.55-59.693%2032.66%2018.829%2059.72%2024.705%2071.6%2012.829%2011.87-11.876%206-38.936-12.83-71.587C296.72%20191.773%20320%20176.793%20320%20160c0-16.796-23.29-31.778-59.7-41.554%2018.83-32.65%2024.7-59.708%2012.83-71.583'%20clip-rule='evenodd'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20fill-rule='evenodd'%20d='M273.13%2046.863c-11.88-11.875-38.94-6.003-71.58%2012.818C191.77%2023.286%20176.79%200%20160%200c-16.8%200-31.78%2023.284-41.55%2059.678-32.65-18.82-59.7-24.69-71.58-12.817-11.87%2011.876-6%2038.935%2012.82%2071.585C23.29%20128.222%200%20143.204%200%20160c0%2016.793%2023.28%2031.773%2059.68%2041.549-18.83%2032.651-24.7%2059.712-12.83%2071.588%2011.88%2011.876%2038.94%206.001%2071.59-12.827C128.22%20296.711%20143.2%20320%20160%20320c16.79%200%2031.77-23.291%2041.55-59.693%2032.66%2018.829%2059.72%2024.705%2071.6%2012.829%2011.87-11.876%206-38.936-12.83-71.587C296.72%20191.773%20320%20176.793%20320%20160c0-16.796-23.29-31.778-59.7-41.554%2018.83-32.65%2024.7-59.708%2012.83-71.583'%20clip-rule='evenodd'/%3e%3c/svg%3e\")}.shape.gem{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='302'%20height='312'%20fill='none'%20viewBox='0%200%20302%20312'%3e%3cpath%20fill='%23d0bcff'%20d='M92.48%2026.632c18.16-13.196%2027.25-19.794%2036.93-23.074a67.3%2067.3%200%200%201%2043.18%200c9.68%203.28%2018.77%209.878%2036.93%2023.074l40.85%2029.673c10.79%207.836%2016.19%2011.754%2020.58%2016.458a67.2%2067.2%200%200%201%2014.32%2023.618c2.14%206.073%203.11%2012.667%205.07%2025.855l7.56%2051.001c3.43%2023.136%205.15%2034.704%203.42%2045.13a67.3%2067.3%200%200%201-21.46%2039.064c-7.87%207.055-18.56%2011.814-39.93%2021.332l-48.41%2021.563c-12.9%205.744-19.35%208.615-25.97%2010.083a67.3%2067.3%200%200%201-29.1%200c-6.62-1.468-13.07-4.339-25.97-10.083l-48.41-21.563c-21.37-9.518-32.06-14.277-39.93-21.332A67.3%2067.3%200%200%201%20.68%20218.367c-1.73-10.426-.01-21.994%203.42-45.13l7.56-51.001c1.96-13.188%202.93-19.782%205.07-25.855a67.2%2067.2%200%200%201%2014.32-23.618c4.39-4.704%209.79-8.622%2020.58-16.458z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='302'%20height='312'%20fill='none'%20viewBox='0%200%20302%20312'%3e%3cpath%20fill='%23d0bcff'%20d='M92.48%2026.632c18.16-13.196%2027.25-19.794%2036.93-23.074a67.3%2067.3%200%200%201%2043.18%200c9.68%203.28%2018.77%209.878%2036.93%2023.074l40.85%2029.673c10.79%207.836%2016.19%2011.754%2020.58%2016.458a67.2%2067.2%200%200%201%2014.32%2023.618c2.14%206.073%203.11%2012.667%205.07%2025.855l7.56%2051.001c3.43%2023.136%205.15%2034.704%203.42%2045.13a67.3%2067.3%200%200%201-21.46%2039.064c-7.87%207.055-18.56%2011.814-39.93%2021.332l-48.41%2021.563c-12.9%205.744-19.35%208.615-25.97%2010.083a67.3%2067.3%200%200%201-29.1%200c-6.62-1.468-13.07-4.339-25.97-10.083l-48.41-21.563c-21.37-9.518-32.06-14.277-39.93-21.332A67.3%2067.3%200%200%201%20.68%20218.367c-1.73-10.426-.01-21.994%203.42-45.13l7.56-51.001c1.96-13.188%202.93-19.782%205.07-25.855a67.2%2067.2%200%200%201%2014.32-23.618c4.39-4.704%209.79-8.622%2020.58-16.458z'/%3e%3c/svg%3e\")}.shape.ghost-ish{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='304'%20height='304'%20fill='none'%20viewBox='0%200%20304%20304'%3e%3cpath%20fill='%23d0bcff'%20d='M0%20144.762C0%2064.812%2068.053%200%20152%200s152%2064.812%20152%20144.762v101.333c0%2031.98-27.221%2057.905-60.8%2057.905-9.953%200-19.347-2.278-27.64-6.315-4.225-2.058-8.441-4.313-12.675-6.578-14.899-7.971-30.019-16.059-46.558-16.059h-8.654c-16.539%200-31.659%208.088-46.558%2016.059-4.234%202.265-8.45%204.52-12.675%206.578C80.147%20301.722%2070.753%20304%2060.8%20304%2027.221%20304%200%20278.075%200%20246.095z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='304'%20height='304'%20fill='none'%20viewBox='0%200%20304%20304'%3e%3cpath%20fill='%23d0bcff'%20d='M0%20144.762C0%2064.812%2068.053%200%20152%200s152%2064.812%20152%20144.762v101.333c0%2031.98-27.221%2057.905-60.8%2057.905-9.953%200-19.347-2.278-27.64-6.315-4.225-2.058-8.441-4.313-12.675-6.578-14.899-7.971-30.019-16.059-46.558-16.059h-8.654c-16.539%200-31.659%208.088-46.558%2016.059-4.234%202.265-8.45%204.52-12.675%206.578C80.147%20301.722%2070.753%20304%2060.8%20304%2027.221%20304%200%20278.075%200%20246.095z'/%3e%3c/svg%3e\")}.shape.heart{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='286'%20fill='none'%20viewBox='0%200%20320%20286'%3e%3cpath%20fill='%23d0bcff'%20d='M251.1.13c-21.661%200-40.987%2010.17-53.619%2026.07L160%2067.51v-.13l-37.481-41.32C109.887%2010.17%2090.561%200%2068.9%200%2030.848%200%200%2031.37%200%2070.06c0%2034%2028.375%2059.41%2048.919%2083.82%2020.47%2024.33%2040.937%2048.64%2061.404%2072.96l45.949%2054.6c1.244%201.47%202.484%202.95%203.728%204.43v.13c1.244-1.48%202.484-2.95%203.728-4.43%2015.315-18.2%2030.63-36.39%2045.949-54.59l61.404-72.96C291.625%20129.61%20320%20104.2%20320%2070.19%20320%2031.5%20289.152.13%20251.1.13'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='286'%20fill='none'%20viewBox='0%200%20320%20286'%3e%3cpath%20fill='%23d0bcff'%20d='M251.1.13c-21.661%200-40.987%2010.17-53.619%2026.07L160%2067.51v-.13l-37.481-41.32C109.887%2010.17%2090.561%200%2068.9%200%2030.848%200%200%2031.37%200%2070.06c0%2034%2028.375%2059.41%2048.919%2083.82%2020.47%2024.33%2040.937%2048.64%2061.404%2072.96l45.949%2054.6c1.244%201.47%202.484%202.95%203.728%204.43v.13c1.244-1.48%202.484-2.95%203.728-4.43%2015.315-18.2%2030.63-36.39%2045.949-54.59l61.404-72.96C291.625%20129.61%20320%20104.2%20320%2070.19%20320%2031.5%20289.152.13%20251.1.13'/%3e%3c/svg%3e\")}.shape.leaf-clover4{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='296'%20height='296'%20fill='none'%20viewBox='0%200%20296%20296'%3e%3cpath%20fill='%23d0bcff'%20d='M21%20148C7.9%20132.34%200%20112.13%200%2090.06%200%2040.32%2040.11%200%2089.6%200c22.39%200%2042.87%208.26%2058.57%2021.91C163.84%208.26%20184.27%200%20206.61%200%20255.98%200%20296%2040.32%20296%2090.06c0%2022.07-7.88%2042.28-20.95%2057.94%2013.07%2015.66%2020.95%2035.87%2020.95%2057.94%200%2049.74-40.02%2090.06-89.39%2090.06-22.34%200-42.77-8.26-58.44-21.91C132.47%20287.74%20111.99%20296%2089.6%20296%2040.11%20296%200%20255.68%200%20205.94c0-22.07%207.9-42.28%2021-57.94'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='296'%20height='296'%20fill='none'%20viewBox='0%200%20296%20296'%3e%3cpath%20fill='%23d0bcff'%20d='M21%20148C7.9%20132.34%200%20112.13%200%2090.06%200%2040.32%2040.11%200%2089.6%200c22.39%200%2042.87%208.26%2058.57%2021.91C163.84%208.26%20184.27%200%20206.61%200%20255.98%200%20296%2040.32%20296%2090.06c0%2022.07-7.88%2042.28-20.95%2057.94%2013.07%2015.66%2020.95%2035.87%2020.95%2057.94%200%2049.74-40.02%2090.06-89.39%2090.06-22.34%200-42.77-8.26-58.44-21.91C132.47%20287.74%20111.99%20296%2089.6%20296%2040.11%20296%200%20255.68%200%20205.94c0-22.07%207.9-42.28%2021-57.94'/%3e%3c/svg%3e\")}.shape.leaft-clover8{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M308.58%20160c25.85%2048.16%206.32%2091.77-43.51%20105.06-13.3%2049.84-56.91%2069.36-105.07%2043.52-48.17%2025.85-91.78%206.32-105.07-43.51C5.1%20251.77-14.43%20208.16%2011.42%20160-14.43%20111.83%205.1%2068.22%2054.93%2054.93%2068.22%205.1%20111.83-14.43%20160%2011.42c48.16-25.85%2091.77-6.32%20105.06%2043.51%2049.84%2013.29%2069.36%2056.9%2043.52%20105.07'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M308.58%20160c25.85%2048.16%206.32%2091.77-43.51%20105.06-13.3%2049.84-56.91%2069.36-105.07%2043.52-48.17%2025.85-91.78%206.32-105.07-43.51C5.1%20251.77-14.43%20208.16%2011.42%20160-14.43%20111.83%205.1%2068.22%2054.93%2054.93%2068.22%205.1%20111.83-14.43%20160%2011.42c48.16-25.85%2091.77-6.32%20105.06%2043.51%2049.84%2013.29%2069.36%2056.9%2043.52%20105.07'/%3e%3c/svg%3e\")}.shape.loading-indicator{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20fill='none'%20viewBox='4%204%2040%2040'%20width='40'%20height='40'%3e%3cpath%20fill='%23d0bcff'%3e%3canimate%20attributeName='d'%20calcMode='spline'%20dur='5s'%20keySplines='0.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8'%20keyTimes='0;%200.14;%200.29;%200.43;%200.57;%200.71;%200.86;%201'%20repeatCount='indefinite'%20values='m37.4%2024.7%200.5%200.7%200.8%200.9%200.8%201.0%200.6%201.0%20-0.1%200.8%20-0.0%200.1%20-0.6%200.7%20-1.1%200.5%20-1.3%200.3%20-1.0%200.2%20-0.9%200.4%20-0.7%201.1%200.1%201.0%200.1%201.1%200.0%201.2%20-0.2%201.1%20-0.4%200.5%20-0.3%200.2%20-0.8%200.2%20-1.2%20-0.4%20-1.2%20-0.4%20-1.0%20-0.5%20-0.8%20-0.1%20-1.3%200.5%20-0.5%200.8%20-0.6%200.9%20-0.6%201.0%20-0.8%200.8%20-0.8%200.2%20-0.1%20-0.0%20-0.9%20-0.3%20-0.8%20-1.0%20-0.6%20-1.0%20-0.6%20-0.9%20-0.5%20-0.7%20-1.3%20-0.3%20-0.9%200.2%20-0.9%200.4%20-1.2%200.5%20-1.2%200.3%20-0.8%20-0.3%20-0.0%20-0.1%20-0.6%20-0.6%20-0.1%20-1.2%200.1%20-1.2%200.0%20-1.1%200.0%20-0.9%20-0.7%20-1.1%20-0.9%20-0.3%20-1.1%20-0.3%20-1.2%20-0.3%20-1.1%20-0.4%20-0.5%20-0.8%20-0.0%200.0%20-0.1%20-0.9%200.6%20-1.0%200.8%20-0.9%200.8%20-0.9%200.5%20-0.7%20-0.0%20-1.4%20-0.5%20-0.7%20-0.8%20-0.9%20-0.8%20-0.9%20-0.6%20-1.0%200.1%20-0.9%200.0%20-0.0%200.5%20-0.8%201.1%20-0.4%201.2%20-0.3%201.1%20-0.3%200.9%20-0.3%200.7%20-1.1%200.0%20-0.9%20-0.0%20-1.1%20-0.1%20-1.2%200.1%20-1.2%200.6%20-0.6%200.0%20-0.1%200.8%20-0.3%201.2%200.3%201.2%200.5%200.9%200.4%200.9%200.2%201.3%20-0.3%200.5%20-0.7%200.6%20-0.9%200.6%20-1.0%200.8%20-1.0%200.9%20-0.3%200.1%200.0%200.8%200.2%200.8%200.8%200.6%201.0%200.6%200.9%200.5%200.8%201.3%200.5%200.8%20-0.1%201.0%20-0.5%201.2%20-0.4%201.2%20-0.4%200.8%200.2%200.3%200.2%200.4%200.5%200.2%201.1%20-0.0%201.2%20-0.1%201.1%20-0.1%201.0%200.7%201.1%200.9%200.4%201.0%200.2%201.3%200.3%201.1%200.5%200.6%200.7%200.0%200.1%200.1%200.8%20-0.5%201.0%20-0.9%201.0%20-0.8%200.9%20-0.5%200.7%20z;m39.9%2024.0%20-0.3%200.8%20-0.4%200.8%20-0.3%200.8%20-0.2%201.5%200.1%200.9%200.1%200.9%20-0.1%200.9%20-0.2%200.8%20-0.3%200.8%20-0.2%200.4%20-0.3%200.4%20-0.5%200.7%20-0.7%200.5%20-0.8%200.4%20-0.8%200.4%20-0.8%200.4%20-1.2%201.0%20-0.5%200.7%20-0.5%200.8%20-0.6%200.6%20-0.6%200.6%20-0.8%200.4%20-0.4%200.2%20-0.5%200.1%20-0.9%200.2%20-0.8%20-0.0%20-0.9%20-0.2%20-0.9%20-0.3%20-0.8%20-0.1%20-1.6%20-0.1%20-0.8%200.2%20-0.9%200.3%20-0.9%200.2%20-0.8%20-0.0%20-0.9%20-0.2%20-0.5%20-0.1%20-0.4%20-0.2%20-0.8%20-0.4%20-0.6%20-0.5%20-0.6%20-0.7%20-0.5%20-0.8%20-0.5%20-0.7%20-1.2%20-1.0%20-0.7%20-0.4%20-0.9%20-0.4%20-0.8%20-0.4%20-0.6%20-0.5%20-0.6%20-0.7%20-0.3%20-0.4%20-0.2%20-0.4%20-0.3%20-0.8%20-0.2%20-0.8%20-0.1%20-0.9%200.1%20-0.9%200.1%20-0.9%20-0.2%20-1.5%20-0.3%20-0.8%20-0.4%20-0.8%20-0.3%20-0.8%20-0.2%20-0.8%20-0.1%20-0.9%200.1%20-0.7%20-0.0%20-0.2%200.2%20-0.8%200.4%20-0.8%200.5%20-0.7%200.6%20-0.6%200.7%20-0.7%200.5%20-0.6%200.6%20-1.3%200.3%20-0.9%200.2%20-0.8%200.3%20-0.8%200.5%20-0.7%200.5%20-0.6%200.2%20-0.2%200.5%20-0.4%200.8%20-0.4%200.8%20-0.3%200.8%20-0.2%200.9%20-0.0%200.8%20-0.1%201.4%20-0.5%200.7%20-0.4%200.7%20-0.5%200.7%20-0.5%200.8%20-0.3%200.8%20-0.2%200.9%20-0.1%200.0%20-0.0%200.8%200.1%200.9%200.2%200.8%200.3%200.7%200.5%200.7%200.5%200.7%200.4%201.4%200.5%200.8%200.1%200.9%200.0%200.9%200.2%200.8%200.3%200.7%200.4%200.5%200.4%200.2%200.1%200.5%200.7%200.5%200.7%200.3%200.8%200.2%200.8%200.3%200.9%200.6%201.3%200.5%200.6%200.7%200.7%200.6%200.6%200.5%200.7%200.4%200.8%200.2%200.8%200.0%200.2%200.1%200.7%20-0.1%200.9%20z;m38.9%2024.2%20-0.2%200.8%20-0.2%200.7%20-0.3%200.8%20-0.2%200.8%20-0.3%200.7%20-0.2%200.8%20-0.3%200.8%20-0.2%200.7%20-0.3%200.8%20-0.2%200.8%20-0.3%200.7%20-0.2%200.8%20-0.4%201.0%20-0.4%200.8%20-0.4%200.8%20-0.6%200.6%20-0.7%200.5%200.0%200.1%20-0.7%200.4%20-0.8%200.3%20-0.8%200.3%20-0.9%200.1%20-1.1%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-1.1%20-0.0%20-0.9%20-0.1%20-0.8%20-0.3%20-0.8%20-0.3%20-0.7%20-0.5%20-0.1%200.0%20-0.6%20-0.5%20-0.6%20-0.7%20-0.4%20-0.7%20-0.4%20-0.8%20-0.4%20-1.0%20-0.2%20-0.8%20-0.3%20-0.7%20-0.2%20-0.8%20-0.3%20-0.8%20-0.2%20-0.7%20-0.3%20-0.8%20-0.2%20-0.8%20-0.3%20-0.7%20-0.2%20-0.8%20-0.3%20-0.7%20-0.2%20-0.8%20-0.3%20-0.8%20-0.2%20-0.7%20-0.3%20-1.1%20-0.2%20-0.9%20-0.0%20-0.8%200.0%20-0.9%200.2%20-0.8%200.1%20-0.1%200.3%20-0.7%200.4%20-0.8%200.6%20-0.6%200.6%20-0.6%200.9%20-0.7%200.6%20-0.5%200.7%20-0.4%200.6%20-0.5%200.7%20-0.5%200.6%20-0.4%200.7%20-0.5%200.6%20-0.5%200.7%20-0.5%200.6%20-0.4%200.7%20-0.5%200.6%20-0.5%200.7%20-0.4%200.6%20-0.5%200.9%20-0.7%200.8%20-0.4%200.8%20-0.3%200.8%20-0.2%200.8%20-0.0%200.1%20-0.0%200.9%200.0%200.8%200.2%200.8%200.3%200.8%200.4%200.9%200.7%200.6%200.5%200.7%200.4%200.6%200.5%200.7%200.5%200.6%200.4%200.7%200.5%200.6%200.5%200.7%200.5%200.6%200.4%200.7%200.5%200.6%200.5%200.7%200.4%200.6%200.5%200.9%200.7%200.6%200.6%200.6%200.7%200.4%200.7%200.3%200.7%200.0%200.1%200.2%200.8%200.1%200.9%20-0.0%200.9%20-0.2%200.8%20-0.3%201.1%20z;m39.6%2024.0%20-0.1%200.8%20-0.3%200.8%20-0.2%200.8%20-0.3%200.7%20-0.3%200.8%20-0.4%200.7%20-0.4%200.7%20-0.5%200.6%20-0.4%200.6%20-0.6%200.6%20-0.6%200.6%20-0.4%200.4%20-0.6%200.6%20-0.4%200.5%20-0.9%200.8%20-0.5%200.5%20-0.6%200.6%20-0.4%200.4%20-0.7%200.7%20-0.5%200.5%20-0.6%200.4%20-0.7%200.5%20-0.6%200.4%20-0.7%200.4%20-0.7%200.3%20-0.8%200.3%20-0.8%200.3%20-0.8%200.2%20-0.8%200.1%20-0.8%200.1%20-0.8%200.1%20-0.9%200.0%20-0.8%20-0.0%20-0.9%20-0.1%20-0.8%20-0.2%20-0.8%20-0.2%20-0.9%20-0.2%20-0.8%20-0.3%20-0.8%20-0.4%20-0.8%20-0.4%20-0.7%20-0.5%20-0.7%20-0.5%20-0.7%20-0.5%20-0.6%20-0.6%20-0.1%20-0.1%20-0.5%20-0.6%20-0.6%20-0.7%20-0.5%20-0.7%20-0.5%20-0.8%20-0.4%20-0.7%20-0.4%20-0.8%20-0.3%20-0.8%20-0.2%20-0.8%20-0.2%20-0.9%20-0.2%20-0.8%20-0.1%20-0.9%200.0%20-0.8%200.0%20-0.9%200.1%20-0.8%200.1%20-0.8%200.1%20-0.8%200.3%20-0.8%200.2%20-0.8%200.3%20-0.7%200.4%20-0.8%200.3%20-0.7%200.5%20-0.6%200.4%20-0.7%200.4%20-0.5%200.6%20-0.6%200.6%20-0.7%200.4%20-0.4%200.6%20-0.6%200.5%20-0.4%200.8%20-0.9%200.5%20-0.5%200.6%20-0.6%200.4%20-0.4%200.7%20-0.7%200.5%20-0.5%200.6%20-0.4%200.7%20-0.5%200.6%20-0.4%200.7%20-0.4%200.7%20-0.3%200.8%20-0.3%200.8%20-0.3%200.8%20-0.2%200.8%20-0.1%200.8%20-0.1%200.8%20-0.1%200.9%20-0.0%200.8%200.0%200.9%200.1%200.8%200.2%200.8%200.2%200.9%200.2%200.8%200.4%200.8%200.3%200.8%200.4%200.7%200.5%200.7%200.5%200.7%200.5%200.6%200.7%200.1%20-0.0%200.5%200.6%200.6%200.7%200.5%200.7%200.5%200.8%200.4%200.7%200.3%200.8%200.4%200.8%200.2%200.8%200.2%200.9%200.2%200.8%200.1%200.9%200.0%200.8%20-0.0%200.8%20-0.1%200.9%20z;m40.0%2024.0%20-0.1%200.8%20-0.5%200.8%20-0.6%200.8%20-0.6%200.6%20-0.6%200.7%20-0.5%200.6%20-0.7%201.2%20-0.1%200.7%20-0.1%200.8%20-0.0%200.9%20-0.1%200.9%20-0.1%200.9%20-0.2%200.9%20-0.5%200.7%20-0.0%200.0%20-0.7%200.5%20-0.9%200.2%20-0.9%200.1%20-0.9%200.1%20-0.8%200.0%20-0.8%200.1%20-0.8%200.1%20-1.2%200.7%20-0.6%200.5%20-0.7%200.6%20-0.6%200.6%20-0.8%200.6%20-0.8%200.5%20-0.8%200.1%20-0.0%200.0%20-0.8%20-0.1%20-0.8%20-0.5%20-0.8%20-0.6%20-0.6%20-0.6%20-0.7%20-0.6%20-0.6%20-0.5%20-1.2%20-0.7%20-0.7%20-0.1%20-0.8%20-0.1%20-0.9%20-0.0%20-0.9%20-0.1%20-0.9%20-0.1%20-0.9%20-0.2%20-0.7%20-0.5%20-0.0%200.0%20-0.5%20-0.7%20-0.2%20-0.9%20-0.1%20-0.9%20-0.1%20-0.9%20-0.0%20-0.8%20-0.1%20-0.8%20-0.1%20-0.8%20-0.7%20-1.2%20-0.5%20-0.6%20-0.6%20-0.7%20-0.6%20-0.6%20-0.6%20-0.8%20-0.5%20-0.8%20-0.1%20-0.8%20-0.0%20-0.0%200.1%20-0.8%200.5%20-0.8%200.6%20-0.8%200.6%20-0.6%200.6%20-0.7%200.5%20-0.6%200.7%20-1.2%200.1%20-0.7%200.1%20-0.8%200.0%20-0.9%200.1%20-0.9%200.1%20-0.9%200.2%20-0.9%200.5%20-0.7%20-0.0%20-0.0%200.7%20-0.5%200.9%20-0.2%200.9%20-0.1%200.9%20-0.1%200.8%20-0.0%200.8%20-0.1%200.8%20-0.1%201.2%20-0.7%200.6%20-0.5%200.7%20-0.6%200.6%20-0.6%200.8%20-0.6%200.8%20-0.5%200.8%20-0.1%200.0%20-0.0%200.8%200.1%200.8%200.5%200.8%200.6%200.6%200.6%200.7%200.6%200.6%200.5%201.2%200.7%200.7%200.1%200.8%200.1%200.9%200.0%200.9%200.1%200.9%200.1%200.9%200.2%200.7%200.5%200.0%20-0.0%200.5%200.7%200.2%200.9%200.1%200.9%200.1%200.9%200.0%200.8%200.1%200.8%200.1%200.8%200.7%201.2%200.5%200.6%200.6%200.7%200.6%200.6%200.6%200.8%200.5%200.8%200.1%200.8%20z;m36.9%2024.6%200.1%200.7%200.2%200.8%200.2%200.7%200.4%200.9%200.4%200.9%200.2%200.9%200.1%201.0%200.1%200.9%20-0.1%200.9%20-0.3%200.9%20-0.3%200.9%20-0.4%200.8%20-0.5%200.8%20-0.6%200.6%20-0.1%200.1%20-0.6%200.6%20-0.8%200.5%20-0.8%200.4%20-0.9%200.3%20-0.9%200.3%20-0.9%200.1%20-0.9%20-0.1%20-1.0%20-0.1%20-0.9%20-0.2%20-0.9%20-0.4%20-0.9%20-0.4%20-0.7%20-0.2%20-0.8%20-0.2%20-0.7%20-0.1%20-1.2%200.0%20-0.7%200.1%20-0.8%200.2%20-0.7%200.2%20-0.9%200.4%20-0.9%200.4%20-0.9%200.2%20-1.0%200.1%20-0.9%200.1%20-0.9%20-0.1%20-0.9%20-0.3%20-0.9%20-0.3%20-0.8%20-0.4%20-0.8%20-0.5%20-0.6%20-0.6%20-0.1%20-0.1%20-0.6%20-0.6%20-0.5%20-0.8%20-0.4%20-0.8%20-0.3%20-0.9%20-0.3%20-0.9%20-0.1%20-0.9%200.1%20-0.9%200.1%20-1.0%200.2%20-0.9%200.4%20-0.9%200.4%20-0.9%200.2%20-0.7%200.2%20-0.8%200.1%20-0.7%20-0.0%20-1.2%20-0.1%20-0.7%20-0.2%20-0.8%20-0.2%20-0.7%20-0.4%20-0.9%20-0.4%20-0.9%20-0.2%20-0.9%20-0.1%20-1.0%20-0.1%20-0.9%200.1%20-0.9%200.3%20-0.9%200.3%20-0.9%200.4%20-0.8%200.5%20-0.8%200.6%20-0.6%200.1%20-0.1%200.6%20-0.6%200.8%20-0.5%200.8%20-0.4%200.9%20-0.3%200.9%20-0.3%200.9%20-0.1%200.9%200.1%201.0%200.1%200.9%200.2%200.9%200.4%200.9%200.4%200.7%200.2%200.8%200.2%200.7%200.1%201.2%20-0.0%200.7%20-0.1%200.8%20-0.2%200.7%20-0.2%200.9%20-0.4%200.9%20-0.4%200.9%20-0.2%201.0%20-0.1%200.9%20-0.1%200.9%200.1%200.9%200.3%200.9%200.3%200.8%200.4%200.8%200.5%200.6%200.6%200.1%200.1%200.6%200.6%200.5%200.8%200.4%200.8%200.3%200.9%200.3%200.9%200.1%200.9%20-0.1%200.9%20-0.1%201.0%20-0.2%200.9%20-0.4%200.9%20-0.4%200.9%20-0.2%200.7%20-0.2%200.8%20-0.1%200.7%20z;m37.7%2024.0%20-0.3%200.7%20-0.4%200.7%20-0.3%200.6%20-0.3%200.7%20-0.4%200.6%20-0.3%200.5%20-0.4%200.6%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.3%200.4%20-0.5%200.4%20-0.8%200.8%20-0.4%200.5%20-0.4%200.3%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.6%200.4%20-0.5%200.3%20-0.6%200.4%20-0.7%200.3%20-0.6%200.3%20-0.7%200.4%20-0.7%200.3%20-0.7%200.2%20-0.7%200.3%20-0.9%200.3%20-0.8%200.2%20-0.8%200.1%20-0.9%200.1%20-1.0%200.1%20-0.9%20-0.0%20-0.9%20-0.1%20-0.9%20-0.1%20-0.9%20-0.3%20-0.9%20-0.3%20-0.8%20-0.4%20-0.8%20-0.6%20-0.7%20-0.6%20-0.0%200.0%20-0.6%20-0.7%20-0.6%20-0.8%20-0.4%20-0.8%20-0.3%20-0.9%20-0.3%20-0.9%20-0.1%20-0.9%20-0.1%20-0.9%200.0%20-0.9%200.1%20-1.0%200.1%20-0.9%200.1%20-0.8%200.2%20-0.8%200.3%20-0.9%200.3%20-0.7%200.2%20-0.7%200.3%20-0.7%200.4%20-0.7%200.3%20-0.6%200.3%20-0.7%200.4%20-0.6%200.3%20-0.5%200.4%20-0.6%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.3%20-0.4%200.5%20-0.4%200.8%20-0.8%200.4%20-0.5%200.4%20-0.3%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.6%20-0.4%200.5%20-0.3%200.6%20-0.4%200.7%20-0.3%200.6%20-0.3%200.7%20-0.4%200.7%20-0.3%200.7%20-0.2%200.7%20-0.3%200.9%20-0.3%200.8%20-0.2%200.8%20-0.1%200.9%20-0.1%201.0%20-0.1%200.9%200.0%200.9%200.1%200.9%200.1%200.9%200.3%200.9%200.3%200.8%200.4%200.8%200.6%200.7%200.6%20-0.0%200.0%200.6%200.7%200.6%200.8%200.4%200.8%200.3%200.9%200.3%200.9%200.1%200.9%200.1%200.9%20-0.0%200.9%20-0.1%201.0%20-0.1%200.9%20-0.1%200.8%20-0.2%200.8%20-0.3%200.9%20-0.3%200.7%20z;m37.4%2024.7%200.5%200.7%200.8%200.9%200.8%201.0%200.6%201.0%20-0.1%200.8%20-0.0%200.1%20-0.6%200.7%20-1.1%200.5%20-1.3%200.3%20-1.0%200.2%20-0.9%200.4%20-0.7%201.1%200.1%201.0%200.1%201.1%200.0%201.2%20-0.2%201.1%20-0.4%200.5%20-0.3%200.2%20-0.8%200.2%20-1.2%20-0.4%20-1.2%20-0.4%20-1.0%20-0.5%20-0.8%20-0.1%20-1.3%200.5%20-0.5%200.8%20-0.6%200.9%20-0.6%201.0%20-0.8%200.8%20-0.8%200.2%20-0.1%20-0.0%20-0.9%20-0.3%20-0.8%20-1.0%20-0.6%20-1.0%20-0.6%20-0.9%20-0.5%20-0.7%20-1.3%20-0.3%20-0.9%200.2%20-0.9%200.4%20-1.2%200.5%20-1.2%200.3%20-0.8%20-0.3%20-0.0%20-0.1%20-0.6%20-0.6%20-0.1%20-1.2%200.1%20-1.2%200.0%20-1.1%200.0%20-0.9%20-0.7%20-1.1%20-0.9%20-0.3%20-1.1%20-0.3%20-1.2%20-0.3%20-1.1%20-0.4%20-0.5%20-0.8%20-0.0%200.0%20-0.1%20-0.9%200.6%20-1.0%200.8%20-0.9%200.8%20-0.9%200.5%20-0.7%20-0.0%20-1.4%20-0.5%20-0.7%20-0.8%20-0.9%20-0.8%20-0.9%20-0.6%20-1.0%200.1%20-0.9%200.0%20-0.0%200.5%20-0.8%201.1%20-0.4%201.2%20-0.3%201.1%20-0.3%200.9%20-0.3%200.7%20-1.1%200.0%20-0.9%20-0.0%20-1.1%20-0.1%20-1.2%200.1%20-1.2%200.6%20-0.6%200.0%20-0.1%200.8%20-0.3%201.2%200.3%201.2%200.5%200.9%200.4%200.9%200.2%201.3%20-0.3%200.5%20-0.7%200.6%20-0.9%200.6%20-1.0%200.8%20-1.0%200.9%20-0.3%200.1%200.0%200.8%200.2%200.8%200.8%200.6%201.0%200.6%200.9%200.5%200.8%201.3%200.5%200.8%20-0.1%201.0%20-0.5%201.2%20-0.4%201.2%20-0.4%200.8%200.2%200.3%200.2%200.4%200.5%200.2%201.1%20-0.0%201.2%20-0.1%201.1%20-0.1%201.0%200.7%201.1%200.9%200.4%201.0%200.2%201.3%200.3%201.1%200.5%200.6%200.7%200.0%200.1%200.1%200.8%20-0.5%201.0%20-0.9%201.0%20-0.8%200.9%20-0.5%200.7%20z'/%3e%3canimateTransform%20attributeName='transform'%20attributeType='XML'%20calcMode='spline'%20dur='5s'%20keySplines='0.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8'%20keyTimes='0;%200.14;%200.29;%200.43;%200.57;%200.71;%200.86;%201'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2024;%20154%2024%2024;%20309%2024%2024;%20463%2024%2024;%20617%2024%2024;%20771%2024%2024;%20926%2024%2024;%201080%2024%2024'/%3e%3c/path%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20fill='none'%20viewBox='4%204%2040%2040'%20width='40'%20height='40'%3e%3cpath%20fill='%23d0bcff'%3e%3canimate%20attributeName='d'%20calcMode='spline'%20dur='5s'%20keySplines='0.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8'%20keyTimes='0;%200.14;%200.29;%200.43;%200.57;%200.71;%200.86;%201'%20repeatCount='indefinite'%20values='m37.4%2024.7%200.5%200.7%200.8%200.9%200.8%201.0%200.6%201.0%20-0.1%200.8%20-0.0%200.1%20-0.6%200.7%20-1.1%200.5%20-1.3%200.3%20-1.0%200.2%20-0.9%200.4%20-0.7%201.1%200.1%201.0%200.1%201.1%200.0%201.2%20-0.2%201.1%20-0.4%200.5%20-0.3%200.2%20-0.8%200.2%20-1.2%20-0.4%20-1.2%20-0.4%20-1.0%20-0.5%20-0.8%20-0.1%20-1.3%200.5%20-0.5%200.8%20-0.6%200.9%20-0.6%201.0%20-0.8%200.8%20-0.8%200.2%20-0.1%20-0.0%20-0.9%20-0.3%20-0.8%20-1.0%20-0.6%20-1.0%20-0.6%20-0.9%20-0.5%20-0.7%20-1.3%20-0.3%20-0.9%200.2%20-0.9%200.4%20-1.2%200.5%20-1.2%200.3%20-0.8%20-0.3%20-0.0%20-0.1%20-0.6%20-0.6%20-0.1%20-1.2%200.1%20-1.2%200.0%20-1.1%200.0%20-0.9%20-0.7%20-1.1%20-0.9%20-0.3%20-1.1%20-0.3%20-1.2%20-0.3%20-1.1%20-0.4%20-0.5%20-0.8%20-0.0%200.0%20-0.1%20-0.9%200.6%20-1.0%200.8%20-0.9%200.8%20-0.9%200.5%20-0.7%20-0.0%20-1.4%20-0.5%20-0.7%20-0.8%20-0.9%20-0.8%20-0.9%20-0.6%20-1.0%200.1%20-0.9%200.0%20-0.0%200.5%20-0.8%201.1%20-0.4%201.2%20-0.3%201.1%20-0.3%200.9%20-0.3%200.7%20-1.1%200.0%20-0.9%20-0.0%20-1.1%20-0.1%20-1.2%200.1%20-1.2%200.6%20-0.6%200.0%20-0.1%200.8%20-0.3%201.2%200.3%201.2%200.5%200.9%200.4%200.9%200.2%201.3%20-0.3%200.5%20-0.7%200.6%20-0.9%200.6%20-1.0%200.8%20-1.0%200.9%20-0.3%200.1%200.0%200.8%200.2%200.8%200.8%200.6%201.0%200.6%200.9%200.5%200.8%201.3%200.5%200.8%20-0.1%201.0%20-0.5%201.2%20-0.4%201.2%20-0.4%200.8%200.2%200.3%200.2%200.4%200.5%200.2%201.1%20-0.0%201.2%20-0.1%201.1%20-0.1%201.0%200.7%201.1%200.9%200.4%201.0%200.2%201.3%200.3%201.1%200.5%200.6%200.7%200.0%200.1%200.1%200.8%20-0.5%201.0%20-0.9%201.0%20-0.8%200.9%20-0.5%200.7%20z;m39.9%2024.0%20-0.3%200.8%20-0.4%200.8%20-0.3%200.8%20-0.2%201.5%200.1%200.9%200.1%200.9%20-0.1%200.9%20-0.2%200.8%20-0.3%200.8%20-0.2%200.4%20-0.3%200.4%20-0.5%200.7%20-0.7%200.5%20-0.8%200.4%20-0.8%200.4%20-0.8%200.4%20-1.2%201.0%20-0.5%200.7%20-0.5%200.8%20-0.6%200.6%20-0.6%200.6%20-0.8%200.4%20-0.4%200.2%20-0.5%200.1%20-0.9%200.2%20-0.8%20-0.0%20-0.9%20-0.2%20-0.9%20-0.3%20-0.8%20-0.1%20-1.6%20-0.1%20-0.8%200.2%20-0.9%200.3%20-0.9%200.2%20-0.8%20-0.0%20-0.9%20-0.2%20-0.5%20-0.1%20-0.4%20-0.2%20-0.8%20-0.4%20-0.6%20-0.5%20-0.6%20-0.7%20-0.5%20-0.8%20-0.5%20-0.7%20-1.2%20-1.0%20-0.7%20-0.4%20-0.9%20-0.4%20-0.8%20-0.4%20-0.6%20-0.5%20-0.6%20-0.7%20-0.3%20-0.4%20-0.2%20-0.4%20-0.3%20-0.8%20-0.2%20-0.8%20-0.1%20-0.9%200.1%20-0.9%200.1%20-0.9%20-0.2%20-1.5%20-0.3%20-0.8%20-0.4%20-0.8%20-0.3%20-0.8%20-0.2%20-0.8%20-0.1%20-0.9%200.1%20-0.7%20-0.0%20-0.2%200.2%20-0.8%200.4%20-0.8%200.5%20-0.7%200.6%20-0.6%200.7%20-0.7%200.5%20-0.6%200.6%20-1.3%200.3%20-0.9%200.2%20-0.8%200.3%20-0.8%200.5%20-0.7%200.5%20-0.6%200.2%20-0.2%200.5%20-0.4%200.8%20-0.4%200.8%20-0.3%200.8%20-0.2%200.9%20-0.0%200.8%20-0.1%201.4%20-0.5%200.7%20-0.4%200.7%20-0.5%200.7%20-0.5%200.8%20-0.3%200.8%20-0.2%200.9%20-0.1%200.0%20-0.0%200.8%200.1%200.9%200.2%200.8%200.3%200.7%200.5%200.7%200.5%200.7%200.4%201.4%200.5%200.8%200.1%200.9%200.0%200.9%200.2%200.8%200.3%200.7%200.4%200.5%200.4%200.2%200.1%200.5%200.7%200.5%200.7%200.3%200.8%200.2%200.8%200.3%200.9%200.6%201.3%200.5%200.6%200.7%200.7%200.6%200.6%200.5%200.7%200.4%200.8%200.2%200.8%200.0%200.2%200.1%200.7%20-0.1%200.9%20z;m38.9%2024.2%20-0.2%200.8%20-0.2%200.7%20-0.3%200.8%20-0.2%200.8%20-0.3%200.7%20-0.2%200.8%20-0.3%200.8%20-0.2%200.7%20-0.3%200.8%20-0.2%200.8%20-0.3%200.7%20-0.2%200.8%20-0.4%201.0%20-0.4%200.8%20-0.4%200.8%20-0.6%200.6%20-0.7%200.5%200.0%200.1%20-0.7%200.4%20-0.8%200.3%20-0.8%200.3%20-0.9%200.1%20-1.1%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-0.8%20-0.0%20-1.1%20-0.0%20-0.9%20-0.1%20-0.8%20-0.3%20-0.8%20-0.3%20-0.7%20-0.5%20-0.1%200.0%20-0.6%20-0.5%20-0.6%20-0.7%20-0.4%20-0.7%20-0.4%20-0.8%20-0.4%20-1.0%20-0.2%20-0.8%20-0.3%20-0.7%20-0.2%20-0.8%20-0.3%20-0.8%20-0.2%20-0.7%20-0.3%20-0.8%20-0.2%20-0.8%20-0.3%20-0.7%20-0.2%20-0.8%20-0.3%20-0.7%20-0.2%20-0.8%20-0.3%20-0.8%20-0.2%20-0.7%20-0.3%20-1.1%20-0.2%20-0.9%20-0.0%20-0.8%200.0%20-0.9%200.2%20-0.8%200.1%20-0.1%200.3%20-0.7%200.4%20-0.8%200.6%20-0.6%200.6%20-0.6%200.9%20-0.7%200.6%20-0.5%200.7%20-0.4%200.6%20-0.5%200.7%20-0.5%200.6%20-0.4%200.7%20-0.5%200.6%20-0.5%200.7%20-0.5%200.6%20-0.4%200.7%20-0.5%200.6%20-0.5%200.7%20-0.4%200.6%20-0.5%200.9%20-0.7%200.8%20-0.4%200.8%20-0.3%200.8%20-0.2%200.8%20-0.0%200.1%20-0.0%200.9%200.0%200.8%200.2%200.8%200.3%200.8%200.4%200.9%200.7%200.6%200.5%200.7%200.4%200.6%200.5%200.7%200.5%200.6%200.4%200.7%200.5%200.6%200.5%200.7%200.5%200.6%200.4%200.7%200.5%200.6%200.5%200.7%200.4%200.6%200.5%200.9%200.7%200.6%200.6%200.6%200.7%200.4%200.7%200.3%200.7%200.0%200.1%200.2%200.8%200.1%200.9%20-0.0%200.9%20-0.2%200.8%20-0.3%201.1%20z;m39.6%2024.0%20-0.1%200.8%20-0.3%200.8%20-0.2%200.8%20-0.3%200.7%20-0.3%200.8%20-0.4%200.7%20-0.4%200.7%20-0.5%200.6%20-0.4%200.6%20-0.6%200.6%20-0.6%200.6%20-0.4%200.4%20-0.6%200.6%20-0.4%200.5%20-0.9%200.8%20-0.5%200.5%20-0.6%200.6%20-0.4%200.4%20-0.7%200.7%20-0.5%200.5%20-0.6%200.4%20-0.7%200.5%20-0.6%200.4%20-0.7%200.4%20-0.7%200.3%20-0.8%200.3%20-0.8%200.3%20-0.8%200.2%20-0.8%200.1%20-0.8%200.1%20-0.8%200.1%20-0.9%200.0%20-0.8%20-0.0%20-0.9%20-0.1%20-0.8%20-0.2%20-0.8%20-0.2%20-0.9%20-0.2%20-0.8%20-0.3%20-0.8%20-0.4%20-0.8%20-0.4%20-0.7%20-0.5%20-0.7%20-0.5%20-0.7%20-0.5%20-0.6%20-0.6%20-0.1%20-0.1%20-0.5%20-0.6%20-0.6%20-0.7%20-0.5%20-0.7%20-0.5%20-0.8%20-0.4%20-0.7%20-0.4%20-0.8%20-0.3%20-0.8%20-0.2%20-0.8%20-0.2%20-0.9%20-0.2%20-0.8%20-0.1%20-0.9%200.0%20-0.8%200.0%20-0.9%200.1%20-0.8%200.1%20-0.8%200.1%20-0.8%200.3%20-0.8%200.2%20-0.8%200.3%20-0.7%200.4%20-0.8%200.3%20-0.7%200.5%20-0.6%200.4%20-0.7%200.4%20-0.5%200.6%20-0.6%200.6%20-0.7%200.4%20-0.4%200.6%20-0.6%200.5%20-0.4%200.8%20-0.9%200.5%20-0.5%200.6%20-0.6%200.4%20-0.4%200.7%20-0.7%200.5%20-0.5%200.6%20-0.4%200.7%20-0.5%200.6%20-0.4%200.7%20-0.4%200.7%20-0.3%200.8%20-0.3%200.8%20-0.3%200.8%20-0.2%200.8%20-0.1%200.8%20-0.1%200.8%20-0.1%200.9%20-0.0%200.8%200.0%200.9%200.1%200.8%200.2%200.8%200.2%200.9%200.2%200.8%200.4%200.8%200.3%200.8%200.4%200.7%200.5%200.7%200.5%200.7%200.5%200.6%200.7%200.1%20-0.0%200.5%200.6%200.6%200.7%200.5%200.7%200.5%200.8%200.4%200.7%200.3%200.8%200.4%200.8%200.2%200.8%200.2%200.9%200.2%200.8%200.1%200.9%200.0%200.8%20-0.0%200.8%20-0.1%200.9%20z;m40.0%2024.0%20-0.1%200.8%20-0.5%200.8%20-0.6%200.8%20-0.6%200.6%20-0.6%200.7%20-0.5%200.6%20-0.7%201.2%20-0.1%200.7%20-0.1%200.8%20-0.0%200.9%20-0.1%200.9%20-0.1%200.9%20-0.2%200.9%20-0.5%200.7%20-0.0%200.0%20-0.7%200.5%20-0.9%200.2%20-0.9%200.1%20-0.9%200.1%20-0.8%200.0%20-0.8%200.1%20-0.8%200.1%20-1.2%200.7%20-0.6%200.5%20-0.7%200.6%20-0.6%200.6%20-0.8%200.6%20-0.8%200.5%20-0.8%200.1%20-0.0%200.0%20-0.8%20-0.1%20-0.8%20-0.5%20-0.8%20-0.6%20-0.6%20-0.6%20-0.7%20-0.6%20-0.6%20-0.5%20-1.2%20-0.7%20-0.7%20-0.1%20-0.8%20-0.1%20-0.9%20-0.0%20-0.9%20-0.1%20-0.9%20-0.1%20-0.9%20-0.2%20-0.7%20-0.5%20-0.0%200.0%20-0.5%20-0.7%20-0.2%20-0.9%20-0.1%20-0.9%20-0.1%20-0.9%20-0.0%20-0.8%20-0.1%20-0.8%20-0.1%20-0.8%20-0.7%20-1.2%20-0.5%20-0.6%20-0.6%20-0.7%20-0.6%20-0.6%20-0.6%20-0.8%20-0.5%20-0.8%20-0.1%20-0.8%20-0.0%20-0.0%200.1%20-0.8%200.5%20-0.8%200.6%20-0.8%200.6%20-0.6%200.6%20-0.7%200.5%20-0.6%200.7%20-1.2%200.1%20-0.7%200.1%20-0.8%200.0%20-0.9%200.1%20-0.9%200.1%20-0.9%200.2%20-0.9%200.5%20-0.7%20-0.0%20-0.0%200.7%20-0.5%200.9%20-0.2%200.9%20-0.1%200.9%20-0.1%200.8%20-0.0%200.8%20-0.1%200.8%20-0.1%201.2%20-0.7%200.6%20-0.5%200.7%20-0.6%200.6%20-0.6%200.8%20-0.6%200.8%20-0.5%200.8%20-0.1%200.0%20-0.0%200.8%200.1%200.8%200.5%200.8%200.6%200.6%200.6%200.7%200.6%200.6%200.5%201.2%200.7%200.7%200.1%200.8%200.1%200.9%200.0%200.9%200.1%200.9%200.1%200.9%200.2%200.7%200.5%200.0%20-0.0%200.5%200.7%200.2%200.9%200.1%200.9%200.1%200.9%200.0%200.8%200.1%200.8%200.1%200.8%200.7%201.2%200.5%200.6%200.6%200.7%200.6%200.6%200.6%200.8%200.5%200.8%200.1%200.8%20z;m36.9%2024.6%200.1%200.7%200.2%200.8%200.2%200.7%200.4%200.9%200.4%200.9%200.2%200.9%200.1%201.0%200.1%200.9%20-0.1%200.9%20-0.3%200.9%20-0.3%200.9%20-0.4%200.8%20-0.5%200.8%20-0.6%200.6%20-0.1%200.1%20-0.6%200.6%20-0.8%200.5%20-0.8%200.4%20-0.9%200.3%20-0.9%200.3%20-0.9%200.1%20-0.9%20-0.1%20-1.0%20-0.1%20-0.9%20-0.2%20-0.9%20-0.4%20-0.9%20-0.4%20-0.7%20-0.2%20-0.8%20-0.2%20-0.7%20-0.1%20-1.2%200.0%20-0.7%200.1%20-0.8%200.2%20-0.7%200.2%20-0.9%200.4%20-0.9%200.4%20-0.9%200.2%20-1.0%200.1%20-0.9%200.1%20-0.9%20-0.1%20-0.9%20-0.3%20-0.9%20-0.3%20-0.8%20-0.4%20-0.8%20-0.5%20-0.6%20-0.6%20-0.1%20-0.1%20-0.6%20-0.6%20-0.5%20-0.8%20-0.4%20-0.8%20-0.3%20-0.9%20-0.3%20-0.9%20-0.1%20-0.9%200.1%20-0.9%200.1%20-1.0%200.2%20-0.9%200.4%20-0.9%200.4%20-0.9%200.2%20-0.7%200.2%20-0.8%200.1%20-0.7%20-0.0%20-1.2%20-0.1%20-0.7%20-0.2%20-0.8%20-0.2%20-0.7%20-0.4%20-0.9%20-0.4%20-0.9%20-0.2%20-0.9%20-0.1%20-1.0%20-0.1%20-0.9%200.1%20-0.9%200.3%20-0.9%200.3%20-0.9%200.4%20-0.8%200.5%20-0.8%200.6%20-0.6%200.1%20-0.1%200.6%20-0.6%200.8%20-0.5%200.8%20-0.4%200.9%20-0.3%200.9%20-0.3%200.9%20-0.1%200.9%200.1%201.0%200.1%200.9%200.2%200.9%200.4%200.9%200.4%200.7%200.2%200.8%200.2%200.7%200.1%201.2%20-0.0%200.7%20-0.1%200.8%20-0.2%200.7%20-0.2%200.9%20-0.4%200.9%20-0.4%200.9%20-0.2%201.0%20-0.1%200.9%20-0.1%200.9%200.1%200.9%200.3%200.9%200.3%200.8%200.4%200.8%200.5%200.6%200.6%200.1%200.1%200.6%200.6%200.5%200.8%200.4%200.8%200.3%200.9%200.3%200.9%200.1%200.9%20-0.1%200.9%20-0.1%201.0%20-0.2%200.9%20-0.4%200.9%20-0.4%200.9%20-0.2%200.7%20-0.2%200.8%20-0.1%200.7%20z;m37.7%2024.0%20-0.3%200.7%20-0.4%200.7%20-0.3%200.6%20-0.3%200.7%20-0.4%200.6%20-0.3%200.5%20-0.4%200.6%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.3%200.4%20-0.5%200.4%20-0.8%200.8%20-0.4%200.5%20-0.4%200.3%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.6%200.4%20-0.5%200.3%20-0.6%200.4%20-0.7%200.3%20-0.6%200.3%20-0.7%200.4%20-0.7%200.3%20-0.7%200.2%20-0.7%200.3%20-0.9%200.3%20-0.8%200.2%20-0.8%200.1%20-0.9%200.1%20-1.0%200.1%20-0.9%20-0.0%20-0.9%20-0.1%20-0.9%20-0.1%20-0.9%20-0.3%20-0.9%20-0.3%20-0.8%20-0.4%20-0.8%20-0.6%20-0.7%20-0.6%20-0.0%200.0%20-0.6%20-0.7%20-0.6%20-0.8%20-0.4%20-0.8%20-0.3%20-0.9%20-0.3%20-0.9%20-0.1%20-0.9%20-0.1%20-0.9%200.0%20-0.9%200.1%20-1.0%200.1%20-0.9%200.1%20-0.8%200.2%20-0.8%200.3%20-0.9%200.3%20-0.7%200.2%20-0.7%200.3%20-0.7%200.4%20-0.7%200.3%20-0.6%200.3%20-0.7%200.4%20-0.6%200.3%20-0.5%200.4%20-0.6%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.4%20-0.5%200.3%20-0.4%200.5%20-0.4%200.8%20-0.8%200.4%20-0.5%200.4%20-0.3%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.5%20-0.4%200.6%20-0.4%200.5%20-0.3%200.6%20-0.4%200.7%20-0.3%200.6%20-0.3%200.7%20-0.4%200.7%20-0.3%200.7%20-0.2%200.7%20-0.3%200.9%20-0.3%200.8%20-0.2%200.8%20-0.1%200.9%20-0.1%201.0%20-0.1%200.9%200.0%200.9%200.1%200.9%200.1%200.9%200.3%200.9%200.3%200.8%200.4%200.8%200.6%200.7%200.6%20-0.0%200.0%200.6%200.7%200.6%200.8%200.4%200.8%200.3%200.9%200.3%200.9%200.1%200.9%200.1%200.9%20-0.0%200.9%20-0.1%201.0%20-0.1%200.9%20-0.1%200.8%20-0.2%200.8%20-0.3%200.9%20-0.3%200.7%20z;m37.4%2024.7%200.5%200.7%200.8%200.9%200.8%201.0%200.6%201.0%20-0.1%200.8%20-0.0%200.1%20-0.6%200.7%20-1.1%200.5%20-1.3%200.3%20-1.0%200.2%20-0.9%200.4%20-0.7%201.1%200.1%201.0%200.1%201.1%200.0%201.2%20-0.2%201.1%20-0.4%200.5%20-0.3%200.2%20-0.8%200.2%20-1.2%20-0.4%20-1.2%20-0.4%20-1.0%20-0.5%20-0.8%20-0.1%20-1.3%200.5%20-0.5%200.8%20-0.6%200.9%20-0.6%201.0%20-0.8%200.8%20-0.8%200.2%20-0.1%20-0.0%20-0.9%20-0.3%20-0.8%20-1.0%20-0.6%20-1.0%20-0.6%20-0.9%20-0.5%20-0.7%20-1.3%20-0.3%20-0.9%200.2%20-0.9%200.4%20-1.2%200.5%20-1.2%200.3%20-0.8%20-0.3%20-0.0%20-0.1%20-0.6%20-0.6%20-0.1%20-1.2%200.1%20-1.2%200.0%20-1.1%200.0%20-0.9%20-0.7%20-1.1%20-0.9%20-0.3%20-1.1%20-0.3%20-1.2%20-0.3%20-1.1%20-0.4%20-0.5%20-0.8%20-0.0%200.0%20-0.1%20-0.9%200.6%20-1.0%200.8%20-0.9%200.8%20-0.9%200.5%20-0.7%20-0.0%20-1.4%20-0.5%20-0.7%20-0.8%20-0.9%20-0.8%20-0.9%20-0.6%20-1.0%200.1%20-0.9%200.0%20-0.0%200.5%20-0.8%201.1%20-0.4%201.2%20-0.3%201.1%20-0.3%200.9%20-0.3%200.7%20-1.1%200.0%20-0.9%20-0.0%20-1.1%20-0.1%20-1.2%200.1%20-1.2%200.6%20-0.6%200.0%20-0.1%200.8%20-0.3%201.2%200.3%201.2%200.5%200.9%200.4%200.9%200.2%201.3%20-0.3%200.5%20-0.7%200.6%20-0.9%200.6%20-1.0%200.8%20-1.0%200.9%20-0.3%200.1%200.0%200.8%200.2%200.8%200.8%200.6%201.0%200.6%200.9%200.5%200.8%201.3%200.5%200.8%20-0.1%201.0%20-0.5%201.2%20-0.4%201.2%20-0.4%200.8%200.2%200.3%200.2%200.4%200.5%200.2%201.1%20-0.0%201.2%20-0.1%201.1%20-0.1%201.0%200.7%201.1%200.9%200.4%201.0%200.2%201.3%200.3%201.1%200.5%200.6%200.7%200.0%200.1%200.1%200.8%20-0.5%201.0%20-0.9%201.0%20-0.8%200.9%20-0.5%200.7%20z'/%3e%3canimateTransform%20attributeName='transform'%20attributeType='XML'%20calcMode='spline'%20dur='5s'%20keySplines='0.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8;%200.5%200.2%200%200.8'%20keyTimes='0;%200.14;%200.29;%200.43;%200.57;%200.71;%200.86;%201'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2024;%20154%2024%2024;%20309%2024%2024;%20463%2024%2024;%20617%2024%2024;%20771%2024%2024;%20926%2024%2024;%201080%2024%2024'/%3e%3c/path%3e%3c/svg%3e\")}.shape.oval{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='300'%20height='300'%20fill='none'%20viewBox='0%200%20300%20300'%3e%3cpath%20fill='%23d0bcff'%20d='M231.309%20231.31c-69.604%2069.6-162.432%2089.63-207.338%2044.72S-.913%20138.29%2068.69%2068.69s162.432-89.63%20207.338-44.72%2024.884%20137.74-44.72%20207.34'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='300'%20height='300'%20fill='none'%20viewBox='0%200%20300%20300'%3e%3cpath%20fill='%23d0bcff'%20d='M231.309%20231.31c-69.604%2069.6-162.432%2089.63-207.338%2044.72S-.913%20138.29%2068.69%2068.69s162.432-89.63%20207.338-44.72%2024.884%20137.74-44.72%20207.34'/%3e%3c/svg%3e\")}.shape.pentagon{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M109.63%2024.37c15.61-12.08%2023.41-18.12%2031.75-21.12a55%2055%200%200%201%2037.24%200c8.34%203%2016.14%209.04%2031.75%2021.12l34.14%2026.43%2034.12%2024.76c16.19%2011.75%2024.29%2017.63%2029.7%2025.01%207.82%2010.69%2011.94%2023.82%2011.66%2037.25-.2%209.29-3.41%2019-9.85%2038.41l-13.4%2040.43-12.36%2041.42c-5.81%2019.44-8.71%2029.16-13.78%2036.72-7.34%2010.94-18.01%2018.98-30.28%2022.83-8.48%202.67-18.26%202.51-37.82%202.2l-42.5-.67-42.5.67c-19.56.31-29.34.47-37.82-2.2-12.27-3.85-22.94-11.89-30.28-22.83-5.07-7.56-7.97-17.28-13.78-36.72l-12.36-41.42-13.4-40.43C3.42%20156.82.21%20147.11.01%20137.82c-.28-13.43%203.84-26.56%2011.66-37.25%205.41-7.38%2013.51-13.26%2029.7-25.01L75.49%2050.8z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M109.63%2024.37c15.61-12.08%2023.41-18.12%2031.75-21.12a55%2055%200%200%201%2037.24%200c8.34%203%2016.14%209.04%2031.75%2021.12l34.14%2026.43%2034.12%2024.76c16.19%2011.75%2024.29%2017.63%2029.7%2025.01%207.82%2010.69%2011.94%2023.82%2011.66%2037.25-.2%209.29-3.41%2019-9.85%2038.41l-13.4%2040.43-12.36%2041.42c-5.81%2019.44-8.71%2029.16-13.78%2036.72-7.34%2010.94-18.01%2018.98-30.28%2022.83-8.48%202.67-18.26%202.51-37.82%202.2l-42.5-.67-42.5.67c-19.56.31-29.34.47-37.82-2.2-12.27-3.85-22.94-11.89-30.28-22.83-5.07-7.56-7.97-17.28-13.78-36.72l-12.36-41.42-13.4-40.43C3.42%20156.82.21%20147.11.01%20137.82c-.28-13.43%203.84-26.56%2011.66-37.25%205.41-7.38%2013.51-13.26%2029.7-25.01L75.49%2050.8z'/%3e%3c/svg%3e\")}.shape.pill{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='300'%20height='300'%20fill='none'%20viewBox='0%200%20300%20300'%3e%3cpath%20fill='%23d0bcff'%20d='M79.86%2037.77c50.36-50.36%20132.01-50.36%20182.37%200s50.36%20132.01%200%20182.37l-42.09%2042.09c-50.36%2050.36-132.01%2050.36-182.37%200s-50.36-132.01%200-182.37z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='300'%20height='300'%20fill='none'%20viewBox='0%200%20300%20300'%3e%3cpath%20fill='%23d0bcff'%20d='M79.86%2037.77c50.36-50.36%20132.01-50.36%20182.37%200s50.36%20132.01%200%20182.37l-42.09%2042.09c-50.36%2050.36-132.01%2050.36-182.37%200s-50.36-132.01%200-182.37z'/%3e%3c/svg%3e\")}.shape.pixel-circle{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M225.19%200H94.81v20.74H50.37v26.67H23.704v47.4H0v130.38h23.704v47.4H50.37v26.67h44.44V320h130.38v-20.74h44.44v-26.67h26.67v-47.4H320V94.81h-23.7v-47.4h-26.67V20.74h-44.44z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M225.19%200H94.81v20.74H50.37v26.67H23.704v47.4H0v130.38h23.704v47.4H50.37v26.67h44.44V320h130.38v-20.74h44.44v-26.67h26.67v-47.4H320V94.81h-23.7v-47.4h-26.67V20.74h-44.44z'/%3e%3c/svg%3e\")}.shape.pixel-triangle{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='248'%20height='320'%20fill='none'%20viewBox='0%200%20248%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M55.64%200H0v320h55.64v-27.826h42.92v-26.435h44.52V235.13h36.56v-25.044h36.57v-30.608H248v-38.956h-31.79v-30.61h-36.57V84.869h-36.56V54.261H98.56V27.826H55.64z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='248'%20height='320'%20fill='none'%20viewBox='0%200%20248%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M55.64%200H0v320h55.64v-27.826h42.92v-26.435h44.52V235.13h36.56v-25.044h36.57v-30.608H248v-38.956h-31.79v-30.61h-36.57V84.869h-36.56V54.261H98.56V27.826H55.64z'/%3e%3c/svg%3e\")}.shape.puffy{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='280'%20fill='none'%20viewBox='0%200%20320%20280'%3e%3cpath%20fill='%23d0bcff'%20d='M319.98%20138.106c-.26-21.532-16.25-38.773-35.74-38.485-1.07%200-2.13.09-3.18.217.82-.74%201.62-1.497%202.38-2.327%2013.96-15.022%2014.25-39.729.67-55.167-.8-.901-1.59-1.803-2.41-2.669-13.96-15.022-36.28-14.698-49.88.74-.75.847-1.43%201.731-2.1%202.633.11-1.154.18-2.327.2-3.517C230.19%2017.998%20214.61.307%20195.14%200h-2.87C177.84%200%20165.46%209.594%20160%2023.318%20154.54%209.594%20142.15%200%20127.73%200h-2.87c-19.47.289-35.05%2017.98-34.79%2039.531%200%201.19.08%202.363.19%203.517a36%2036%200%200%200-2.1-2.633c-13.58-15.438-35.92-15.762-49.88-.74-.81.884-1.63%201.768-2.41%202.669-13.58%2015.438-13.29%2040.127.67%2055.167.77.83%201.56%201.587%202.38%202.327a30%2030%200%200%200-3.18-.217C16.27%2099.333.28%20116.574%200%20138.106v3.788c.26%2021.533%2016.26%2038.773%2035.74%2038.485%201.08%200%202.14-.09%203.18-.217-.82.74-1.61%201.497-2.38%202.327-13.96%2015.022-14.25%2039.729-.67%2055.167.8.901%201.6%201.803%202.41%202.669%2013.96%2015.022%2036.28%2014.698%2049.88-.74.75-.847%201.44-1.731%202.1-2.633a41%2041%200%200%200-.19%203.517c-.26%2021.533%2015.31%2039.242%2034.79%2039.531h2.87c14.43%200%2026.81-9.594%2032.27-23.318C165.46%20270.406%20177.85%20280%20192.27%20280h2.87c19.47-.289%2035.05-17.98%2034.79-39.531%200-1.19-.08-2.363-.19-3.517.66.902%201.35%201.786%202.1%202.633%2013.58%2015.438%2035.92%2015.762%2049.88.74.81-.884%201.63-1.768%202.41-2.669%2013.58-15.438%2013.29-40.127-.67-55.167-.77-.83-1.56-1.587-2.38-2.327a30%2030%200%200%200%203.18.217c19.47.288%2035.48-16.934%2035.74-38.485v-3.788z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='280'%20fill='none'%20viewBox='0%200%20320%20280'%3e%3cpath%20fill='%23d0bcff'%20d='M319.98%20138.106c-.26-21.532-16.25-38.773-35.74-38.485-1.07%200-2.13.09-3.18.217.82-.74%201.62-1.497%202.38-2.327%2013.96-15.022%2014.25-39.729.67-55.167-.8-.901-1.59-1.803-2.41-2.669-13.96-15.022-36.28-14.698-49.88.74-.75.847-1.43%201.731-2.1%202.633.11-1.154.18-2.327.2-3.517C230.19%2017.998%20214.61.307%20195.14%200h-2.87C177.84%200%20165.46%209.594%20160%2023.318%20154.54%209.594%20142.15%200%20127.73%200h-2.87c-19.47.289-35.05%2017.98-34.79%2039.531%200%201.19.08%202.363.19%203.517a36%2036%200%200%200-2.1-2.633c-13.58-15.438-35.92-15.762-49.88-.74-.81.884-1.63%201.768-2.41%202.669-13.58%2015.438-13.29%2040.127.67%2055.167.77.83%201.56%201.587%202.38%202.327a30%2030%200%200%200-3.18-.217C16.27%2099.333.28%20116.574%200%20138.106v3.788c.26%2021.533%2016.26%2038.773%2035.74%2038.485%201.08%200%202.14-.09%203.18-.217-.82.74-1.61%201.497-2.38%202.327-13.96%2015.022-14.25%2039.729-.67%2055.167.8.901%201.6%201.803%202.41%202.669%2013.96%2015.022%2036.28%2014.698%2049.88-.74.75-.847%201.44-1.731%202.1-2.633a41%2041%200%200%200-.19%203.517c-.26%2021.533%2015.31%2039.242%2034.79%2039.531h2.87c14.43%200%2026.81-9.594%2032.27-23.318C165.46%20270.406%20177.85%20280%20192.27%20280h2.87c19.47-.289%2035.05-17.98%2034.79-39.531%200-1.19-.08-2.363-.19-3.517.66.902%201.35%201.786%202.1%202.633%2013.58%2015.438%2035.92%2015.762%2049.88.74.81-.884%201.63-1.768%202.41-2.669%2013.58-15.438%2013.29-40.127-.67-55.167-.77-.83-1.56-1.587-2.38-2.327a30%2030%200%200%200%203.18.217c19.47.288%2035.48-16.934%2035.74-38.485v-3.788z'/%3e%3c/svg%3e\")}.shape.puffy-diamond{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M249.4%20249.754c12.08-12.088%2016.17-29.146%2012.26-44.597%2015.46%203.929%2032.54-.156%2044.64-12.255%2018.27-18.266%2018.27-47.882%200-66.148-12.03-12.027-28.98-16.135-44.36-12.324%203.43-15.144-.75-31.664-12.54-43.455-12.12-12.115-29.23-16.195-44.7-12.239%204.1-15.565.05-32.833-12.16-45.036-18.26-18.267-47.88-18.267-66.14%200-12.13%2012.13-16.21%2029.265-12.23%2044.758-15.17-3.472-31.74.7-43.55%2012.517-11.79%2011.792-15.97%2028.314-12.54%2043.459-15.39-3.818-32.35.289-44.38%2012.32-18.27%2018.266-18.27%2047.882%200%2066.148%2012.1%2012.103%2029.19%2016.187%2044.65%2012.251-3.91%2015.452.18%2032.512%2012.27%2044.601%2011.76%2011.767%2028.24%2015.954%2043.36%2012.56-3.65%2015.288.49%2032.057%2012.42%2043.986%2018.26%2018.267%2047.88%2018.267%2066.14%200%2012-11.999%2016.12-28.897%2012.35-44.257%2015.43%203.871%2032.44-.226%2044.51-12.289'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M249.4%20249.754c12.08-12.088%2016.17-29.146%2012.26-44.597%2015.46%203.929%2032.54-.156%2044.64-12.255%2018.27-18.266%2018.27-47.882%200-66.148-12.03-12.027-28.98-16.135-44.36-12.324%203.43-15.144-.75-31.664-12.54-43.455-12.12-12.115-29.23-16.195-44.7-12.239%204.1-15.565.05-32.833-12.16-45.036-18.26-18.267-47.88-18.267-66.14%200-12.13%2012.13-16.21%2029.265-12.23%2044.758-15.17-3.472-31.74.7-43.55%2012.517-11.79%2011.792-15.97%2028.314-12.54%2043.459-15.39-3.818-32.35.289-44.38%2012.32-18.27%2018.266-18.27%2047.882%200%2066.148%2012.1%2012.103%2029.19%2016.187%2044.65%2012.251-3.91%2015.452.18%2032.512%2012.27%2044.601%2011.76%2011.767%2028.24%2015.954%2043.36%2012.56-3.65%2015.288.49%2032.057%2012.42%2043.986%2018.26%2018.267%2047.88%2018.267%2066.14%200%2012-11.999%2016.12-28.897%2012.35-44.257%2015.43%203.871%2032.44-.226%2044.51-12.289'/%3e%3c/svg%3e\")}.shape.semicircle{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='200'%20fill='none'%20viewBox='0%200%20320%20200'%3e%3cpath%20fill='%23d0bcff'%20d='M320%20166.92c0%2018.27-14.81%2033.08-33.079%2033.08H33.079C14.81%20200%200%20185.19%200%20166.92V160C0%2071.63%2071.634%200%20160%200s160%2071.63%20160%20160z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='200'%20fill='none'%20viewBox='0%200%20320%20200'%3e%3cpath%20fill='%23d0bcff'%20d='M320%20166.92c0%2018.27-14.81%2033.08-33.079%2033.08H33.079C14.81%20200%200%20185.19%200%20166.92V160C0%2071.63%2071.634%200%20160%200s160%2071.63%20160%20160z'/%3e%3c/svg%3e\")}.shape.sided-cookie4{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='280'%20height='280'%20fill='none'%20viewBox='0%200%20280%20280'%3e%3cpath%20fill='%23d0bcff'%20d='M178.73%206.21c60.14-26.12%20121.18%2034.92%2095.06%2095.06l-4.32%209.94a72.32%2072.32%200%200%200%200%2057.58l4.32%209.94c26.12%2060.14-34.92%20121.18-95.06%2095.06l-9.94-4.32a72.32%2072.32%200%200%200-57.58%200l-9.94%204.32c-60.142%2026.12-121.184-34.92-95.063-95.06l4.319-9.94a72.28%2072.28%200%200%200%200-57.58l-4.32-9.94C-19.913%2041.13%2041.129-19.91%20101.27%206.21l9.94%204.32a72.32%2072.32%200%200%200%2057.58%200z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='280'%20height='280'%20fill='none'%20viewBox='0%200%20280%20280'%3e%3cpath%20fill='%23d0bcff'%20d='M178.73%206.21c60.14-26.12%20121.18%2034.92%2095.06%2095.06l-4.32%209.94a72.32%2072.32%200%200%200%200%2057.58l4.32%209.94c26.12%2060.14-34.92%20121.18-95.06%2095.06l-9.94-4.32a72.32%2072.32%200%200%200-57.58%200l-9.94%204.32c-60.142%2026.12-121.184-34.92-95.063-95.06l4.319-9.94a72.28%2072.28%200%200%200%200-57.58l-4.32-9.94C-19.913%2041.13%2041.129-19.91%20101.27%206.21l9.94%204.32a72.32%2072.32%200%200%200%2057.58%200z'/%3e%3c/svg%3e\")}.shape.sided-cookie6{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='296'%20height='316'%20fill='none'%20viewBox='0%200%20296%20316'%3e%3cpath%20fill='%23d0bcff'%20d='M92.186%2022.57c31.09-30.09%2080.538-30.09%20111.628%200a80.24%2080.24%200%200%200%2033.924%2019.52c41.681%2011.8%2066.404%2054.5%2055.814%2096.38a79.7%2079.7%200%200%200%200%2039.06c10.59%2041.88-14.133%2084.58-55.814%2096.38a80.24%2080.24%200%200%200-33.924%2019.52c-31.09%2030.09-80.538%2030.09-111.628%200a80.24%2080.24%200%200%200-33.924-19.52c-41.681-11.8-66.404-54.5-55.814-96.38a79.7%2079.7%200%200%200%200-39.06C-8.142%2096.59%2016.58%2053.89%2058.262%2042.09a80.24%2080.24%200%200%200%2033.924-19.52'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='296'%20height='316'%20fill='none'%20viewBox='0%200%20296%20316'%3e%3cpath%20fill='%23d0bcff'%20d='M92.186%2022.57c31.09-30.09%2080.538-30.09%20111.628%200a80.24%2080.24%200%200%200%2033.924%2019.52c41.681%2011.8%2066.404%2054.5%2055.814%2096.38a79.7%2079.7%200%200%200%200%2039.06c10.59%2041.88-14.133%2084.58-55.814%2096.38a80.24%2080.24%200%200%200-33.924%2019.52c-31.09%2030.09-80.538%2030.09-111.628%200a80.24%2080.24%200%200%200-33.924-19.52c-41.681-11.8-66.404-54.5-55.814-96.38a79.7%2079.7%200%200%200%200-39.06C-8.142%2096.59%2016.58%2053.89%2058.262%2042.09a80.24%2080.24%200%200%200%2033.924-19.52'/%3e%3c/svg%3e\")}.shape.sided-cookie7{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='316'%20fill='none'%20viewBox='0%200%20320%20316'%3e%3cpath%20fill='%23d0bcff'%20d='M112.67%2019.78c3.573-3.14%205.359-4.71%207.001-5.98%2023.754-18.4%2056.904-18.4%2080.658%200%201.642%201.27%203.428%202.84%207.001%205.98%201.196%201.06%201.794%201.58%202.394%202.09a66%2066%200%200%200%2029.196%2014.09c.768.16%201.551.3%203.118.58%204.681.84%207.021%201.25%209.037%201.75%2029.159%207.14%2049.827%2033.12%2050.289%2063.2.032%202.08-.081%204.46-.307%209.22-.075%201.6-.113%202.39-.132%203.18a66.24%2066.24%200%200%200%207.211%2031.66c.357.7.736%201.4%201.494%202.81%202.264%204.19%203.396%206.28%204.267%208.17%2012.606%2027.3%205.23%2059.7-17.948%2078.81-1.602%201.33-3.529%202.72-7.383%205.51-1.29.94-1.936%201.4-2.559%201.88a66.1%2066.1%200%200%200-20.204%2025.39c-.323.72-.634%201.45-1.256%202.92-1.857%204.39-2.786%206.58-3.715%208.44-13.439%2026.9-43.306%2041.32-72.67%2035.08-2.03-.44-4.32-1.08-8.9-2.36-1.534-.42-2.3-.64-3.059-.83a65.84%2065.84%200%200%200-32.406%200c-.759.19-1.525.41-3.059.83-4.58%201.28-6.87%201.92-8.9%202.36-29.364%206.24-59.23-8.18-72.67-35.08-.93-1.86-1.858-4.05-3.715-8.44-.622-1.47-.933-2.2-1.256-2.92a66.14%2066.14%200%200%200-20.204-25.39c-.623-.48-1.269-.94-2.559-1.88-3.854-2.79-5.78-4.18-7.383-5.51C.873%20216.23-6.503%20183.83%206.103%20156.53c.871-1.89%202.003-3.98%204.267-8.17.758-1.41%201.137-2.11%201.494-2.81a66.2%2066.2%200%200%200%207.21-31.66c-.018-.79-.056-1.58-.131-3.18-.226-4.76-.34-7.14-.307-9.22.462-30.08%2021.13-56.06%2050.29-63.2%202.015-.5%204.355-.91%209.036-1.75%201.567-.28%202.35-.42%203.117-.58a66%2066%200%200%200%2029.197-14.09c.6-.51%201.198-1.03%202.394-2.09'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='316'%20fill='none'%20viewBox='0%200%20320%20316'%3e%3cpath%20fill='%23d0bcff'%20d='M112.67%2019.78c3.573-3.14%205.359-4.71%207.001-5.98%2023.754-18.4%2056.904-18.4%2080.658%200%201.642%201.27%203.428%202.84%207.001%205.98%201.196%201.06%201.794%201.58%202.394%202.09a66%2066%200%200%200%2029.196%2014.09c.768.16%201.551.3%203.118.58%204.681.84%207.021%201.25%209.037%201.75%2029.159%207.14%2049.827%2033.12%2050.289%2063.2.032%202.08-.081%204.46-.307%209.22-.075%201.6-.113%202.39-.132%203.18a66.24%2066.24%200%200%200%207.211%2031.66c.357.7.736%201.4%201.494%202.81%202.264%204.19%203.396%206.28%204.267%208.17%2012.606%2027.3%205.23%2059.7-17.948%2078.81-1.602%201.33-3.529%202.72-7.383%205.51-1.29.94-1.936%201.4-2.559%201.88a66.1%2066.1%200%200%200-20.204%2025.39c-.323.72-.634%201.45-1.256%202.92-1.857%204.39-2.786%206.58-3.715%208.44-13.439%2026.9-43.306%2041.32-72.67%2035.08-2.03-.44-4.32-1.08-8.9-2.36-1.534-.42-2.3-.64-3.059-.83a65.84%2065.84%200%200%200-32.406%200c-.759.19-1.525.41-3.059.83-4.58%201.28-6.87%201.92-8.9%202.36-29.364%206.24-59.23-8.18-72.67-35.08-.93-1.86-1.858-4.05-3.715-8.44-.622-1.47-.933-2.2-1.256-2.92a66.14%2066.14%200%200%200-20.204-25.39c-.623-.48-1.269-.94-2.559-1.88-3.854-2.79-5.78-4.18-7.383-5.51C.873%20216.23-6.503%20183.83%206.103%20156.53c.871-1.89%202.003-3.98%204.267-8.17.758-1.41%201.137-2.11%201.494-2.81a66.2%2066.2%200%200%200%207.21-31.66c-.018-.79-.056-1.58-.131-3.18-.226-4.76-.34-7.14-.307-9.22.462-30.08%2021.13-56.06%2050.29-63.2%202.015-.5%204.355-.91%209.036-1.75%201.567-.28%202.35-.42%203.117-.58a66%2066%200%200%200%2029.197-14.09c.6-.51%201.198-1.03%202.394-2.09'/%3e%3c/svg%3e\")}.shape.sided-cookie9{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M125.26%2013.38c1.73-1.43%202.59-2.14%203.38-2.74a51.525%2051.525%200%200%201%2062.72%200c.79.6%201.65%201.31%203.38%202.74.77.63%201.15.95%201.53%201.26a51.7%2051.7%200%200%200%2030.55%2011.23c.48.01.98.02%201.97.03%202.23.03%203.35.04%204.33.09%2023.24%201.19%2042.86%2017.83%2048.05%2040.74.22.97.43%202.08.85%204.29.18.99.27%201.48.37%201.96%202.27%2011%207.97%2020.96%2016.25%2028.44.37.33.74.66%201.5%201.31%201.69%201.47%202.53%202.21%203.25%202.89%2017.05%2015.99%2021.5%2041.49%2010.9%2062.41-.45.89-1%201.87-2.09%203.83-.49.88-.73%201.32-.96%201.75a53%2053%200%200%200-5.64%2032.34c.07.49.15.98.31%201.97.36%202.23.54%203.34.66%204.33%202.88%2023.32-9.93%2045.74-31.36%2054.88-.91.39-1.96.79-4.04%201.59-.93.35-1.4.53-1.85.71-10.32%204.17-19.04%2011.57-24.9%2021.11-.25.42-.5.85-1.01%201.71-1.14%201.94-1.71%202.91-2.25%203.75-12.63%2019.73-36.7%2028.59-58.94%2021.67-.94-.29-2-.66-4.1-1.41-.94-.33-1.41-.5-1.87-.65a51.47%2051.47%200%200%200-32.5%200c-.46.15-.93.32-1.87.65-2.1.75-3.16%201.12-4.1%201.41-22.24%206.92-46.31-1.94-58.94-21.67-.54-.84-1.11-1.81-2.25-3.75-.51-.86-.76-1.29-1.01-1.71C69.72%20281%2061%20273.6%2050.68%20269.43c-.45-.18-.92-.36-1.85-.71-2.08-.8-3.13-1.2-4.04-1.59-21.43-9.14-34.24-31.56-31.36-54.88.12-.99.3-2.1.66-4.33.16-.99.24-1.48.31-1.97a53%2053%200%200%200-5.64-32.34c-.23-.43-.47-.87-.96-1.75-1.09-1.96-1.64-2.94-2.09-3.83-10.6-20.92-6.15-46.42%2010.9-62.41.72-.68%201.56-1.42%203.25-2.89.76-.65%201.13-.98%201.5-1.31a52.66%2052.66%200%200%200%2016.25-28.44c.1-.48.19-.97.37-1.96.42-2.21.63-3.32.85-4.29%205.19-22.91%2024.81-39.55%2048.05-40.74.98-.05%202.1-.06%204.33-.09.99-.01%201.49-.02%201.97-.03a51.7%2051.7%200%200%200%2030.55-11.23c.38-.31.76-.63%201.53-1.26'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M125.26%2013.38c1.73-1.43%202.59-2.14%203.38-2.74a51.525%2051.525%200%200%201%2062.72%200c.79.6%201.65%201.31%203.38%202.74.77.63%201.15.95%201.53%201.26a51.7%2051.7%200%200%200%2030.55%2011.23c.48.01.98.02%201.97.03%202.23.03%203.35.04%204.33.09%2023.24%201.19%2042.86%2017.83%2048.05%2040.74.22.97.43%202.08.85%204.29.18.99.27%201.48.37%201.96%202.27%2011%207.97%2020.96%2016.25%2028.44.37.33.74.66%201.5%201.31%201.69%201.47%202.53%202.21%203.25%202.89%2017.05%2015.99%2021.5%2041.49%2010.9%2062.41-.45.89-1%201.87-2.09%203.83-.49.88-.73%201.32-.96%201.75a53%2053%200%200%200-5.64%2032.34c.07.49.15.98.31%201.97.36%202.23.54%203.34.66%204.33%202.88%2023.32-9.93%2045.74-31.36%2054.88-.91.39-1.96.79-4.04%201.59-.93.35-1.4.53-1.85.71-10.32%204.17-19.04%2011.57-24.9%2021.11-.25.42-.5.85-1.01%201.71-1.14%201.94-1.71%202.91-2.25%203.75-12.63%2019.73-36.7%2028.59-58.94%2021.67-.94-.29-2-.66-4.1-1.41-.94-.33-1.41-.5-1.87-.65a51.47%2051.47%200%200%200-32.5%200c-.46.15-.93.32-1.87.65-2.1.75-3.16%201.12-4.1%201.41-22.24%206.92-46.31-1.94-58.94-21.67-.54-.84-1.11-1.81-2.25-3.75-.51-.86-.76-1.29-1.01-1.71C69.72%20281%2061%20273.6%2050.68%20269.43c-.45-.18-.92-.36-1.85-.71-2.08-.8-3.13-1.2-4.04-1.59-21.43-9.14-34.24-31.56-31.36-54.88.12-.99.3-2.1.66-4.33.16-.99.24-1.48.31-1.97a53%2053%200%200%200-5.64-32.34c-.23-.43-.47-.87-.96-1.75-1.09-1.96-1.64-2.94-2.09-3.83-10.6-20.92-6.15-46.42%2010.9-62.41.72-.68%201.56-1.42%203.25-2.89.76-.65%201.13-.98%201.5-1.31a52.66%2052.66%200%200%200%2016.25-28.44c.1-.48.19-.97.37-1.96.42-2.21.63-3.32.85-4.29%205.19-22.91%2024.81-39.55%2048.05-40.74.98-.05%202.1-.06%204.33-.09.99-.01%201.49-.02%201.97-.03a51.7%2051.7%200%200%200%2030.55-11.23c.38-.31.76-.63%201.53-1.26'/%3e%3c/svg%3e\")}.shape.sided-cookie12{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M136.7%209.85c.54-.53.81-.8%201.04-1.02%2012.51-11.77%2032.01-11.77%2044.52%200%20.23.22.5.49%201.04%201.02.33.31.49.47.64.62a32.48%2032.48%200%200%200%2030.09%208.06c.21-.05.43-.11.87-.22.73-.19%201.1-.28%201.41-.36%2016.71-3.94%2033.61%205.81%2038.55%2022.26.09.31.19.67.4%201.4.12.44.18.66.24.87a32.47%2032.47%200%200%200%2022.02%2022.02c.21.06.43.12.87.24.73.21%201.09.31%201.4.4%2016.45%204.94%2026.2%2021.84%2022.26%2038.55-.08.31-.17.68-.36%201.41-.11.44-.17.66-.22.87a32.48%2032.48%200%200%200%208.06%2030.09c.15.15.31.31.62.64.53.54.8.81%201.02%201.04%2011.77%2012.51%2011.77%2032.01%200%2044.52-.22.23-.49.5-1.02%201.04-.31.33-.47.49-.62.64a32.48%2032.48%200%200%200-8.06%2030.09c.05.21.11.43.22.87.19.73.28%201.1.36%201.41%203.94%2016.71-5.81%2033.61-22.26%2038.55-.31.09-.67.19-1.4.4-.44.12-.66.18-.87.24a32.47%2032.47%200%200%200-22.02%2022.02c-.06.21-.12.43-.24.87-.21.73-.31%201.09-.4%201.4-4.94%2016.45-21.84%2026.2-38.55%2022.26-.31-.08-.68-.17-1.41-.36-.44-.11-.66-.17-.87-.22a32.48%2032.48%200%200%200-30.09%208.06c-.15.15-.31.31-.64.62-.54.53-.81.8-1.04%201.02-12.51%2011.77-32.01%2011.77-44.52%200-.23-.22-.5-.49-1.04-1.02-.33-.31-.49-.47-.64-.62a32.48%2032.48%200%200%200-30.09-8.06c-.21.05-.43.11-.87.22-.73.19-1.1.28-1.41.36-16.71%203.94-33.61-5.81-38.55-22.26-.09-.31-.19-.67-.4-1.4-.12-.44-.18-.66-.24-.87a32.47%2032.47%200%200%200-22.02-22.02c-.21-.06-.43-.12-.87-.24-.73-.21-1.09-.31-1.4-.4-16.45-4.94-26.2-21.84-22.26-38.55.08-.31.17-.68.36-1.41.11-.44.17-.66.22-.87a32.48%2032.48%200%200%200-8.06-30.09c-.15-.15-.31-.31-.62-.64-.53-.54-.8-.81-1.02-1.04-11.77-12.51-11.77-32.01%200-44.52.22-.23.49-.5%201.02-1.04.31-.33.47-.49.62-.64a32.48%2032.48%200%200%200%208.06-30.09c-.05-.21-.11-.43-.22-.87-.19-.73-.28-1.1-.36-1.41-3.94-16.71%205.81-33.61%2022.26-38.55.31-.09.67-.19%201.4-.4.44-.12.66-.18.87-.24A32.47%2032.47%200%200%200%2064.5%2042.48c.06-.21.12-.43.24-.87.21-.73.31-1.09.4-1.4%204.94-16.45%2021.84-26.2%2038.55-22.26.31.08.68.17%201.41.36.44.11.66.17.87.22a32.48%2032.48%200%200%200%2030.09-8.06c.15-.15.31-.31.64-.62'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M136.7%209.85c.54-.53.81-.8%201.04-1.02%2012.51-11.77%2032.01-11.77%2044.52%200%20.23.22.5.49%201.04%201.02.33.31.49.47.64.62a32.48%2032.48%200%200%200%2030.09%208.06c.21-.05.43-.11.87-.22.73-.19%201.1-.28%201.41-.36%2016.71-3.94%2033.61%205.81%2038.55%2022.26.09.31.19.67.4%201.4.12.44.18.66.24.87a32.47%2032.47%200%200%200%2022.02%2022.02c.21.06.43.12.87.24.73.21%201.09.31%201.4.4%2016.45%204.94%2026.2%2021.84%2022.26%2038.55-.08.31-.17.68-.36%201.41-.11.44-.17.66-.22.87a32.48%2032.48%200%200%200%208.06%2030.09c.15.15.31.31.62.64.53.54.8.81%201.02%201.04%2011.77%2012.51%2011.77%2032.01%200%2044.52-.22.23-.49.5-1.02%201.04-.31.33-.47.49-.62.64a32.48%2032.48%200%200%200-8.06%2030.09c.05.21.11.43.22.87.19.73.28%201.1.36%201.41%203.94%2016.71-5.81%2033.61-22.26%2038.55-.31.09-.67.19-1.4.4-.44.12-.66.18-.87.24a32.47%2032.47%200%200%200-22.02%2022.02c-.06.21-.12.43-.24.87-.21.73-.31%201.09-.4%201.4-4.94%2016.45-21.84%2026.2-38.55%2022.26-.31-.08-.68-.17-1.41-.36-.44-.11-.66-.17-.87-.22a32.48%2032.48%200%200%200-30.09%208.06c-.15.15-.31.31-.64.62-.54.53-.81.8-1.04%201.02-12.51%2011.77-32.01%2011.77-44.52%200-.23-.22-.5-.49-1.04-1.02-.33-.31-.49-.47-.64-.62a32.48%2032.48%200%200%200-30.09-8.06c-.21.05-.43.11-.87.22-.73.19-1.1.28-1.41.36-16.71%203.94-33.61-5.81-38.55-22.26-.09-.31-.19-.67-.4-1.4-.12-.44-.18-.66-.24-.87a32.47%2032.47%200%200%200-22.02-22.02c-.21-.06-.43-.12-.87-.24-.73-.21-1.09-.31-1.4-.4-16.45-4.94-26.2-21.84-22.26-38.55.08-.31.17-.68.36-1.41.11-.44.17-.66.22-.87a32.48%2032.48%200%200%200-8.06-30.09c-.15-.15-.31-.31-.62-.64-.53-.54-.8-.81-1.02-1.04-11.77-12.51-11.77-32.01%200-44.52.22-.23.49-.5%201.02-1.04.31-.33.47-.49.62-.64a32.48%2032.48%200%200%200%208.06-30.09c-.05-.21-.11-.43-.22-.87-.19-.73-.28-1.1-.36-1.41-3.94-16.71%205.81-33.61%2022.26-38.55.31-.09.67-.19%201.4-.4.44-.12.66-.18.87-.24A32.47%2032.47%200%200%200%2064.5%2042.48c.06-.21.12-.43.24-.87.21-.73.31-1.09.4-1.4%204.94-16.45%2021.84-26.2%2038.55-22.26.31.08.68.17%201.41.36.44.11.66.17.87.22a32.48%2032.48%200%200%200%2030.09-8.06c.15-.15.31-.31.64-.62'/%3e%3c/svg%3e\")}.shape.slanted{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='300'%20fill='none'%20viewBox='0%200%20320%20300'%3e%3cpath%20fill='%23d0bcff'%20d='M15.715%2080.54c2.574-24.58%203.861-36.87%208.588-46.562C31.142%2019.945%2043.077%209.11%2057.628%203.723%2067.683%200%2079.933%200%20104.432%200h123.705c29.627%200%2044.441%200%2055.75%204.854%2016.374%207.028%2028.833%2020.995%2034.04%2038.166%203.596%2011.85%202.04%2026.71-1.073%2056.44l-12.569%20120c-2.574%2024.58-3.861%2036.87-8.588%2046.56-6.839%2014.03-18.774%2024.87-33.325%2030.26-10.055%203.72-22.305%203.72-46.804%203.72H91.863c-29.627%200-44.441%200-55.75-4.85-16.374-7.03-28.833-21-34.04-38.17-3.597-11.85-2.04-26.71%201.073-56.44z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='300'%20fill='none'%20viewBox='0%200%20320%20300'%3e%3cpath%20fill='%23d0bcff'%20d='M15.715%2080.54c2.574-24.58%203.861-36.87%208.588-46.562C31.142%2019.945%2043.077%209.11%2057.628%203.723%2067.683%200%2079.933%200%20104.432%200h123.705c29.627%200%2044.441%200%2055.75%204.854%2016.374%207.028%2028.833%2020.995%2034.04%2038.166%203.596%2011.85%202.04%2026.71-1.073%2056.44l-12.569%20120c-2.574%2024.58-3.861%2036.87-8.588%2046.56-6.839%2014.03-18.774%2024.87-33.325%2030.26-10.055%203.72-22.305%203.72-46.804%203.72H91.863c-29.627%200-44.441%200-55.75-4.85-16.374-7.03-28.833-21-34.04-38.17-3.597-11.85-2.04-26.71%201.073-56.44z'/%3e%3c/svg%3e\")}.shape.soft-boom{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M174.94%2084.95c22.54-113.265-52.39-113.265-29.86%200C122.55-28.315%2053.327.352%20117.49%2096.38%2053.327.352.352%2053.33%2096.38%20117.49.352%2053.33-28.315%20122.55%2084.95%20145.07c-113.265-22.53-113.265%2052.39%200%2029.86-113.265%2022.53-84.584%2091.74%2011.43%2027.58-96.014%2064.16-43.04%20117.14%2021.11%2021.11-64.163%2096.01%205.06%20124.68%2027.58%2011.43-22.53%20113.27%2052.39%20113.27%2029.86%200%2022.53%20113.27%2091.74%2084.58%2027.58-11.43%2064.16%2096.01%20117.14%2043.04%2021.11-21.11%2096.01%2064.16%20124.68-5.06%2011.43-27.58%20113.27%2022.53%20113.27-52.39%200-29.86%20113.27-22.53%2084.58-91.74-11.43-27.58C319.63%2053.33%20266.66.352%20202.51%2096.38c64.16-96.014-5.06-124.682-27.58-11.43z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M174.94%2084.95c22.54-113.265-52.39-113.265-29.86%200C122.55-28.315%2053.327.352%20117.49%2096.38%2053.327.352.352%2053.33%2096.38%20117.49.352%2053.33-28.315%20122.55%2084.95%20145.07c-113.265-22.53-113.265%2052.39%200%2029.86-113.265%2022.53-84.584%2091.74%2011.43%2027.58-96.014%2064.16-43.04%20117.14%2021.11%2021.11-64.163%2096.01%205.06%20124.68%2027.58%2011.43-22.53%20113.27%2052.39%20113.27%2029.86%200%2022.53%20113.27%2091.74%2084.58%2027.58-11.43%2064.16%2096.01%20117.14%2043.04%2021.11-21.11%2096.01%2064.16%20124.68-5.06%2011.43-27.58%20113.27%2022.53%20113.27-52.39%200-29.86%20113.27-22.53%2084.58-91.74-11.43-27.58C319.63%2053.33%20266.66.352%20202.51%2096.38c64.16-96.014-5.06-124.682-27.58-11.43z'/%3e%3c/svg%3e\")}.shape.soft-burst{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M145.15%207.904c6.83-10.539%2022.87-10.539%2029.7%200l16.39%2025.261c4.49%206.928%2013.56%209.745%2021.45%206.665l28.78-11.227c12.01-4.683%2024.98%204.329%2024.04%2016.697l-2.27%2029.65c-.63%208.13%204.97%2015.5%2013.25%2017.45l30.19%207.09c12.59%202.96%2017.55%2017.54%209.18%2027.02l-20.06%2022.7c-5.5%206.23-5.5%2015.35%200%2021.58l20.06%2022.7c8.37%209.48%203.41%2024.06-9.18%2027.02l-30.19%207.09c-8.28%201.95-13.88%209.32-13.25%2017.45l2.27%2029.65c.94%2012.37-12.03%2021.38-24.04%2016.7l-28.78-11.23c-7.89-3.08-16.96-.26-21.45%206.67l-16.39%2025.26c-6.83%2010.53-22.87%2010.53-29.7%200l-16.39-25.26c-4.49-6.93-13.56-9.75-21.45-6.67L78.53%20291.4c-12.01%204.68-24.98-4.33-24.04-16.7l2.27-29.65c.63-8.13-4.97-15.5-13.25-17.45l-30.19-7.09c-12.59-2.96-17.55-17.54-9.18-27.02l20.06-22.7c5.5-6.23%205.5-15.35%200-21.58l-20.06-22.7c-8.37-9.48-3.41-24.06%209.18-27.02l30.19-7.09c8.28-1.95%2013.88-9.32%2013.25-17.45L54.49%2045.3c-.94-12.368%2012.03-21.38%2024.04-16.697l28.78%2011.227c7.89%203.08%2016.96.263%2021.45-6.665z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M145.15%207.904c6.83-10.539%2022.87-10.539%2029.7%200l16.39%2025.261c4.49%206.928%2013.56%209.745%2021.45%206.665l28.78-11.227c12.01-4.683%2024.98%204.329%2024.04%2016.697l-2.27%2029.65c-.63%208.13%204.97%2015.5%2013.25%2017.45l30.19%207.09c12.59%202.96%2017.55%2017.54%209.18%2027.02l-20.06%2022.7c-5.5%206.23-5.5%2015.35%200%2021.58l20.06%2022.7c8.37%209.48%203.41%2024.06-9.18%2027.02l-30.19%207.09c-8.28%201.95-13.88%209.32-13.25%2017.45l2.27%2029.65c.94%2012.37-12.03%2021.38-24.04%2016.7l-28.78-11.23c-7.89-3.08-16.96-.26-21.45%206.67l-16.39%2025.26c-6.83%2010.53-22.87%2010.53-29.7%200l-16.39-25.26c-4.49-6.93-13.56-9.75-21.45-6.67L78.53%20291.4c-12.01%204.68-24.98-4.33-24.04-16.7l2.27-29.65c.63-8.13-4.97-15.5-13.25-17.45l-30.19-7.09c-12.59-2.96-17.55-17.54-9.18-27.02l20.06-22.7c5.5-6.23%205.5-15.35%200-21.58l-20.06-22.7c-8.37-9.48-3.41-24.06%209.18-27.02l30.19-7.09c8.28-1.95%2013.88-9.32%2013.25-17.45L54.49%2045.3c-.94-12.368%2012.03-21.38%2024.04-16.697l28.78%2011.227c7.89%203.08%2016.96.263%2021.45-6.665z'/%3e%3c/svg%3e\")}.shape.square{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M320%20172c0%2044.72%200%2067.08-7.02%2084.81-10.17%2025.68-30.49%2046-56.17%2056.17C239.08%20320%20216.72%20320%20172%20320h-24c-44.72%200-67.08%200-84.81-7.02-25.68-10.17-46-30.49-56.17-56.17C0%20239.08%200%20216.72%200%20172v-24c0-44.72%200-67.08%207.02-84.81A100%20100%200%200%201%2063.19%207.022C80.92%200%20103.28%200%20148%200h24c44.72%200%2067.08%200%2084.81%207.022a100%20100%200%200%201%2056.17%2056.168C320%2080.92%20320%20103.28%20320%20148z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M320%20172c0%2044.72%200%2067.08-7.02%2084.81-10.17%2025.68-30.49%2046-56.17%2056.17C239.08%20320%20216.72%20320%20172%20320h-24c-44.72%200-67.08%200-84.81-7.02-25.68-10.17-46-30.49-56.17-56.17C0%20239.08%200%20216.72%200%20172v-24c0-44.72%200-67.08%207.02-84.81A100%20100%200%200%201%2063.19%207.022C80.92%200%20103.28%200%20148%200h24c44.72%200%2067.08%200%2084.81%207.022a100%20100%200%200%201%2056.17%2056.168C320%2080.92%20320%20103.28%20320%20148z'/%3e%3c/svg%3e\")}.shape.sunny{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='340'%20height='340'%20fill='none'%20viewBox='0%200%20340%20340'%3e%3cpath%20fill='%23d0bcff'%20d='M261.856%2041.24c10.575.72%2015.862%201.08%2020.135%202.94a26.86%2026.86%200%200%201%2013.825%2013.83c1.869%204.27%202.228%209.56%202.946%2020.13l1.64%2024.13c.291%204.28.436%206.42.901%208.46a26.8%2026.8%200%200%200%203.451%208.33c1.115%201.78%202.525%203.39%205.343%206.62l15.904%2018.22c6.969%207.99%2010.454%2011.98%2012.154%2016.32a26.84%2026.84%200%200%201%200%2019.56c-1.7%204.34-5.185%208.33-12.154%2016.32l-15.904%2018.22c-2.818%203.23-4.228%204.84-5.343%206.62a26.8%2026.8%200%200%200-3.451%208.33c-.465%202.04-.61%204.18-.901%208.46l-1.64%2024.13c-.718%2010.57-1.077%2015.86-2.946%2020.13a26.86%2026.86%200%200%201-13.825%2013.83c-4.273%201.86-9.56%202.22-20.135%202.94l-24.131%201.64c-4.277.29-6.415.44-8.458.9a26.8%2026.8%200%200%200-8.33%203.45c-1.773%201.12-3.388%202.53-6.618%205.35L196.097%20326c-7.986%206.97-11.978%2010.45-16.322%2012.15a26.72%2026.72%200%200%201-19.55%200c-4.344-1.7-8.336-5.18-16.322-12.15l-18.222-15.9c-3.23-2.82-4.845-4.23-6.618-5.35a26.8%2026.8%200%200%200-8.33-3.45c-2.043-.46-4.181-.61-8.458-.9l-24.131-1.64c-10.575-.72-15.862-1.08-20.135-2.94a26.86%2026.86%200%200%201-13.825-13.83c-1.869-4.27-2.228-9.56-2.947-20.13l-1.64-24.13c-.29-4.28-.435-6.42-.9-8.46a26.8%2026.8%200%200%200-3.45-8.33c-1.116-1.78-2.526-3.39-5.344-6.62L13.999%20196.1c-6.969-7.99-10.454-11.98-12.154-16.32a26.84%2026.84%200%200%201%200-19.56c1.7-4.34%205.185-8.33%2012.154-16.32l15.904-18.22c2.818-3.23%204.228-4.84%205.343-6.62a26.8%2026.8%200%200%200%203.45-8.33c.466-2.04.611-4.18.902-8.46l1.64-24.13c.718-10.57%201.077-15.86%202.946-20.13A26.86%2026.86%200%200%201%2058.01%2044.18c4.273-1.86%209.56-2.22%2020.135-2.94l24.131-1.64c4.277-.29%206.415-.44%208.458-.9a26.8%2026.8%200%200%200%208.33-3.45c1.773-1.12%203.388-2.53%206.618-5.35L143.903%2014c7.986-6.97%2011.978-10.45%2016.322-12.15a26.72%2026.72%200%200%201%2019.55%200c4.344%201.7%208.336%205.18%2016.322%2012.15l18.222%2015.9c3.23%202.82%204.845%204.23%206.618%205.35a26.8%2026.8%200%200%200%208.33%203.45c2.043.46%204.181.61%208.458.9z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='340'%20height='340'%20fill='none'%20viewBox='0%200%20340%20340'%3e%3cpath%20fill='%23d0bcff'%20d='M261.856%2041.24c10.575.72%2015.862%201.08%2020.135%202.94a26.86%2026.86%200%200%201%2013.825%2013.83c1.869%204.27%202.228%209.56%202.946%2020.13l1.64%2024.13c.291%204.28.436%206.42.901%208.46a26.8%2026.8%200%200%200%203.451%208.33c1.115%201.78%202.525%203.39%205.343%206.62l15.904%2018.22c6.969%207.99%2010.454%2011.98%2012.154%2016.32a26.84%2026.84%200%200%201%200%2019.56c-1.7%204.34-5.185%208.33-12.154%2016.32l-15.904%2018.22c-2.818%203.23-4.228%204.84-5.343%206.62a26.8%2026.8%200%200%200-3.451%208.33c-.465%202.04-.61%204.18-.901%208.46l-1.64%2024.13c-.718%2010.57-1.077%2015.86-2.946%2020.13a26.86%2026.86%200%200%201-13.825%2013.83c-4.273%201.86-9.56%202.22-20.135%202.94l-24.131%201.64c-4.277.29-6.415.44-8.458.9a26.8%2026.8%200%200%200-8.33%203.45c-1.773%201.12-3.388%202.53-6.618%205.35L196.097%20326c-7.986%206.97-11.978%2010.45-16.322%2012.15a26.72%2026.72%200%200%201-19.55%200c-4.344-1.7-8.336-5.18-16.322-12.15l-18.222-15.9c-3.23-2.82-4.845-4.23-6.618-5.35a26.8%2026.8%200%200%200-8.33-3.45c-2.043-.46-4.181-.61-8.458-.9l-24.131-1.64c-10.575-.72-15.862-1.08-20.135-2.94a26.86%2026.86%200%200%201-13.825-13.83c-1.869-4.27-2.228-9.56-2.947-20.13l-1.64-24.13c-.29-4.28-.435-6.42-.9-8.46a26.8%2026.8%200%200%200-3.45-8.33c-1.116-1.78-2.526-3.39-5.344-6.62L13.999%20196.1c-6.969-7.99-10.454-11.98-12.154-16.32a26.84%2026.84%200%200%201%200-19.56c1.7-4.34%205.185-8.33%2012.154-16.32l15.904-18.22c2.818-3.23%204.228-4.84%205.343-6.62a26.8%2026.8%200%200%200%203.45-8.33c.466-2.04.611-4.18.902-8.46l1.64-24.13c.718-10.57%201.077-15.86%202.946-20.13A26.86%2026.86%200%200%201%2058.01%2044.18c4.273-1.86%209.56-2.22%2020.135-2.94l24.131-1.64c4.277-.29%206.415-.44%208.458-.9a26.8%2026.8%200%200%200%208.33-3.45c1.773-1.12%203.388-2.53%206.618-5.35L143.903%2014c7.986-6.97%2011.978-10.45%2016.322-12.15a26.72%2026.72%200%200%201%2019.55%200c4.344%201.7%208.336%205.18%2016.322%2012.15l18.222%2015.9c3.23%202.82%204.845%204.23%206.618%205.35a26.8%2026.8%200%200%200%208.33%203.45c2.043.46%204.181.61%208.458.9z'/%3e%3c/svg%3e\")}.shape.triangle{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='316'%20height='286'%20fill='none'%20viewBox='0%200%20316%20286'%3e%3cpath%20fill='%23d0bcff'%20d='M104.461%2051.2c15.136-26.38%2022.704-39.57%2031.881-45.14a41.73%2041.73%200%200%201%2043.316%200c9.177%205.57%2016.745%2018.76%2031.881%2045.14l81.77%20142.52c14.991%2026.13%2022.486%2039.19%2022.684%2049.86a41.63%2041.63%200%200%201-21.629%2037.28c-9.37%205.14-24.445%205.14-54.594%205.14H76.23c-30.15%200-45.224%200-54.594-5.14a41.62%2041.62%200%200%201-21.63-37.28c.199-10.67%207.694-23.73%2022.685-49.86z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='316'%20height='286'%20fill='none'%20viewBox='0%200%20316%20286'%3e%3cpath%20fill='%23d0bcff'%20d='M104.461%2051.2c15.136-26.38%2022.704-39.57%2031.881-45.14a41.73%2041.73%200%200%201%2043.316%200c9.177%205.57%2016.745%2018.76%2031.881%2045.14l81.77%20142.52c14.991%2026.13%2022.486%2039.19%2022.684%2049.86a41.63%2041.63%200%200%201-21.629%2037.28c-9.37%205.14-24.445%205.14-54.594%205.14H76.23c-30.15%200-45.224%200-54.594-5.14a41.62%2041.62%200%200%201-21.63-37.28c.199-10.67%207.694-23.73%2022.685-49.86z'/%3e%3c/svg%3e\")}.shape.very-sunny{-webkit-mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M136.72%2013.19c10.54-17.59%2036.02-17.59%2046.56%200l11.84%2019.77c6.15%2010.25%2018.28%2015.28%2029.87%2012.37l22.36-5.6c19.89-4.98%2037.9%2013.03%2032.92%2032.92l-5.6%2022.36c-2.91%2011.59%202.12%2023.72%2012.37%2029.87l19.77%2011.84c17.59%2010.54%2017.59%2036.02%200%2046.56l-19.77%2011.84c-10.25%206.15-15.28%2018.28-12.37%2029.87l5.6%2022.36c4.98%2019.89-13.03%2037.9-32.92%2032.92l-22.36-5.6c-11.59-2.91-23.72%202.12-29.87%2012.37l-11.84%2019.77c-10.54%2017.59-36.02%2017.59-46.56%200l-11.84-19.77c-6.15-10.25-18.28-15.28-29.87-12.37l-22.364%205.6c-19.883%204.98-37.899-13.03-32.917-32.92l5.604-22.36c2.905-11.59-2.119-23.72-12.373-29.87l-19.773-11.84c-17.583-10.54-17.583-36.02%200-46.56l19.773-11.84c10.254-6.15%2015.278-18.28%2012.373-29.87l-5.604-22.36c-4.982-19.89%2013.034-37.9%2032.916-32.92l22.365%205.6c11.59%202.91%2023.72-2.12%2029.87-12.37z'/%3e%3c/svg%3e\");mask-image:url(\"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='320'%20fill='none'%20viewBox='0%200%20320%20320'%3e%3cpath%20fill='%23d0bcff'%20d='M136.72%2013.19c10.54-17.59%2036.02-17.59%2046.56%200l11.84%2019.77c6.15%2010.25%2018.28%2015.28%2029.87%2012.37l22.36-5.6c19.89-4.98%2037.9%2013.03%2032.92%2032.92l-5.6%2022.36c-2.91%2011.59%202.12%2023.72%2012.37%2029.87l19.77%2011.84c17.59%2010.54%2017.59%2036.02%200%2046.56l-19.77%2011.84c-10.25%206.15-15.28%2018.28-12.37%2029.87l5.6%2022.36c4.98%2019.89-13.03%2037.9-32.92%2032.92l-22.36-5.6c-11.59-2.91-23.72%202.12-29.87%2012.37l-11.84%2019.77c-10.54%2017.59-36.02%2017.59-46.56%200l-11.84-19.77c-6.15-10.25-18.28-15.28-29.87-12.37l-22.364%205.6c-19.883%204.98-37.899-13.03-32.917-32.92l5.604-22.36c2.905-11.59-2.119-23.72-12.373-29.87l-19.773-11.84c-17.583-10.54-17.583-36.02%200-46.56l19.773-11.84c10.254-6.15%2015.278-18.28%2012.373-29.87l-5.604-22.36c-4.982-19.89%2013.034-37.9%2032.916-32.92l22.365%205.6c11.59%202.91%2023.72-2.12%2029.87-12.37z'/%3e%3c/svg%3e\")}@keyframes to-shape-rotate{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.checkbox,.radio,.switch{--_size:1.5rem;white-space:nowrap;cursor:pointer;align-items:center;block-size:auto;inline-size:auto;line-height:normal;display:inline-flex}.switch{direction:ltr}:is(.checkbox,.radio,.switch).large{--_size:2rem}:is(.checkbox,.radio,.switch).extra{--_size:2.5rem}:is(.checkbox,.radio)>input{inline-size:var(--_size);block-size:var(--_size);opacity:0}.switch>input{opacity:0;block-size:2rem;inline-size:3.25rem}:is(.checkbox,.radio,.switch)>span{color:var(--on-surface);align-items:center;font-size:.875rem;display:inline-flex}:is(.checkbox,.radio)>span:not(:empty){padding-inline-start:.25rem}:is(.checkbox,.radio,.switch)>span:before,:is(.checkbox,.radio,.switch)>span>i,:is(.checkbox,.radio)>span:after{--_size:inherit;content:\"\";inline-size:var(--_size);block-size:var(--_size);box-sizing:border-box;color:var(--primary);inset:auto auto auto calc(var(--_size,0) * -1);-webkit-user-select:none;user-select:none;z-index:1;border-radius:50%;outline:none;margin:0 auto;position:absolute}[dir=rtl] :is(.checkbox,.radio)>span:before,[dir=rtl] :is(.checkbox,.radio)>span>i,[dir=rtl] :is(.checkbox,.radio)>span:after{--_size:inherit;inset:auto calc(var(--_size,0) * -1) auto auto}.switch>span:before,.switch.icon>span>i{transition:all var(--speed2);font-size:calc(var(--_size,0) - .5rem);-webkit-user-select:none;user-select:none;min-inline-size:var(--_size);min-block-size:var(--_size);content:\"\";color:var(--surface-variant);background-color:var(--outline);border-radius:50%;justify-content:center;align-items:center;display:inline-flex;position:absolute;inset:50% auto auto 0;transform:translate(-3rem,-50%)scale(.6)}.switch.icon>span>i{transform:translate(-3rem,-50%)scale(1)}.checkbox>span:before{content:\"check_box_outline_blank\"}.checkbox>input:checked+span:before{content:\"check_box\";font-variation-settings:\"FILL\" 1}.checkbox>input:indeterminate+span:before{content:\"indeterminate_check_box\"}.radio>span:before{content:\"radio_button_unchecked\"}.radio>input:checked+span:before{content:\"radio_button_checked\"}:is(.radio,.checkbox,.switch).icon>span:before{content:\"\"!important;font-variation-settings:unset!important}:is(.checkbox,.radio)>span:after{transition:all var(--speed1);opacity:0;background-color:currentColor;box-shadow:0 0}:is(.checkbox,.radio):hover>input:not(:disabled)+span:after,:is(.checkbox,.radio)>input:not(:disabled):focus+span:after{opacity:.1;box-shadow:0 0 0 .5rem}.switch>input:not(:disabled):is(:focus,:hover)+span:before,.switch.icon>input:not(:disabled):is(:focus,:hover)+span>i{box-shadow:0 0 0 .5rem var(--active)}:is(.checkbox,.radio)>input:checked+span:before,:is(.checkbox,.radio).icon>input:checked+span>i{color:var(--primary)}.icon>input:checked+span>i:first-child,.icon>span>i:last-child{opacity:0}.icon>input:checked+span>i:last-child,.icon>span>i:first-child{opacity:1}.switch>input:checked+span:after{background-color:var(--primary);border:none}.switch>input:checked+span:before,.switch.icon>input:checked+span>i{content:\"check\";color:var(--primary);background-color:var(--on-primary);transform:translate(-1.75rem,-50%)scale(1)}.switch>input:active:not(:disabled)+span:before,.switch.icon>input:active:not(:disabled)+span>i{transform:translate(-3rem,-50%)scale(1.2)}[dir=rtl] .switch>input:active:not(:disabled)+span:before,[dir=rtl] .switch.icon>input:active:not(:disabled)+span>i{transform:translate(-3rem,-50%)scale(-1.2)}.switch>input:active:checked:not(:disabled)+span:before,.switch.icon>input:active:checked:not(:disabled)+span>i{transform:translate(-1.75rem,-50%)scale(1.2)}[dir=rtl] .switch>input:active:checked:not(:disabled)+span:before,[dir=rtl] .switch.icon>input:active:checked:not(:disabled)+span>i{transform:translate(-1.75rem,-50%)scale(-1.2)}:is(.checkbox,.radio,.switch)>input:disabled+span{opacity:.5;cursor:not-allowed}.switch>span:after{content:\"\";background-color:var(--active);border:.125rem solid var(--outline);box-sizing:border-box;border-radius:2rem;block-size:2rem;inline-size:3.25rem;position:absolute;inset:50% auto auto 0;transform:translate(-3.25rem,-50%)}.field>:is(nav,.row){flex-grow:1;padding:0 1rem}.field.round>:is(nav,.row){flex-grow:1;padding:0 1.5rem}[dir=rtl] .switch{transform:scale(-1)}[dir=rtl] .switch>span:before,[dir=rtl] .switch.icon>span>i{transform:translate(-3rem,-50%)scale(-.6)}[dir=rtl] .switch.icon>span>i{transform:translate(-3rem,-50%)scale(-1)}[dir=rtl] .switch>input:checked+span:before,[dir=rtl] .switch.icon>input:checked+span>i{transform:translate(-1.75rem,-50%)scale(-1)}.switch>:focus-visible+span:after{outline:.125rem solid var(--primary);outline-offset:.25rem}:is(.checkbox,.radio)>:focus-visible+span:before{outline:.125rem solid var(--primary);outline-offset:.375rem}.slider{--_start:0%;--_end:0%;--_value1:\"\";--_value2:\"\";--_track:1rem;--_thumb:max(2.5rem, calc(var(--_track,0) + .5rem));inline-size:auto;block-size:var(--_thumb);color:var(--primary);direction:ltr;flex:none;margin:0 1.25rem;display:flex;align-items:center!important}[dir=rtl] .slider{transform:scaleX(-1)}.slider.vertical{inline-size:100%;padding:50% 0;transform:rotate(-90deg);flex-direction:row!important;margin:.5rem auto!important}.slider.tiny{--_track:1rem}.slider.small{--_track:1.5rem}.slider.medium{--_track:2.5rem}.slider.large{--_track:3.5rem}.slider.extra{--_track:6rem}.slider>input{appearance:none;box-shadow:none;pointer-events:none;inline-size:100%;block-size:var(--_track);z-index:1;background:0 0;border:none;outline:none;margin:0;padding:0;transform:rotate(0)}.slider>input:only-of-type{pointer-events:all}.slider>input~input{position:absolute}.slider>input::-webkit-slider-thumb{appearance:none;box-shadow:none;pointer-events:all;block-size:var(--_thumb);cursor:grab;z-index:1;background:currentColor;border:none;border-radius:.25rem;outline:none;inline-size:.25rem;margin:0}.slider>input::-webkit-slider-thumb:active{cursor:grabbing}.slider>input::-moz-range-thumb{appearance:none;box-shadow:none;pointer-events:all;background:var(--primary);cursor:grab;border:none;border-radius:.25rem;outline:none;block-size:2.75rem;inline-size:.25rem;margin:0}.slider>input::-moz-range-thumb:active{cursor:grabbing}.slider>input:not(:disabled):focus::-webkit-slider-thumb{transform:scaleX(.6)}.slider>input:not(:disabled):focus::-moz-range-thumb{transform:scaleX(.6)}.slider>input:disabled{cursor:not-allowed;opacity:1}.slider>input:disabled::-webkit-slider-thumb{background:var(--outline);cursor:not-allowed}.slider>input:disabled::-moz-range-thumb{background:var(--outline);cursor:not-allowed}.slider>input:disabled~span:not([class]){background:var(--outline)}.slider>span:not([class]){block-size:var(--_track);color:currentColor;z-index:0;inset:calc(50% - (var(--_track,0) / 2)) calc(var(--_end) + .5rem) auto var(--_start);background:currentColor;border-radius:1rem 0 0 1rem;position:absolute}.slider>input[type=range]+input[type=range]~span:not([class]){inset:calc(50% - (var(--_track,0) / 2)) calc(var(--_end) + .5rem) auto calc(var(--_start) + .5rem);border-radius:0}.field>.slider{inline-size:100%}.slider:before{content:\"\";inline-size:100%;block-size:var(--_track);background:var(--active);clip-path:polygon(calc(var(--_start,0) - .5rem) 0,0 0,0 100%,calc(var(--_start,0) - .5rem) 100%,calc(var(--_start,0) - .5rem) 0,calc(100% - var(--_end,0) + .5rem) 0,100% 0,100% 100%,calc(100% - var(--_end,0) + .5rem) 100%,calc(100% - var(--_end,0) + .5rem) 0);border-radius:1rem;position:absolute}.slider:has(>[disabled]):before{background:var(--active)}.slider:has([disabled]){opacity:.62}.slider>span>i{color:currentColor;z-index:1;block-size:auto;position:absolute;inset:0 auto 0 .5rem}.slider:not(.medium,.large,.extra)>span>i{display:none}.slider.vertical>i{transform:rotate(90deg)}.slider>.tooltip{inset:0 auto auto calc(100% - var(--_end,0));transition:top var(--speed2) ease,opacity var(--speed2) ease;border-radius:2rem;padding:.75rem 1rem;visibility:hidden!important;opacity:0!important;transform:translate(-50%,-25%)!important}.slider>.tooltip.bottom{inset:auto auto 0 calc(100% - var(--_end,0));transition:bottom var(--speed2) ease,opacity var(--speed2) ease;transform:translate(-50%,25%)!important}[dir=rtl] .slider>.tooltip{transform:translate(-50%,-25%)scaleX(-1)!important}[dir=rtl] .slider>.tooltip.bottom{transform:translate(-50%,25%)scaleX(-1)!important}.slider>.tooltip+.tooltip{inset:.25rem calc(100% - var(--_start,0)) auto auto;transform:translate(50%,-25%)!important}.slider>.tooltip+.tooltip.bottom{inset:auto calc(100% - var(--_start,0)) -.25rem auto;transform:translate(50%,25%)!important}[dir=rtl] .slider>.tooltip+.tooltip{transform:translate(50%,-25%)scaleX(-1)!important}[dir=rtl] .slider>.tooltip+.tooltip.bottom{transform:translate(50%,25%)scaleX(-1)!important}.slider>.tooltip:before{content:var(--_value1)}.slider>.tooltip+.tooltip:before{content:var(--_value2)}.slider>:focus~.tooltip{inset-block:-1rem auto;opacity:1!important;visibility:visible!important}.slider>:focus~.tooltip.bottom{inset-block:auto -1rem}.slider.vertical>.tooltip{block-size:2.5rem;inline-size:2.5rem;inset-block:auto;margin-block:calc(-1 * var(--_thumb,0)) 0!important;transform:rotate(90deg)translate(-75%,50%)!important}.slider.vertical>.tooltip.bottom{inset-block:auto;margin-block:0 calc(-1 * var(--_thumb,0))!important;transform:rotate(90deg)translate(75%,50%)!important}.slider.vertical>.tooltip+.tooltip{transform:rotate(90deg)translate(-75%,-50%)!important}.slider.vertical>.tooltip+.tooltip.bottom{transform:rotate(90deg)translate(75%,-50%)!important}:is(nav,.row,.field)>.slider:not(.circle,.small,.medium,.large){flex:auto}.slider.max,.slider.max.vertical,.slider.max>input,.slider.max.vertical>input{all:unset;color:var(--primary);border-radius:inherit;z-index:2;cursor:grab;block-size:100%;inline-size:100%;position:absolute;inset:0;overflow:hidden;margin:0!important}.slider.max:before{display:none}.slider.max.vertical>input{writing-mode:vertical-lr;transform:rotate(-180deg)}.slider.max>input::-webkit-slider-thumb{opacity:0;block-size:100vh;inline-size:1rem;transform:none!important}.slider.max>input::-moz-range-thumb{opacity:0;block-size:100vh;inline-size:1rem;transform:none!important}.slider.max>span:not([class]){inset:0 var(--_end) 0 var(--_start);color:inherit;background:currentColor;border-radius:0;block-size:auto!important}.slider.max.vertical>span:not([class]){inset:var(--_end) 0 var(--_start) 0}.slider>input:focus-visible::-webkit-slider-thumb{outline:.1875rem solid var(--primary);outline-offset:.25rem}.slider>input:focus-visible::-moz-range-thumb{outline:.1875rem solid var(--primary);outline-offset:.25rem}.slider.max>input:focus-visible{outline:.1875rem solid var(--primary);outline-offset:-.125rem}@media (pointer:coarse){.slider>:hover~.tooltip{opacity:1!important;visibility:visible!important;inset-block:-1rem auto!important}.slider>:hover~.tooltip.bottom{inset-block:auto -1rem!important}}.snackbar{z-index:200;visibility:hidden;block-size:auto;inline-size:80%;box-shadow:var(--elevate2);color:var(--inverse-on-surface);background-color:var(--inverse-surface);cursor:pointer;text-align:start;transition:all var(--speed2);opacity:0;border-radius:.25rem;align-items:center;gap:.5rem;padding:1rem;display:flex;position:fixed;inset:auto auto 6rem 50%;transform:translate(-50%,1rem)}.snackbar.top{inset:6rem auto auto 50%}.snackbar.active{visibility:visible;opacity:1;transform:translate(-50%)}.snackbar:popover-open{visibility:visible;opacity:1;transform:translate(-50%)}.snackbar>.max{flex:auto}@media only screen and (width>=993px){.snackbar{inline-size:40%}}table{border-spacing:0;text-align:start;inline-size:100%;font-size:.875rem}.scroll>table,table :is(thead,tbody,tfoot,tr,th,td){background-color:inherit;color:inherit}:is(th,td){inline-size:auto;text-align:inherit;border-radius:0;padding:.5rem}:is(th,td)>*{vertical-align:middle}table.border>tbody>tr:not(:last-child)>td,thead>tr>th{border-block-end:.0625rem solid var(--outline)}tfoot>tr>th{border-block-start:.0625rem solid var(--outline)}table.stripes>tbody>tr:nth-child(odd){background-color:var(--active)}table.no-space :is(th,td){padding:0}table.medium-space :is(th,td){padding:.75rem}table.large-space :is(th,td){padding:1rem}table>.fixed,th.fixed{z-index:1;position:sticky;inset-block-start:0}tfoot.fixed,tfoot th.fixed{inset-block-end:0}:is(td,th).min{white-space:nowrap;inline-size:.1%}.tabs{white-space:nowrap;border-block-end:.0625rem solid var(--surface-variant);border-radius:0;display:flex}.tabs:not(.left-align,.right-align,.center-align){justify-content:space-around}.tabs>a{color:var(--on-surface-variant);text-align:center;gap:.25rem;min-block-size:3rem;inline-size:100%;padding:.5rem 1rem;font-size:.875rem;font-weight:500;display:flex}.tabs.small>a{min-block-size:2rem}.tabs.large>a{min-block-size:4rem}.tabs>a.active,.tabs>a.active>i{color:var(--primary)}.tabs>a.active:before{content:\"\";background-color:var(--primary);block-size:.125rem;position:absolute;inset:auto 0 0}.tabs.min>a.active:before{max-inline-size:min(100%,4rem);margin:0 auto}.tabs:is(.left-align,.center-align,.right-align)>a{inline-size:auto}.tooltip{--_space:-.5rem;visibility:hidden;background-color:var(--inverse-surface);color:var(--inverse-on-surface);text-align:center;z-index:200;white-space:nowrap;opacity:0;inline-size:auto;transition:all var(--speed2);border-radius:.25rem;justify-content:center;align-items:center;gap:.5rem;padding:.5rem;font-size:.75rem;font-weight:500;line-height:normal;display:flex;position:absolute;inset:0 auto auto 50%;transform:translate(-50%,-100%)scale(.9)}.tooltip:not(.max):hover{visibility:hidden;opacity:0}.tooltip.left{inset:50% auto auto 0;transform:translate(-100%,-50%)scale(.9)}.tooltip.right{inset:50% 0 auto auto;transform:translate(100%,-50%)scale(.9)}.tooltip.bottom{inset:auto auto 0 50%;transform:translate(-50%,100%)scale(.9)}.tooltip.small{white-space:normal;inline-size:8rem}.tooltip.medium{white-space:normal;inline-size:12rem}.tooltip.large{white-space:normal;inline-size:16rem}:hover>.tooltip{visibility:visible;opacity:1;transform:translate(-50%,-100%)scale(1)}:hover>.tooltip.left{transform:translate(-100%,-50%)scale(1)}:hover>.tooltip.right{transform:translate(100%,-50%)scale(1)}:hover>.tooltip.bottom{transform:translate(-50%,100%)scale(1)}.tooltip.no-space{--_space:0}.tooltip.medium-space{--_space:-1rem}.tooltip.large-space{--_space:-1.5rem}.tooltip:not(.left,.right,.bottom){margin-block-start:var(--_space)!important}.tooltip.left,.tooltip.right{margin-inline:var(--_space)!important}.tooltip.bottom{margin-block-end:var(--_space)!important}menu:active~.tooltip,:is(button,.button):focus>menu~.tooltip,.field>:focus~menu~.tooltip{visibility:hidden}.slider>.tooltip{--_space:-1.25rem}.slider.vertical>.tooltip{--_space:-.75rem}.slider.vertical>.tooltip:is(.left,.right){--_space:-.5rem}.tooltip.max{font-size:inherit;white-space:normal;text-align:start;inline-size:20rem;box-shadow:var(--elevate2);border-radius:.5rem;padding:1rem;display:block}.transparent{box-shadow:none!important;color:inherit!important;background-color:#0000!important}.primary{background-color:var(--primary)!important;color:var(--on-primary)!important}.primary-text{color:var(--primary)!important}.primary-border{border-color:var(--primary)!important}.primary-container{background-color:var(--primary-container)!important;color:var(--on-primary-container)!important}.secondary{background-color:var(--secondary)!important;color:var(--on-secondary)!important}.secondary-text{color:var(--secondary)!important}.secondary-border{border-color:var(--secondary)!important}.secondary-container{background-color:var(--secondary-container)!important;color:var(--on-secondary-container)!important}.tertiary{background-color:var(--tertiary)!important;color:var(--on-tertiary)!important}.tertiary-text{color:var(--tertiary)!important}.tertiary-border{border-color:var(--tertiary)!important}.tertiary-container{background-color:var(--tertiary-container)!important;color:var(--on-tertiary-container)!important}.error{background-color:var(--error)!important;color:var(--on-error)!important}.error-text{color:var(--error)!important}.error-border{border-color:var(--error)!important}.error-container{background-color:var(--error-container)!important;color:var(--on-error-container)!important}.background{background-color:var(--background)!important;color:var(--on-background)!important}.surface,.surface-dim,.surface-bright,.surface-container-lowest,.surface-container-low,.surface-container,.surface-container-high,.surface-container-highest{background-color:var(--surface)!important;color:var(--on-surface)!important}.surface-variant{background-color:var(--surface-variant)!important;color:var(--on-surface-variant)!important}.inverse-surface{background-color:var(--inverse-surface);color:var(--inverse-on-surface)}.inverse-primary{background-color:var(--inverse-primary);color:var(--primary)}.inverse-primary-text{color:var(--inverse-primary)!important}.inverse-primary-border{border-color:var(--inverse-primary)!important}.surface-dim{background-color:var(--surface-dim)!important}.surface-bright{background-color:var(--surface-bright)!important}.surface-container-lowest{background-color:var(--surface-container-lowest)!important}.surface-container{background-color:var(--surface-container)!important}.surface-container-high{background-color:var(--surface-container-high)!important}.surface-container-highest{background-color:var(--surface-container-highest)!important}.surface-container-low{background-color:var(--surface-container-low)!important}.black{background-color:#000!important}.black-border{border-color:#000!important}.black-text{color:#000!important}.white{background-color:#fff!important}.white-border{border-color:#fff!important}.white-text{color:#fff!important}.transparent-border{border-color:#0000!important}.transparent-text{color:#0000!important}.fill:not(i){background-color:var(--surface-variant)!important;color:var(--on-surface-variant)!important}nav.primary-container>button,:is(nav,menu).primary>:is(button,a,li).active{background-color:var(--primary-container)!important;color:var(--on-primary-container)!important}nav.primary>button,:is(nav,menu).primary-container>:is(button,a,li).active{background-color:var(--primary)!important;color:var(--on-primary)!important}nav.secondary-container>button,:is(nav,menu).secondary>:is(button,a,li).active{background-color:var(--secondary-container)!important;color:var(--on-secondary-container)!important}nav.secondary>button,:is(nav,menu).secondary-container>:is(button,a,li).active{background-color:var(--secondary)!important;color:var(--on-secondary)!important}nav.tertiary-container>button,:is(nav,menu).tertiary>:is(button,a,li).active{background-color:var(--tertiary-container)!important;color:var(--on-tertiary-container)!important}nav.tertiary>button,:is(nav,menu).tertiary-container>:is(button,a,li).active{background-color:var(--tertiary)!important;color:var(--on-tertiary)!important}.red,.red6{background-color:#f44336!important}.red-border{border-color:#f44336!important}.red-text{color:#f44336!important}.red1{background-color:#ffebee!important}.red2{background-color:#ffcdd2!important}.red3{background-color:#ef9a9a!important}.red4{background-color:#e57373!important}.red5{background-color:#ef5350!important}.red7{background-color:#e53935!important}.red8{background-color:#d32f2f!important}.red9{background-color:#c62828!important}.red10{background-color:#b71c1c!important}.pink,.pink6{background-color:#e91e63!important}.pink-border{border-color:#e91e63!important}.pink-text{color:#e91e63!important}.pink1{background-color:#fce4ec!important}.pink2{background-color:#f8bbd0!important}.pink3{background-color:#f48fb1!important}.pink4{background-color:#f06292!important}.pink5{background-color:#ec407a!important}.pink7{background-color:#d81b60!important}.pink8{background-color:#c2185b!important}.pink9{background-color:#ad1457!important}.pink10{background-color:#880e4f!important}.purple,.purple6{background-color:#9c27b0!important}.purple-border{border-color:#9c27b0!important}.purple-text{color:#9c27b0!important}.purple1{background-color:#f3e5f5!important}.purple2{background-color:#e1bee7!important}.purple3{background-color:#ce93d8!important}.purple4{background-color:#ba68c8!important}.purple5{background-color:#ab47bc!important}.purple7{background-color:#8e24aa!important}.purple8{background-color:#7b1fa2!important}.purple9{background-color:#6a1b9a!important}.purple10{background-color:#4a148c!important}.deep-purple,.deep-purple6{background-color:#673ab7!important}.deep-purple-border{border-color:#673ab7!important}.deep-purple-text{color:#673ab7!important}.deep-purple1{background-color:#ede7f6!important}.deep-purple2{background-color:#d1c4e9!important}.deep-purple3{background-color:#b39ddb!important}.deep-purple4{background-color:#9575cd!important}.deep-purple5{background-color:#7e57c2!important}.deep-purple7{background-color:#5e35b1!important}.deep-purple8{background-color:#512da8!important}.deep-purple9{background-color:#4527a0!important}.deep-purple10{background-color:#311b92!important}.indigo,.indigo6{background-color:#3f51b5!important}.indigo-border{border-color:#3f51b5!important}.indigo-text{color:#3f51b5!important}.indigo1{background-color:#e8eaf6!important}.indigo2{background-color:#c5cae9!important}.indigo3{background-color:#9fa8da!important}.indigo4{background-color:#7986cb!important}.indigo5{background-color:#5c6bc0!important}.indigo7{background-color:#3949ab!important}.indigo8{background-color:#303f9f!important}.indigo9{background-color:#283593!important}.indigo10{background-color:#1a237e!important}.blue,.blue6{background-color:#2196f3!important}.blue-border{border-color:#2196f3!important}.blue-text{color:#2196f3!important}.blue1{background-color:#e3f2fd!important}.blue2{background-color:#bbdefb!important}.blue3{background-color:#90caf9!important}.blue4{background-color:#64b5f6!important}.blue5{background-color:#42a5f5!important}.blue7{background-color:#1e88e5!important}.blue8{background-color:#1976d2!important}.blue9{background-color:#1565c0!important}.blue10{background-color:#0d47a1!important}.light-blue,.light-blue6{background-color:#03a9f4!important}.light-blue-border{border-color:#03a9f4!important}.light-blue-text{color:#03a9f4!important}.light-blue1{background-color:#e1f5fe!important}.light-blue2{background-color:#b3e5fc!important}.light-blue3{background-color:#81d4fa!important}.light-blue4{background-color:#4fc3f7!important}.light-blue5{background-color:#29b6f6!important}.light-blue7{background-color:#039be5!important}.light-blue8{background-color:#0288d1!important}.light-blue9{background-color:#0277bd!important}.light-blue10{background-color:#01579b!important}.cyan,.cyan6{background-color:#00bcd4!important}.cyan-border{border-color:#00bcd4!important}.cyan-text{color:#00bcd4!important}.cyan1{background-color:#e0f7fa!important}.cyan2{background-color:#b2ebf2!important}.cyan3{background-color:#80deea!important}.cyan4{background-color:#4dd0e1!important}.cyan5{background-color:#26c6da!important}.cyan7{background-color:#00acc1!important}.cyan8{background-color:#0097a7!important}.cyan9{background-color:#00838f!important}.cyan10{background-color:#006064!important}.teal,.teal6{background-color:#009688!important}.teal-border{border-color:#009688!important}.teal-text{color:#009688!important}.teal1{background-color:#e0f2f1!important}.teal2{background-color:#b2dfdb!important}.teal3{background-color:#80cbc4!important}.teal4{background-color:#4db6ac!important}.teal5{background-color:#26a69a!important}.teal7{background-color:#00897b!important}.teal8{background-color:#00796b!important}.teal9{background-color:#00695c!important}.teal10{background-color:#004d40!important}.green,.green6{background-color:#4caf50!important}.green-border{border-color:#4caf50!important}.green-text{color:#4caf50!important}.green1{background-color:#e8f5e9!important}.green2{background-color:#c8e6c9!important}.green3{background-color:#a5d6a7!important}.green4{background-color:#81c784!important}.green5{background-color:#66bb6a!important}.green7{background-color:#43a047!important}.green8{background-color:#388e3c!important}.green9{background-color:#2e7d32!important}.green10{background-color:#1b5e20!important}.light-green,.light-green6{background-color:#8bc34a!important}.light-green-border{border-color:#8bc34a!important}.light-green-text{color:#8bc34a!important}.light-green1{background-color:#f1f8e9!important}.light-green2{background-color:#dcedc8!important}.light-green3{background-color:#c5e1a5!important}.light-green4{background-color:#aed581!important}.light-green5{background-color:#9ccc65!important}.light-green7{background-color:#7cb342!important}.light-green8{background-color:#689f38!important}.light-green9{background-color:#558b2f!important}.light-green10{background-color:#33691e!important}.lime,.lime6{background-color:#cddc39!important}.lime-border{border-color:#cddc39!important}.lime-text{color:#cddc39!important}.lime1{background-color:#f9fbe7!important}.lime2{background-color:#f0f4c3!important}.lime3{background-color:#e6ee9c!important}.lime4{background-color:#dce775!important}.lime5{background-color:#d4e157!important}.lime7{background-color:#c0ca33!important}.lime8{background-color:#afb42b!important}.lime9{background-color:#9e9d24!important}.lime10{background-color:#827717!important}.yellow,.yellow6{background-color:#ffeb3b!important}.yellow-border{border-color:#ffeb3b!important}.yellow-text{color:#ffeb3b!important}.yellow1{background-color:#fffde7!important}.yellow2{background-color:#fff9c4!important}.yellow3{background-color:#fff59d!important}.yellow4{background-color:#fff176!important}.yellow5{background-color:#ffee58!important}.yellow7{background-color:#fdd835!important}.yellow8{background-color:#fbc02d!important}.yellow9{background-color:#f9a825!important}.yellow10{background-color:#f57f17!important}.amber,.amber6{background-color:#ffc107!important}.amber-border{border-color:#ffc107!important}.amber-text{color:#ffc107!important}.amber1{background-color:#fff8e1!important}.amber2{background-color:#ffecb3!important}.amber3{background-color:#ffe082!important}.amber4{background-color:#ffd54f!important}.amber5{background-color:#ffca28!important}.amber7{background-color:#ffb300!important}.amber8{background-color:#ffa000!important}.amber9{background-color:#ff8f00!important}.amber10{background-color:#ff6f00!important}.orange,.orange6{background-color:#ff9800!important}.orange-border{border-color:#ff9800!important}.orange-text{color:#ff9800!important}.orange1{background-color:#fff3e0!important}.orange2{background-color:#ffe0b2!important}.orange3{background-color:#ffcc80!important}.orange4{background-color:#ffb74d!important}.orange5{background-color:#ffa726!important}.orange7{background-color:#fb8c00!important}.orange8{background-color:#f57c00!important}.orange9{background-color:#ef6c00!important}.orange10{background-color:#e65100!important}.deep-orange,.deep-orange6{background-color:#ff5722!important}.deep-orange-border{border-color:#ff5722!important}.deep-orange-text{color:#ff5722!important}.deep-orange1{background-color:#fbe9e7!important}.deep-orange2{background-color:#ffccbc!important}.deep-orange3{background-color:#ffab91!important}.deep-orange4{background-color:#ff8a65!important}.deep-orange5{background-color:#ff7043!important}.deep-orange7{background-color:#f4511e!important}.deep-orange8{background-color:#e64a19!important}.deep-orange9{background-color:#d84315!important}.deep-orange10{background-color:#bf360c!important}.brown,.brown6{background-color:#795548!important}.brown-border{border-color:#795548!important}.brown-text{color:#795548!important}.brown1{background-color:#efebe9!important}.brown2{background-color:#d7ccc8!important}.brown3{background-color:#bcaaa4!important}.brown4{background-color:#a1887f!important}.brown5{background-color:#8d6e63!important}.brown7{background-color:#6d4c41!important}.brown8{background-color:#5d4037!important}.brown9{background-color:#4e342e!important}.brown10{background-color:#3e2723!important}.blue-grey,.blue-grey6{background-color:#607d8b!important}.blue-grey-border{border-color:#607d8b!important}.blue-grey-text{color:#607d8b!important}.blue-grey1{background-color:#eceff1!important}.blue-grey2{background-color:#cfd8dc!important}.blue-grey3{background-color:#b0bec5!important}.blue-grey4{background-color:#90a4ae!important}.blue-grey5{background-color:#78909c!important}.blue-grey7{background-color:#546e7a!important}.blue-grey8{background-color:#455a64!important}.blue-grey9{background-color:#37474f!important}.blue-grey10{background-color:#263238!important}.grey,.grey6{background-color:#9e9e9e!important}.grey-border{border-color:#9e9e9e!important}.grey-text{color:#9e9e9e!important}.grey1{background-color:#fafafa!important}.grey2{background-color:#f5f5f5!important}.grey3{background-color:#eee!important}.grey4{background-color:#e0e0e0!important}.grey5{background-color:#bdbdbd!important}.grey7{background-color:#757575!important}.grey8{background-color:#616161!important}.grey9{background-color:#424242!important}.grey10{background-color:#212121!important}:root{--eox-theme-light-background:253, 252, 255;--eox-theme-light-code:245, 245, 245;--eox-theme-light-error-container:255, 218, 214;--eox-theme-light-error:186, 26, 26;--eox-theme-light-inverse-on-surface:240, 240, 245;--eox-theme-light-inverse-primary:158, 202, 255;--eox-theme-light-inverse-surface:46, 48, 52;--eox-theme-light-kbd:33, 37, 41;--eox-theme-light-neutral-palette-key-color:117, 119, 123;--eox-theme-light-neutral-variant-palette-key-color:114, 119, 128;--eox-theme-light-on-background:0, 0, 0;--eox-theme-light-on-code:0, 0, 0;--eox-theme-light-on-error-container:65, 0, 2;--eox-theme-light-on-error:255, 255, 255;--eox-theme-light-on-inverse-on-surface:0, 0, 0;--eox-theme-light-on-inverse-primary:0, 0, 0;--eox-theme-light-on-inverse-surface:255, 255, 255;--eox-theme-light-on-kbd:255, 255, 255;--eox-theme-light-on-neutral-palette-key-color:255, 255, 255;--eox-theme-light-on-neutral-variant-palette-key-color:255, 255, 255;--eox-theme-light-on-outline-variant:0, 0, 0;--eox-theme-light-on-outline:255, 255, 255;--eox-theme-light-on-primary-container:0, 29, 54;--eox-theme-light-on-primary-fixed-dim:0, 0, 0;--eox-theme-light-on-primary-fixed-variant:16, 73, 120;--eox-theme-light-on-primary-fixed:0, 29, 54;--eox-theme-light-on-primary-palette-key-color:255, 255, 255;--eox-theme-light-on-primary:255, 255, 255;--eox-theme-light-on-scrim:255, 255, 255;--eox-theme-light-on-secondary-container:0, 31, 40;--eox-theme-light-on-secondary-fixed-dim:0, 0, 0;--eox-theme-light-on-secondary-fixed-variant:15, 77, 95;--eox-theme-light-on-secondary-fixed:0, 31, 40;--eox-theme-light-on-secondary-palette-key-color:255, 255, 255;--eox-theme-light-on-secondary:255, 255, 255;--eox-theme-light-on-shadow:255, 255, 255;--eox-theme-light-on-surface-bright:0, 0, 0;--eox-theme-light-on-surface-container-high:0, 0, 0;--eox-theme-light-on-surface-container-highest:0, 0, 0;--eox-theme-light-on-surface-container-low:0, 0, 0;--eox-theme-light-on-surface-container-lowest:0, 0, 0;--eox-theme-light-on-surface-container:0, 0, 0;--eox-theme-light-on-surface-dim:0, 0, 0;--eox-theme-light-on-surface-light:0, 0, 0;--eox-theme-light-on-surface-tint:255, 255, 255;--eox-theme-light-on-surface:26, 28, 31;--eox-theme-light-on-tertiary-container:17, 19, 79;--eox-theme-light-on-tertiary-fixed-dim:0, 0, 0;--eox-theme-light-on-tertiary-fixed-variant:62, 65, 124;--eox-theme-light-on-tertiary-fixed:17, 19, 79;--eox-theme-light-on-tertiary-palette-key-color:255, 255, 255;--eox-theme-light-on-tertiary:255, 255, 255;--eox-theme-light-outline-variant:194, 199, 208;--eox-theme-light-outline:114, 119, 128;--eox-theme-light-primary-container:209, 228, 255;--eox-theme-light-primary-fixed-dim:158, 202, 255;--eox-theme-light-primary-fixed:209, 228, 255;--eox-theme-light-primary-palette-key-color:0, 65, 112;--eox-theme-light-primary:0, 65, 112;--eox-theme-light-scrim:0, 0, 0;--eox-theme-light-secondary-container:184, 234, 255;--eox-theme-light-secondary-fixed-dim:154, 206, 228;--eox-theme-light-secondary-fixed:184, 234, 255;--eox-theme-light-secondary-palette-key-color:0, 69, 87;--eox-theme-light-secondary:47, 101, 120;--eox-theme-light-shadow:0, 0, 0;--eox-theme-light-surface-bright:250, 249, 252;--eox-theme-light-surface-container-high:231, 232, 236;--eox-theme-light-surface-container-highest:226, 226, 231;--eox-theme-light-surface-container-low:243, 243, 248;--eox-theme-light-surface-container-lowest:255, 255, 255;--eox-theme-light-surface-container:237, 237, 242;--eox-theme-light-surface-dim:217, 218, 222;--eox-theme-light-surface-light:231, 232, 236;--eox-theme-light-surface-tint:49, 97, 146;--eox-theme-light-surface:250, 249, 252;--eox-theme-light-tertiary-container:225, 224, 255;--eox-theme-light-tertiary-fixed-dim:191, 193, 255;--eox-theme-light-tertiary-fixed:225, 224, 255;--eox-theme-light-tertiary-palette-key-color:54, 57, 116;--eox-theme-light-tertiary:86, 89, 150;--eox-theme-dark-background:26, 28, 30;--eox-theme-dark-code:52, 52, 52;--eox-theme-dark-error-container:147, 0, 10;--eox-theme-dark-error:255, 180, 171;--eox-theme-dark-inverse-on-surface:46, 48, 52;--eox-theme-dark-inverse-primary:49, 97, 146;--eox-theme-dark-inverse-surface:226, 226, 231;--eox-theme-dark-kbd:33, 37, 41;--eox-theme-dark-neutral-palette-key-color:117, 119, 123;--eox-theme-dark-neutral-variant-palette-key-color:114, 119, 128;--eox-theme-dark-on-background:255, 255, 255;--eox-theme-dark-on-code:204, 204, 204;--eox-theme-dark-on-error-container:255, 180, 171;--eox-theme-dark-on-error:105, 0, 5;--eox-theme-dark-on-inverse-on-surface:255, 255, 255;--eox-theme-dark-on-inverse-primary:158, 202, 255;--eox-theme-dark-on-inverse-surface:0, 0, 0;--eox-theme-dark-on-kbd:255, 255, 255;--eox-theme-dark-on-neutral-palette-key-color:255, 255, 255;--eox-theme-dark-on-neutral-variant-palette-key-color:255, 255, 255;--eox-theme-dark-on-outline-variant:255, 255, 255;--eox-theme-dark-on-outline:255, 255, 255;--eox-theme-dark-on-primary-container:209, 228, 255;--eox-theme-dark-on-primary-fixed-dim:0, 0, 0;--eox-theme-dark-on-primary-fixed-variant:16, 73, 120;--eox-theme-dark-on-primary-fixed:0, 29, 54;--eox-theme-dark-on-primary-palette-key-color:255, 255, 255;--eox-theme-dark-on-primary:0, 50, 88;--eox-theme-dark-on-scrim:255, 255, 255;--eox-theme-dark-on-secondary-container:184, 234, 255;--eox-theme-dark-on-secondary-fixed-dim:0, 0, 0;--eox-theme-dark-on-secondary-fixed-variant:15, 77, 95;--eox-theme-dark-on-secondary-fixed:0, 31, 40;--eox-theme-dark-on-secondary-palette-key-color:255, 255, 255;--eox-theme-dark-on-secondary:0, 53, 68;--eox-theme-dark-on-shadow:255, 255, 255;--eox-theme-dark-on-surface-bright:255, 255, 255;--eox-theme-dark-on-surface-container-high:255, 255, 255;--eox-theme-dark-on-surface-container-highest:255, 255, 255;--eox-theme-dark-on-surface-container-low:255, 255, 255;--eox-theme-dark-on-surface-container-lowest:255, 255, 255;--eox-theme-dark-on-surface-container:255, 255, 255;--eox-theme-dark-on-surface-dim:255, 255, 255;--eox-theme-dark-on-surface-light:255, 255, 255;--eox-theme-dark-on-surface-tint:0, 0, 0;--eox-theme-dark-on-surface:226, 226, 231;--eox-theme-dark-on-tertiary-container:225, 224, 255;--eox-theme-dark-on-tertiary-fixed-dim:0, 0, 0;--eox-theme-dark-on-tertiary-fixed-variant:62, 65, 124;--eox-theme-dark-on-tertiary-fixed:17, 19, 79;--eox-theme-dark-on-tertiary-palette-key-color:255, 255, 255;--eox-theme-dark-on-tertiary:39, 42, 100;--eox-theme-dark-outline-variant:66, 71, 79;--eox-theme-dark-outline:140, 145, 154;--eox-theme-dark-primary-container:16, 73, 120;--eox-theme-dark-primary-fixed-dim:158, 202, 255;--eox-theme-dark-primary-fixed-variant:209, 228, 255;--eox-theme-dark-primary-fixed:209, 228, 255;--eox-theme-dark-primary-palette-key-color:0, 65, 112;--eox-theme-dark-primary:158, 202, 255;--eox-theme-dark-scrim:0, 0, 0;--eox-theme-dark-secondary-container:15, 77, 95;--eox-theme-dark-secondary-fixed-dim:154, 206, 228;--eox-theme-dark-secondary-fixed-variant:184, 234, 255;--eox-theme-dark-secondary-fixed:184, 234, 255;--eox-theme-dark-secondary-palette-key-color:0, 69, 87;--eox-theme-dark-secondary:154, 206, 228;--eox-theme-dark-shadow:0, 0, 0;--eox-theme-dark-surface-bright:56, 57, 60;--eox-theme-dark-surface-container-high:40, 42, 46;--eox-theme-dark-surface-container-highest:51, 53, 56;--eox-theme-dark-surface-container-low:26, 28, 31;--eox-theme-dark-surface-container-lowest:12, 14, 17;--eox-theme-dark-surface-container:30, 32, 35;--eox-theme-dark-surface-dim:17, 19, 23;--eox-theme-dark-surface-light:55, 57, 61;--eox-theme-dark-surface-tint:158, 202, 255;--eox-theme-dark-surface:18, 19, 22;--eox-theme-dark-tertiary-container:62, 65, 124;--eox-theme-dark-tertiary-fixed-dim:191, 193, 255;--eox-theme-dark-tertiary-fixed-variant:225, 224, 255;--eox-theme-dark-tertiary-fixed:225, 224, 255;--eox-theme-dark-tertiary-palette-key-color:54, 57, 116;--eox-theme-dark-tertiary:191, 193, 255;--eox-slider-thumb-height:20px;--eox-slider-thumb-width:20px;--eox-slider-track-height:6px;--eox-slider-track-color:var(--outline-variant);--eox-slider-brightness-hover:100%;--eox-slider-brightness-down:100%;--eox-slider-clip-edges:4px;--eox-slider-margin:1.125rem}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input){color:var(--primary);background:0 0;width:100%;font-size:1.5rem;overflow:hidden}input[type=range]:not(.slider input[type=range]){margin:var(--eox-slider-margin);width:100%}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):active{cursor:grabbing}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):disabled{filter:grayscale();opacity:.3;cursor:not-allowed}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input){-webkit-appearance:none;height:var(--eox-slider-thumb-height);transition:all .1s}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-webkit-slider-runnable-track{-webkit-appearance:none;height:var(--eox-slider-thumb-height);transition:all .1s}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-webkit-slider-thumb{-webkit-appearance:none;height:var(--eox-slider-thumb-height);transition:all .1s}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-webkit-slider-runnable-track{position:relative}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-webkit-slider-thumb{position:relative}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-webkit-slider-runnable-track{border-radius:var(--eox-slider-track-height)}input[type=range]:not(.slider input)::-webkit-slider-thumb{--thumb-radius:calc((var(--eox-slider-thumb-height) * .5) - 1px);--clip-top:calc((var(--eox-slider-thumb-height) - var(--eox-slider-track-height)) * .5 - .5px);--clip-bottom:calc(var(--eox-slider-thumb-height) - var(--clip-top));--clip-further:calc(100% + 1px);--box-fill:calc(-100vmax - var(--eox-slider-thumb-width,var(--eox-slider-thumb-height))) 0 0 100vmax currentColor;width:var(--eox-slider-thumb-width,var(--eox-slider-thumb-height));background:linear-gradient(currentColor 0 0) scroll no-repeat left center / 50% calc(var(--eox-slider-track-height) + 1px);box-shadow:var(--box-fill);border-radius:var(--eox-slider-thumb-width,var(--eox-slider-thumb-height));filter:brightness();clip-path:polygon(100% -1px,var(--eox-slider-clip-edges) -1px,0 var(--clip-top),-100vmax var(--clip-top),-100vmax var(--clip-bottom),0 var(--clip-bottom),var(--eox-slider-clip-edges) 100%,var(--clip-further) var(--clip-further));background-color:currentColor}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):hover::-webkit-slider-thumb{filter:brightness(var(--eox-slider-brightness-hover));cursor:grab}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):active::-webkit-slider-thumb{filter:brightness(var(--eox-slider-brightness-down));cursor:grabbing}input[type=range]:not(.slider input)::-webkit-slider-runnable-track{background:linear-gradient(var(--eox-slider-track-color) 0 0) scroll no-repeat center / 100% calc(var(--eox-slider-track-height) + 1px)}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):disabled::-webkit-slider-thumb{cursor:not-allowed}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input){appearance:none;height:var(--eox-slider-thumb-height);transition:all .1s}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-track{appearance:none;height:var(--eox-slider-thumb-height);transition:all .1s}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-thumb{appearance:none;height:var(--eox-slider-thumb-height);transition:all .1s}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-track{background:#fff0}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-thumb{background:#fff0}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-progress{background:#fff0}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-thumb{width:var(--eox-slider-thumb-width,var(--eox-slider-thumb-height));border-radius:var(--eox-slider-thumb-width,var(--eox-slider-thumb-height));cursor:grab;background:currentColor;border:0}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):active::-moz-range-thumb{cursor:grabbing}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-track{background:var(--eox-slider-track-color);width:100%}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-progress{appearance:none;background:currentColor;transition-delay:30ms}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-track{height:calc(var(--eox-slider-track-height) + 1px);border-radius:var(--eox-slider-track-height)}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-progress{height:calc(var(--eox-slider-track-height) + 1px);border-radius:var(--eox-slider-track-height)}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-thumb{filter:brightness()}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input)::-moz-range-progress{filter:brightness()}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):hover::-moz-range-thumb{filter:brightness(var(--eox-slider-brightness-hover))}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):hover::-moz-range-progress{filter:brightness(var(--eox-slider-brightness-hover))}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):active::-moz-range-thumb{filter:brightness(var(--eox-slider-brightness-down))}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):active::-moz-range-progress{filter:brightness(var(--eox-slider-brightness-down))}input[type=range]:not(.slider.large input,.slider.small input,.slider.medium input,.slider.extra input):disabled::-moz-range-thumb{cursor:not-allowed}.slider.tiny{--_track:var(--eox-slider-track-height);margin:var(--eox-slider-margin);--_track-color:var(--eox-slider-track-color)!important}.slider.tiny:before{background:var(--eox-slider-track-color)}label.slider.tiny:before{height:var(--eox-slider-track-height);background:var(--outline-variant);clip-path:none}label.slider.tiny>span,.slider.tiny>input[type=range]+input[type=range]~span{height:var(--eox-slider-track-height);top:var(--eox-slider-track-height) - 1;clip-path:none}.slider.tiny>input[type=range]::-webkit-slider-thumb{box-shadow:unset;width:var(--eox-slider-thumb-width,var(--eox-slider-thumb-height));border-radius:var(--eox-slider-thumb-width,var(--eox-slider-thumb-height))}.slider.tiny>input[type=range]::-webkit-slider-runnable-track{background:unset}.slider.tiny>input[type=range]:not(:disabled):focus::-webkit-slider-thumb{transform:scaleX(1)}.slider.tiny>input:not(:disabled):focus::-moz-range-thumb{transform:scaleX(1)}.slider:before{clip-path:none!important}.slider>span:not([class]){z-index:1;pointer-events:none;inset:calc(50% - (var(--_track,0) / 2)) var(--_end) auto var(--_start)!important}tc-range-slider{--panel-bg-fill:var(--primary);--pointer-bg:var(--primary);--pointer-bg-focus:var(--primary);--pointer-bg-hover:var(--primary);--pointer-border:0;--pointer-border-focus:0;--pointer-border-hover:0;--pointer-width:var(--eox-slider-thumb-width,var(--eox-slider-thumb-height));--pointer-height:var(--eox-slider-thumb-width,var(--eox-slider-thumb-height));--pointer-shadow:0 3px 4px #0003;--pointer-shadow-hover:0 0 0 10px #0000000a;--height:var(--eox-slider-track-height);--width:100%;--panel-bg-border-radius:var(--eox-slider-track-height);--panel-bg:var(--eox-slider-track-color);--panel-bg-hover:var(--eox-slider-track-color);margin:calc(var(--eox-slider-margin) + var(--eox-slider-thumb-height)) var(--eox-slider-margin);display:block}.v-slider.v-input--horizontal{margin:var(--eox-slider-margin)}.v-slider.v-input--horizontal .v-slider-track{height:calc(var(--eox-slider-track-height) + 2px)!important;--v-slider-track-size:var(--eox-slider-track-height)!important}.v-slider-track .v-slider-track__background{background-color:var(--eox-slider-track-color)!important}.v-slider-track__fill.bg-primary{background-color:var(--primary)!important;height:calc(var(--eox-slider-track-height))!important}.v-slider-track__background--opacity{opacity:1}.v-slider-thumb__surface{background:var(--primary)}:root{--eox-body-font-family:Inter, Roboto, \"Helvetica Neue\", \"Arial Nova\", \"Nimbus Sans\", Noto Sans, Arial, sans-serif;--eox-header-font-family:var(--eox-body-font-family);--size:1rem;--font:var(--eox-body-font-family);--font-icon:\"Material Symbols Subset\";--speed1:.1s;--speed2:.2s;--speed3:.3s;--speed4:.4s;--active:#80808031;--overlay:#00000080;--elevate1:0 .125rem .125rem 0 #00000052;--elevate2:0 .25rem .5rem 0 #0006;--elevate3:0 .375rem .75rem 0 #0000007a;--top:env(safe-area-inset-top);--bottom:env(safe-area-inset-bottom);--left:env(safe-area-inset-left);--right:env(safe-area-inset-right)}*{font-family:var(--eox-body-font-family)}h1,h2,h3,h4,h5,h6{font-family:var(--eox-header-font-family)}:root,body.light{--primary:rgb(var(--eox-theme-light-primary));--on-primary:rgb(var(--eox-theme-light-on-primary));--primary-container:rgb(var(--eox-theme-light-primary-container));--on-primary-container:#001d36;--secondary:rgb(var(--eox-theme-light-secondary));--on-secondary:rgb(var(--eox-theme-light-on-secondary));--secondary-container:#d7e3f7;--on-secondary-container:#101c2b;--tertiary:rgb(var(--eox-theme-light-tertiary));--on-tertiary:rgb(var(--eox-theme-light-on-tertiary));--tertiary-container:#f2daff;--on-tertiary-container:#251431;--error:rgb(var(--eox-theme-light-error));--on-error:rgb(var(--eox-theme-light-on-error));--error-container:#ffdad6;--on-error-container:#410002;--background:rgb(var(--eox-theme-light-background));--on-background:#1a1c1e;--surface:rgb(var(--eox-theme-light-surface));--on-surface:rgb(var(--eox-theme-light-on-surface));--surface-variant:#dfe2eb;--on-surface-variant:#43474e;--outline:rgb(var(--eox-theme-light-outline));--outline-variant:rgb(var(--eox-theme-light-outline-variant));--shadow:#000;--scrim:#000;--inverse-surface:#2f3033;--inverse-on-surface:#f1f0f4;--inverse-primary:#9ecaff;--surface-dim:rgb(var(--eox-theme-light-surface-dim));--surface-bright:rgb(var(--eox-theme-light-surface-bright));--surface-container-lowest:#fff;--surface-container-low:#f4f3f7;--surface-container:#eeedf1;--surface-container-high:#e8e8eb;--surface-container-highest:#e2e2e6}body.dark{--primary:rgb(var(--eox-theme-dark-primary));--on-primary:rgb(var(--eox-theme-dark-on-primary));--primary-container:rgb(var(--eox-theme-dark-primary-container));--on-primary-container:#d1e4ff;--secondary:rgb(var(--eox-theme-dark-secondary));--secondary-container:#3b4858;--on-secondary-container:rgb(var(--eox-theme-dark-on-secondary-container));--tertiary:rgb(var(--eox-theme-dark-tertiary));--on-tertiary:rgb(var(--eox-theme-dark-on-tertiary));--tertiary-container:#523f5f;--on-tertiary-container:#f2daff;--error:rgb(var(--eox-theme-dark-error));--on-error:rgb(var(--eox-theme-dark-on-error));--error-container:#93000a;--on-error-container:#ffb4ab;--background:rgb(var(--eox-theme-dark-background));--on-background:#e2e2e6;--surface:rgb(var(--eox-theme-dark-surface));--on-surface:rgb(var(--eox-theme-dark-on-surface));--surface-variant:#43474e;--on-surface-variant:#c3c7cf;--outline:rgb(var(--eox-theme-dark-outline));--outline-variant:rgb(var(--eox-theme-dark-outline-variant));--shadow:#000;--scrim:#000;--inverse-surface:#e2e2e6;--inverse-on-surface:#2f3033;--inverse-primary:#0161a3;--surface-dim:rgb(var(--eox-theme-dark-surface-dim));--surface-bright:rgb(var(--eox-theme-dark-surface-bright));--surface-container-lowest:#0d0e11;--surface-container-low:#1a1c1e;--surface-container:#1e2022;--surface-container-high:#282a2d;--surface-container-highest:#333538}.list.no-space>li,.list.no-space>li>details>summary{min-block-size:0;padding:0 1rem}:is(.checkbox,.radio,.switch).small{--_size:1.2rem}:is(.checkbox,.radio):hover>input:not(:disabled)+span:after,:is(.checkbox,.radio)>input:not(:disabled):focus+span:after{box-shadow:0 0 0 .4rem}:is(.checkbox,.radio,.switch):is(.no-round,.square)>span:before,:is(.checkbox,.radio,.switch):is(.no-round,.square)>span>i,:is(.checkbox,.radio):is(.no-round,.square)>span:after{border-radius:.15rem}.scroll::-webkit-scrollbar{background:0 0;block-size:.4rem;inline-size:.4rem}.scroll::-webkit-scrollbar-thumb{background:0 0;block-size:.4rem;inline-size:.4rem}.scroll::-webkit-scrollbar-button{background:0 0;block-size:.4rem;inline-size:.4rem}.scroll:is(:hover,:focus)::-webkit-scrollbar-thumb{background:var(--outline);border-radius:1rem}h1.tiny{font-size:2.6875rem}h2.tiny{font-size:1.9375rem}h3.tiny{font-size:1.375rem}h4.tiny{font-size:1.125rem}h5.tiny{font-size:.875rem}h6.tiny{font-size:.625rem}.link{text-decoration:underline}.link:hover{color:var(--on-primary-container)!important}details summary .rotate{transition:transform .3s}details[open]:not(.is-closing) summary .rotate{transform:rotate(180deg)}details.fast-animate summary .rotate{transition:transform .15s}details.slow-animate summary .rotate{transition:transform .5s}details.no-animate summary .rotate{transition:none}", Oe = "d09GMgABAAAAAAdAABEAAAAAD0gAAAbgAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHIM4BmA/U1RBVHAnFgCBDC8sEQgKjSSJUQs4ADByATYCJAM4BCAFhR4HIAwHGxcMURTzgUwjZeH8/eChz2m+/yVjFNkOoRaIHSC2A+tkmdG9dXoMXkt0y/TWHQ3lZRN9MtkDuTCLVPbv6PRg5+in8Kr//2sti0W2BG+ExqGm2Te2fy4PNUubsARVLYpJa546mVCarcP5Yt1FhPDiuwlZBEJtOZdaVgA6AkFzMVDBvVaOoQGNE8HKrjSv3gsyPTO/HH2Rf9USdNSzskwT2d5frmhZtIqIFYs6AughikGS4FwFgR2xLRBIVAWbyZSJkwIRYCxFAo+wAjsWXDxBwwNhjm3VOEKIJDZIf83tOZ0oXGEBGpLxWJFE4CQUN5H0ghiiieYiAsO0QMunE4ogijR2DBFEqnnFaCIIRWdVdaIIx52I9joEblfPyVUUonVJcUQmQpgrdLZ5GE4i8CBQ0FpvJApVCYpjWBg5WJxCEdIJ7sKNB2QVFWURxPjLoRrmNchVh1L3ZLZRgkoQMBh1F2FXiJhXnozMzMnPP+fpWaUp6UIgli5buUFI5NpA+yqhoDCewcRgZ9tcIsUxkJ/eg0SkuH/K+5MmhfMd67CleZYSJNhJ9uJ9UySAUgMoZqqJWIfPjcGNgh2DJtroYCkrWM263374c9pfDtO8gu2a8NPOQlawSus5+Z7mX+ZH875517xj3jJvmtfj5kLUtzezwwjWLdSkkEa4lyKCG/Y7odNYzMLkfpEwTVwK8XOPqa5J4C++i5FbCVBZkgV5r1jtyXdETzdQLH2Uk4SqKIoSodkjNFW1qpzEN73VprodjuFOp6ZpdtUapet6iF21R9rtaojNZW2uq+2wVFeH1oo6reVAb2+v2N7X1xdysKenh23d3d2VB/vE9l7ngW629fT3be890L2tp+JAL+W0KotLXeKy6IFAaXllcfXeONUi1KOJgVChadXe1VoqyyoCJR+QLJhBZqaHhw8PQYLT5T9RCC4vkslETpJYCukPkpBLYYhc9/hxLQwWd4JdT548mQ5ZlmWD6O6yjITEp4rh0+tCAqLDMYiT2DAUIhyCQkYCCufoti2C+WB4angKJCBOKozhQUEcPnE2yY0gaT45E4UELIGzCIiTpeRMNKHzMYI05EPxOEwldrIgoyhi+PVUJikU43Q9ySK3hA6PjGe8u5YkDKI1l1cEX1waTIPJZPLwVDIVpsCUEDISXDvHPfeman/S/pS+6zf2J10dSN6fRO9NiAdvPIEBdVaWeiAQUA9kZQ2oA/vz+j2tx4+3TmsB/vji4m1iaP1XXe9aVnbv3r06D5fLBdslEyeWvXtXUFDWknHCiZ3jhmD80X5v//o+c7vjHwOo+frhQ/uuXbm57QAM7knZtSezNLcsV7JvsWPREgfIYX5HrbdmyzTGu0it2WPIXh8Ry1gHfQGDVBbQ+Abta31uuUDsFvrWgr/DgusWVUbYWugoW3Nl+LpFQUXD6EJ+MJxjpG9ZZFGz4qn52urZiSZlmrHvcWvrrFQqYYZNoaIJYyiynN82GuQwTSu/7dhObf+2feUC68Ka/TXtVMf+qpqFIIeZ7Dj/Itue/eO6DeQw9DzuvGgmWsFVAIW9fHy53T7/n4Acht5o29DF/jqSczLLsmRoBcg7Hp97zQGSmJJvI2jc/m1ECRP+X4Pnff7n//IvDl/+H+QwsTwdrsbCmLhlanz6EPDwo36v/9Ybz5v+W/fu9t955XnVf+dOwa6Pm496jn7csmvPh83HPMc+bmLxQ0/DMX9gwWGf72207+3c8nm7KmbPedvk+2lQk/vfybzy7c5rztvp45y+f+jCwpS1JRtrN+58sXjl8ldLt2+s3ljiXbuwcN9QtDfrnHkT9txY5myacc43w3p92YHcCda36xhTm9eaBz85pQHA+T+1/oU/y1lx4CBsHOIt/vUcBhxNkePBbefpI+/DfLJAbPvX+v9P3Gpscs3+zy7LUxG/vS7yLQPe6t9izNtli62/32QBpU0hqoYOo4pCCfI9xdJvHS6wosV4WQxiFiYspQVFBhSNw4/WFKEfOg8vvF0WjUQXH37TEaqDpfjErq1ZMFUUmiW68JoVKvnbrJLJLbOFOA6YrXjJ7e8OEcRjiOYOpzKzwMl0syQGg5oOHAEeTh+7CFHbwUQms4xVFJbSqovxs4iq0lo1QDurKDIkddCiNRmUHbaBNrJYgZ9W2sgECewXUYCfVUkr6KA1LGM9i2lmKStYSRntmLaCZckCj6GUNgKsJi0q3bCyqL/8EgwmMpYZTGBi0MEM7G9gmIHBGe1CfbazyKKIIrKYVeNO9vqgllXTWMoy1jsod5z0YjxPmIKBFZeylACL+HEG+eSTxlgMDFKQrlFz4ZVXjJXpC9bQRisMonwBnb62ld8Jc/cz9TAAAAA=", ke = /^(?::root(?:\.[^,\s>+~]+|\[[^\]]+\])*|(?:html|body)\.(?:dark|light)(?:\[[^\]]+\])*|(?:html|body|:root)?\[data-theme=["']?(?:dark|light)["']?\](?:\.[^,\s>+~]+)*)$/, Ae = (e) => !("selectorText" in e) || typeof e.selectorText != "string" ? !1 : e.selectorText.split(",").map((e) => e.trim()).some((e) => ke.test(e)), je = (e = {}) => {
	let t = "eox-elements";
	if (!document.head.querySelector(`style#${t}`)) {
		let n = typeof e?.externalFonts == "boolean", r = typeof globalThis < "u" && globalThis.__EOX_DISABLE_EXTERNAL_FONTS__ === !0, i = typeof document < "u" && !!document.querySelector("meta[name=\"eox-external-fonts\"][content=\"false\"]"), a = n ? e.externalFonts : !r && !i, o = typeof e?.iconFont == "boolean", s = typeof globalThis < "u" && globalThis.__EOX_DISABLE_ICON_FONT__ === !0, c = typeof document < "u" && !!document.querySelector("meta[name=\"eox-icon-font\"][content=\"false\"]"), l = o ? e.iconFont : !s && !c, u = new CSSStyleSheet();
		u.replaceSync(De);
		let d = Array.from(u.cssRules).filter(Ae).map((e) => e.cssText).join(" "), f = document.createElement("style");
		f.setAttribute("id", t), f.innerHTML = `${a ? "\n    @import url(\"https://eox.at/fonts/inter/inter.css\");\n" : ""}${l ? `
    @font-face {
      font-family: "Material Symbols Subset";
      font-style: normal;
      font-weight: 400;
      font-display: block;
      src: url(data:font/woff2;base64,${Oe}) format("woff2");
    }
  ` : ""}
    eox-chart,
    eox-drawtools,
    eox-feedback,
    eox-geosearch,
    eox-itemfilter,
    eox-jsonform,
    eox-layercontrol,
    eox-map,
    eox-stacinfo,
    eox-storytelling,
    eox-timecontrol,
    eox-tour {
      font-family: var(--font);
      font-size: .875rem;
      line-height: 1.5rem;
      letter-spacing: .0313rem;
    }
    ${d}
  `, document.head.appendChild(f);
	}
}, Me = "eox:activity", Ne = (e, t, n, r) => {
	let i = new CustomEvent(Me, {
		bubbles: !0,
		composed: !0,
		detail: {
			element: e.tagName ? e.tagName.toLowerCase() : "",
			action: t,
			payload: n,
			...r === void 0 ? {} : { originalEvent: r }
		}
	});
	return e.dispatchEvent(i), i;
}, Pe = (e, t, n = {}) => {
	let r = typeof Event < "u" && t instanceof Event, i = r ? t.type : t, a = r ? t.detail : n.detail, o = n.bubbles !== void 0 && n.bubbles, s = n.composed !== void 0 && n.composed, c = n.cancelable === void 0 ? r ? t.cancelable : !1 : n.cancelable, l = new CustomEvent(i, {
		detail: a,
		bubbles: o,
		composed: s,
		cancelable: c
	});
	return l.isUser = !!n.activity, e.dispatchEvent(l), n.activity && Ne(e, n.action || i, n.activityPayload === void 0 ? a : n.activityPayload, n.originalEvent), l;
};
// src/style.eox.js
je();
var Fe = `
  ${De}

  header {
    min-block-size: unset;
    padding: unset;
    font-size: .875rem;
    font-weight: bold;
  }
`;
// src/methods/tour/handle-message.js
async function Ie(e, t) {
	let n = e.data;
	if (n && n.tourId === t.id) {
		if (n.type === "EOX_TOUR_HANDOFF") {
			let e = !0;
			t.config?.steps?.length > 0 && !n.forceConfigOverride && (e = !1), e && n.config && (t.config = n.config, await t.updateComplete);
			let r = n.stepIndex === void 0 ? 0 : n.stepIndex;
			n.childStepIndex !== void 0 && (r = n.childStepIndex), r === -1 && t.config?.steps && (r = t.config.steps.length - 1), t.start(r);
		} else if (n.type === "EOX_TOUR_RESUME") {
			let e = n.parentStepIndex ?? n.stepIndex ?? 0;
			t.start(e);
		} else n.type === "EOX_TOUR_DESTROY" && t.driver && t.driver.destroy();
	}
}
// ../../node_modules/driver.js/dist/driver.js.mjs
function Le(e, t, n) {
	Re(e);
	let r = {
		step: t,
		controller: new AbortController(),
		placeholder: n,
		latched: !1
	};
	return e.state.__activation = r, e.state.__lastAnnouncement = void 0, r;
}
function Re(e) {
	let t = e.state.__activation;
	t && (e.state.__activation = void 0, t.waitController?.abort(), t.controller.abort());
}
function I(e, t) {
	return e.state.__activation === t;
}
function ze(e, t, n) {
	e.state.__keepReturnFocus || (e.state.__activeOnDestroyed = document.activeElement), e.state.__keepReturnFocus = n, e.state.activeIndex = t;
}
function Be(e, t) {
	e.state.__transitionCallback = t;
}
function Ve(e) {
	return !!e.state.__transitionCallback;
}
function He(e, t) {
	return e.state.__transitionCallback === t;
}
function Ue(e) {
	let t = !!e.state.__refreshMissed;
	return e.state.__transitionCallback = void 0, t && (e.state.__refreshMissed = !1), t;
}
function We(e) {
	e.state.__refreshMissed = !0;
}
function Ge(e, t) {
	let n = e.state.__activation;
	n && (n.waitController?.abort(), n.waitController = void 0, n.wait = t);
}
function Ke(e) {
	let t = e.state.__activation;
	return t?.wait ? (t.wait = void 0, t.waitController?.abort(), t.waitController = void 0, !0) : !1;
}
function L(e) {
	return !!e.state.__activation?.wait;
}
function qe(e, t) {
	e.state.__pendingWaitCancel = t;
}
function Je(e) {
	return !!e.state.__pendingWaitCancel;
}
function Ye(e) {
	let t = e.state.__pendingWaitCancel;
	t && (qe(e), t());
}
function Xe(e) {
	let t = e.state.__activation;
	return t?.placeholder && {
		...t.placeholder,
		step: t.step
	};
}
function R(e) {
	return Xe(e)?.step ?? e.state.__activeStep;
}
function Ze(e) {
	let t = e.state.__activation;
	return t?.placeholder ? (t.placeholder = void 0, !0) : !1;
}
function Qe(e, t) {
	e.settling = t;
}
function $e(e, t) {
	return !I(e, t) || t.latched ? !1 : (t.latched = !0, !0);
}
function et(e) {
	e.done = !0;
}
function tt(e, t) {
	!I(e, t) || Je(e) || (t.latched = !1, t.recheck?.());
}
function nt(e, t) {
	return t.latched || Je(e);
}
function rt(e, t) {
	return !!t.settling || nt(e, t);
}
function it(e, t) {
	let n = e.state.__activation;
	return n?.step === t && !!n.done;
}
function z(e, t, n) {
	return t?.[n] ?? e.config[n];
}
function at(e) {
	return !!z(e, e.state.activeStep, "allowPageInteraction");
}
function ot(e, t) {
	if (t.advanceOn !== void 0) return t.advanceOn || void 0;
	if (t.advanceOnClick !== void 0) return t.advanceOnClick ? "click" : void 0;
	let n = e.config.advanceOn;
	return n === void 0 ? e.config.advanceOnClick ? "click" : void 0 : n || void 0;
}
function st(e, t) {
	return t.advanceOn === void 0 ? t.advanceOnClick ?? (e.config.advanceOn === void 0 && !!e.config.advanceOnClick) : !1;
}
function ct(e) {
	return e ? typeof e == "string" || Array.isArray(e) ? { types: [e].flat() } : {
		types: [e.event].flat(),
		when: e.when,
		strict: e.strict
	} : { types: [] };
}
var B = ["press0", "click"], lt = {
	click: B,
	dblclick: [...B, "dblclick"],
	mousedown: B,
	mouseup: B,
	pointerdown: B,
	pointerup: B,
	contextmenu: [
		"press2",
		"contextmenu",
		"auxclick"
	],
	auxclick: [
		"press1",
		"press2",
		"auxclick"
	]
};
function ut(e) {
	return e in lt;
}
function dt(e, t = {}) {
	e.config = {
		animate: !0,
		duration: 400,
		allowClose: !0,
		allowScroll: !0,
		overlayClickBehavior: "close",
		overlayOpacity: .7,
		smoothScroll: !1,
		disableActiveInteraction: !1,
		advanceOnClick: !1,
		skipMissingElement: !1,
		waitForElement: 0,
		showProgress: !1,
		stagePadding: 10,
		stageRadius: 5,
		popoverOffset: 10,
		showButtons: [
			"next",
			"previous",
			"close"
		],
		disableButtons: [],
		overlayColor: "#000",
		...t
	};
}
function V(e, t, n) {
	let r = t || e.state;
	return {
		config: e.config,
		state: r,
		driver: e.driver,
		index: r.activeIndex,
		...n ? { reason: n } : {}
	};
}
function ft(e, t, n) {
	let r = {
		tour: n,
		ui: t,
		config: {},
		state: {},
		consumed: /* @__PURE__ */ new WeakSet()
	};
	return dt(r, e), Object.assign(r.tour, t.controls?.(r)), r;
}
var pt = [
	"pointerdown",
	"mousedown",
	"pointerup",
	"mouseup",
	"click"
], mt = /* @__PURE__ */ new WeakMap();
function ht(e, t, n) {
	gt(e);
	let r = (r) => {
		let i = r.target;
		e.contains(i) && ((!n || n(i)) && (r.preventDefault(), r.stopPropagation(), r.stopImmediatePropagation()), r.type === "click" && t?.(r));
	};
	for (let e of pt) document.addEventListener(e, r, !0);
	mt.set(e, r);
}
function gt(e) {
	let t = mt.get(e);
	if (t) {
		for (let e of pt) document.removeEventListener(e, t, !0);
		mt.delete(e);
	}
}
function H(e) {
	return typeof e == "function" ? e() : typeof e == "string" ? document.querySelector(e) : e;
}
var _t = "driver-dummy-element";
function U(e) {
	return !e || e.id === "driver-dummy-element";
}
var W = "driver-allowed-element", vt = "driver-active-element-raised", yt = "driver-page-interactive";
function bt(e) {
	return !!e.closest(`.${W}`);
}
function xt(e) {
	let t = window.getComputedStyle(e);
	return [
		t.overflow,
		t.overflowX,
		t.overflowY
	].some((e) => e === "auto" || e === "scroll");
}
function St(e, t, n, r) {
	return (e /= r / 2) < 1 ? n / 2 * e * e + t : -n / 2 * (--e * (e - 2) - 1) + t;
}
var Ct = "a[href], area[href], button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), select:not([disabled]), textarea:not([disabled]), summary, audio[controls], video[controls], [contenteditable]:not([contenteditable=\"false\"]), [tabindex]:not([tabindex=\"-1\"]):not([disabled])";
function wt(e) {
	return e.flatMap((e) => {
		let t = e.matches(Ct), n = Array.from(e.querySelectorAll(Ct));
		return [...t ? [e] : [], ...n];
	});
}
function Tt(e) {
	return getComputedStyle(e).pointerEvents !== "none" && Lt(e);
}
function Et(e) {
	return wt(e).filter(Tt);
}
function Dt(e, t, n) {
	if (!e || kt(e)) return;
	let r = e.offsetHeight > window.innerHeight;
	e.scrollIntoView({
		behavior: !t || Ot(e) ? "auto" : "smooth",
		inline: n?.inline ?? "center",
		block: n?.block ?? (r ? "start" : "center")
	});
}
function Ot(e) {
	if (!e || !e.parentElement) return;
	let t = e.parentElement;
	return t.scrollHeight > t.clientHeight;
}
function kt(e) {
	let t = e.getBoundingClientRect();
	return t.top >= 0 && t.left >= 0 && t.bottom <= (window.innerHeight || document.documentElement.clientHeight) && t.right <= (window.innerWidth || document.documentElement.clientWidth) && !It(e, t);
}
function At(e) {
	let t = e.assignedSlot ?? e.parentElement;
	if (t) return t;
	let n = e.parentNode;
	return n instanceof ShadowRoot ? n.host : null;
}
function jt(e, t) {
	try {
		return e.matches(t);
	} catch {
		return !1;
	}
}
function Mt(e) {
	return /paint|strict|content/.test(e.contain || "");
}
function Nt(e, t) {
	return t !== "absolute" && t !== "fixed" || (e.transform || "none") !== "none" || (e.perspective || "none") !== "none" || (e.filter || "none") !== "none" || /layout|paint|strict|content/.test(e.contain || "") || /transform|perspective|filter/.test(e.willChange || "") || t === "absolute" && e.position !== "static";
}
var Pt = (e) => !!e && e !== "visible", Ft = (e, t, n) => Math.min(Math.max(e, t), n);
function G(e) {
	let { left: t, top: n, right: r, bottom: i } = e.getBoundingClientRect(), a = getComputedStyle(e).position;
	for (let o = At(e); o && o !== document.body && o !== document.documentElement; o = At(o)) {
		let e = getComputedStyle(o);
		if (!Nt(e, a)) continue;
		let s = Mt(e), c = (e.overflow || "").split(" "), l = s || Pt(e.overflowX) || Pt(c[0]), u = s || Pt(e.overflowY) || Pt(c[1] ?? c[0]);
		if (l || u) {
			let e = o.getBoundingClientRect(), a = e.left + o.clientLeft, s = e.top + o.clientTop, c = a + (o.clientWidth || e.width), d = s + (o.clientHeight || e.height);
			l && (t = Ft(t, a, c), r = Ft(r, a, c)), u && (n = Ft(n, s, d), i = Ft(i, s, d));
		}
		if (jt(o, ":modal, :popover-open")) break;
		a = e.position;
	}
	return new DOMRect(t, n, r - t, i - n);
}
function It(e, t) {
	let n = G(e);
	return n.width < t.width || n.height < t.height;
}
function Lt(e) {
	return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length);
}
var Rt = /* @__PURE__ */ new WeakSet();
function zt(e) {
	let t = e.closest("dialog[open]");
	if (!t) return document.body;
	if (!("showPopover" in t)) return t;
	let n = t.querySelector(":scope > .driver-layer");
	return n || (n = document.createElement("div"), n.className = "driver-layer", n.setAttribute("popover", "manual"), t.appendChild(n)), Rt.has(t) || (Rt.add(t), t.addEventListener("close", () => {
		t.querySelector(":scope > .driver-layer:popover-open")?.hidePopover();
	})), n.matches(":popover-open") || n.showPopover(), n;
}
function Bt(e) {
	e?.classList.contains("driver-layer") && !e.childElementCount && e.remove();
}
function Vt(e) {
	let t = e.parentElement;
	e.remove(), Bt(t);
}
function Ht(e, t, n = !1) {
	n && t !== document.body ? t.prepend(e) : t.appendChild(e);
}
function Ut(e, t, n = !1) {
	let r = zt(t), i = e.parentElement;
	return i !== r && (Ht(e, r, n), Bt(i), !0);
}
function Wt(e) {
	return e instanceof HTMLElement ? e.isContentEditable || !!e.closest("input, textarea, select, [role=combobox], [role=grid], [role=listbox], [role=menu], [role=menubar], [role=radiogroup], [role=slider], [role=spinbutton], [role=tablist], [role=textbox], [role=tree], [role=treegrid]") : !1;
}
var Gt = 2 ** 31 - 1;
function Kt(e) {
	return e > Gt;
}
function qt(e, t, n, r, i, a, o) {
	let s;
	if (e === "start") s = t - a;
	else if (e === "end") s = t - r + n + a;
	else if (e === "center") s = t + n / 2 - r / 2;
	else return 0;
	return Math.max(Math.min(s, i - r - o), o);
}
function Jt(e, t, n) {
	let { align: r, side: i } = n, a = n.centered ? "over" : i, o = n.padding, { style: s, classList: c } = e.wrapper, { width: l, height: u } = e.wrapper.getBoundingClientRect(), d = l + n.offset, f = u + n.offset, p = e.arrow.getBoundingClientRect(), m = G(t), h = m.top - f, g = h >= 0, _ = window.innerHeight - (m.bottom + f), v = _ >= 0, y = m.left - d, b = y >= 0, ee = window.innerWidth - (m.right + d), x = ee >= 0, S = p.width, C = () => qt(r, m.top, m.height, u, window.innerHeight, o, S), te = () => qt(r, m.left, m.width, l, window.innerWidth, o, S), ne = !g && !v && !b && !x, w = a;
	a === "top" && g ? x = b = v = !1 : a === "bottom" && v ? x = b = g = !1 : a === "left" && b ? x = g = v = !1 : a === "right" && x && (b = g = v = !1);
	let T = (e, t) => {
		s[e] = t === void 0 ? "auto" : `${t}px`;
	}, re = window.innerWidth / 2 - l / 2, E = window.innerWidth - l - S, D = window.innerHeight - u - S;
	a === "over" ? (T("left", re), T("right"), T("top", window.innerHeight / 2 - u / 2), T("bottom")) : ne ? (T("left", re), T("right"), T("bottom", 10), T("top")) : b ? (T("left", Math.min(y, E)), T("top", C()), T("bottom"), T("right"), w = "left") : x ? (T("right", Math.min(ee, E)), T("top", C()), T("bottom"), T("left"), w = "right") : g ? (T("top", Math.min(h, D)), T("left", te()), T("bottom"), T("right"), w = "top") : v && (T("left", te()), T("bottom", Math.min(_, D)), T("top"), T("right"), w = "bottom"), Qt(e, ne ? "over" : w, r, m);
	let O = `driver-popover-side-${w}`, k = `driver-popover-align-${r}`;
	[...c].filter((e) => e.startsWith("driver-popover-side-") || e.startsWith("driver-popover-align-")).filter((e) => e !== O && e !== k).forEach((e) => c.remove(e)), c.contains(O) || c.add(O), c.contains(k) || c.add(k), n.onPositioned?.();
}
function Yt(e, t, n, r, i, a = 10) {
	let o = r - n;
	return e <= n && t >= r ? i === "start" ? 15 + a / 2 : i === "end" ? o - 15 - a / 2 : o / 2 : (Math.min(Math.max(e, n), r) + Math.min(Math.max(t, n), r)) / 2 - n;
}
function Xt(e, t, n = 10) {
	let r = t - 15 - n;
	if (r < 15) return Math.max(0, (t - n) / 2);
	let i = e - n / 2;
	return Math.min(Math.max(i, 15), r);
}
function Zt(e, t, n) {
	return e === "left" || e === "right" ? t.bottom > n.top && t.top < n.bottom ? e : t.bottom <= n.top ? "bottom" : "top" : t.right > n.left && t.left < n.right ? e : t.right <= n.left ? "right" : "left";
}
function Qt(e, t, n, r) {
	let i = e.arrow;
	if (i.className = "driver-popover-arrow", i.style.top = "", i.style.right = "", i.style.bottom = "", i.style.left = "", t === "over") {
		i.classList.add("driver-popover-arrow-none");
		return;
	}
	let a = e.wrapper.getBoundingClientRect(), o = i.getBoundingClientRect().width || 10, s = Zt(t, r, a);
	if (i.classList.add(`driver-popover-arrow-side-${s}`), s === "left" || s === "right") {
		let e = Yt(r.top, r.bottom, a.top, a.bottom, n, o);
		i.style.top = `${Xt(e, a.height, o)}px`;
	} else {
		let e = Yt(r.left, r.right, a.left, a.right, n, o);
		i.style.left = `${Xt(e, a.width, o)}px`;
	}
}
function $t(e) {
	e && (e.wrapper.style.display = "none");
}
var en = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new WeakMap();
function K(e, t) {
	tn.get(e) !== t && (e.innerHTML = t, tn.set(e, t));
}
function q(e, t) {
	e.style.display = t ? "" : "none";
}
var nn = /* @__PURE__ */ new WeakSet();
function rn(e) {
	e?.setAttribute("tabindex", "-1"), e?.focus();
}
function J(e, t) {
	let n = e.closest(".driver-popover");
	t && document.activeElement === e && (rn(n), nn.add(e)), e.disabled = t, e.classList.toggle(on, t), !t && nn.delete(e) && n && document.activeElement === n && e.focus();
}
var an = "driver-popover-instruction-text", on = "driver-popover-btn-disabled";
function sn(e, t, n) {
	let r = (e.getAttribute("aria-describedby") || "").split(/\s+/).filter((e) => e && e !== t);
	n && r.push(t), e.setAttribute("aria-describedby", r.join(" "));
}
function cn(e, t) {
	let n = Y("div", t), r = e.footer.parentNode === e.wrapper ? e.footer : null;
	return e.wrapper.insertBefore(n, r), n;
}
function ln(e) {
	let t = cn(e, "driver-popover-instruction"), n = Y("span", "driver-popover-instruction-indicator");
	n.setAttribute("aria-hidden", "true"), t.append(Y("span", an, an), n), e.instruction = t, e.instructionIndicator = n;
}
function un(e, t) {
	let n = !!t.isGated;
	(n || t.instruction) && !e.instruction && ln(e);
	let { instruction: r, instructionIndicator: i, wrapper: a, nextButton: o } = e;
	if (!r || !i) return;
	let s = t.instruction || "";
	a.classList.toggle("driver-popover-has-instruction", n), a.classList.toggle("driver-popover-instruction-done", n && !!t.isDone), sn(a, an, !!s);
	let c = r.querySelector(`:scope > .${an}`);
	c && s && K(c, s), q(r, !!s), n ? (o.setAttribute("aria-disabled", "true"), o.classList.add(on)) : o.removeAttribute("aria-disabled");
}
function dn(e, t) {
	t.feedback && !e.feedback && (e.feedback = cn(e, "driver-popover-feedback")), e.feedback && (K(e.feedback, t.feedback || ""), q(e.feedback, !!t.feedback));
}
function fn(e, t) {
	let { title: n, description: r, showButtons: i, disableButtons: a, showProgress: o, nextBtnText: s, prevBtnText: c, progressText: l } = t;
	K(e.nextButton, s), K(e.previousButton, c), K(e.progress, l), e.closeButton.setAttribute("aria-label", t.closeBtnLabel), e.nextButton.classList.toggle("driver-popover-done-btn", !!t.doneButton), n && K(e.title, n), q(e.title, !!n), r && K(e.description, r), q(e.description, !!r);
	let u = i.includes("next") || i.includes("previous") || o;
	q(e.closeButton, i.includes("close")), q(e.footer, u), q(e.progress, o), q(e.nextButton, i.includes("next")), q(e.previousButton, i.includes("previous")), J(e.nextButton, a.includes("next")), J(e.previousButton, a.includes("previous")), J(e.closeButton, a.includes("close")), un(e, t), dn(e, t);
	let d = e.wrapper;
	d.classList.remove(...en.get(d) || []);
	let f = (t.popoverClass || "").split(/\s+/).filter(Boolean);
	d.classList.add(...f), en.set(d, f);
}
function pn(e, t) {
	if (e.disabled) return !0;
	for (let n = e; n && n !== t; n = n.parentElement) if (n.style?.display === "none") return !0;
	return !1;
}
function mn(e, t, n) {
	let r = document.activeElement, i = !!r && e.wrapper.contains(r) && r !== e.wrapper;
	fn(e, n), i && (!r.isConnected || pn(r, e.wrapper)) && (e.wrapper.setAttribute("tabindex", "-1"), e.wrapper.focus()), Jt(e, t, n.position), yn(e, t, n.position);
}
function hn(e, t) {
	let n = bn();
	zt(e).appendChild(n.wrapper);
	let r = n.wrapper;
	return r.className = "driver-popover", fn(n, t), r.style.display = "block", r.style.left = "", r.style.top = "", r.style.bottom = "", r.style.right = "", r.id = "driver-popover-content", r.setAttribute("role", "dialog"), r.setAttribute("aria-labelledby", "driver-popover-title"), n.arrow.className = "driver-popover-arrow", ht(n.wrapper, (e) => {
		let n = e.target instanceof Element ? e.target : e.target?.parentElement;
		if (n) {
			if (n.closest(".driver-popover-next-btn")) return t.onNextClick?.();
			if (n.closest(".driver-popover-prev-btn")) return t.onPrevClick?.();
			if (n.closest(".driver-popover-close-btn")) return t.onCloseClick?.();
		}
	}, (e) => n.description.contains(e) || n.title.contains(e) ? !1 : !!e.closest(".driver-popover-prev-btn, .driver-popover-next-btn, .driver-popover-close-btn")), t.onRender?.(n), Jt(n, e, t.position), yn(n, e, t.position), t.scrollIntoView !== !1 && Dt(r, t.smoothScroll, {
		block: "nearest",
		inline: "nearest"
	}), t.keepFocus || gn(n), n;
}
function gn(e) {
	let { nextButton: t, wrapper: n } = e;
	t.isConnected && t.style.display !== "none" && !t.disabled && !t.hasAttribute("aria-disabled") && t.focus(), document.activeElement !== t && rn(n);
}
var _n = /* @__PURE__ */ new WeakMap(), vn = /* @__PURE__ */ new WeakSet();
function yn(e, t, n) {
	_n.set(e, {
		anchor: t,
		position: n
	}), e.wrapper.querySelectorAll("img").forEach((t) => {
		if (t.complete || vn.has(t)) return;
		vn.add(t);
		let n = () => {
			vn.delete(t);
			let n = _n.get(e);
			n && e.wrapper.isConnected && Jt(e, n.anchor, n.position);
		};
		t.addEventListener("load", n, { once: !0 }), t.addEventListener("error", n, { once: !0 });
	});
}
function Y(e, t, n) {
	let r = document.createElement(e);
	return n && (r.id = n), r instanceof HTMLButtonElement && (r.type = "button"), r.className = t, r;
}
function bn() {
	let e = Y("div", "driver-popover");
	e.setAttribute("aria-describedby", "driver-popover-description");
	let t = Y("div", "driver-popover-arrow"), n = Y("div", "driver-popover-title", "driver-popover-title");
	n.style.display = "none", n.innerText = "Popover Title";
	let r = Y("div", "driver-popover-description", "driver-popover-description");
	r.style.display = "none", r.innerText = "Popover description is here";
	let i = Y("button", "driver-popover-close-btn");
	i.innerHTML = "&times;";
	let a = Y("div", "driver-popover-footer"), o = Y("span", "driver-popover-progress-text"), s = Y("span", "driver-popover-navigation-btns"), c = Y("button", "driver-popover-prev-btn driver-popover-footer-btn");
	c.innerHTML = "Previous";
	let l = Y("button", "driver-popover-next-btn driver-popover-footer-btn");
	return l.innerHTML = "Next", s.append(c, l), a.append(o, s), e.append(i, t, n, r, a), {
		wrapper: e,
		arrow: t,
		title: n,
		description: r,
		footer: a,
		previousButton: c,
		nextButton: l,
		closeButton: i,
		footerButtons: s,
		progress: o
	};
}
function xn(e) {
	e && (gt(e.wrapper), Vt(e.wrapper));
}
var Sn = "http://www.w3.org/2000/svg";
function Cn() {
	return `0 0 ${window.innerWidth} ${window.innerHeight}`;
}
function wn(e, t, n, r) {
	let i = document.createElementNS(Sn, "svg");
	i.setAttribute("class", e), i.setAttribute("viewBox", Cn()), i.setAttribute("preserveAspectRatio", "xMinYMin slice"), i.style.fillRule = "evenodd";
	let a = document.createElementNS(Sn, "path");
	return a.setAttribute("d", t), a.style.fill = n, a.style.opacity = `${r}`, a.style.pointerEvents = "auto", i.appendChild(a), i;
}
function Tn(e, t) {
	let n = e.width + t.padding * 2, r = e.height + t.padding * 2, i = Math.min(t.radius, n / 2, r / 2);
	return {
		x: e.x - t.padding,
		y: e.y - t.padding,
		width: n,
		height: r,
		radius: Math.floor(Math.max(i, 0))
	};
}
function En(e, t) {
	let n = window.innerWidth, r = window.innerHeight, i = Tn(e, t), a = i.radius, o = i.x + a, s = i.y, c = i.width - a * 2, l = i.height - a * 2;
	return `M${n},0L0,0L0,${r}L${n},${r}L${n},0Z
    M${o},${s} h${c} a${a},${a} 0 0 1 ${a},${a} v${l} a${a},${a} 0 0 1 -${a},${a} h-${c} a${a},${a} 0 0 1 -${a},-${a} v-${l} a${a},${a} 0 0 1 ${a},-${a} z`;
}
function Dn(e, t, n) {
	return t > e.x && t < e.x + e.width && n > e.y && n < e.y + e.height;
}
function On(e, t) {
	let n = (e, n) => t.some((t) => Dn(t, e, n)), r = (n, r) => [...new Set([e, ...t].flatMap((e) => [e[n], e[n] + e[r]]))].sort((e, t) => e - t), i = r("x", "width"), a = r("y", "height"), o = "";
	i.forEach((t, r) => {
		a.forEach((s, c) => {
			let l = i[r + 1] - t, u = a[c + 1] - s, d = t + l / 2, f = s + u / 2;
			n(d, f) && !Dn(e, d, f) && (o += `M${t},${s}h${l}v${u}h-${l}z`);
		});
	});
	let s = e.radius;
	for (let t of [0, 1]) for (let r of [0, 1]) {
		let i = e.x + t * e.width, a = e.y + r * e.height, c = t ? -s : s, l = r ? -s : s;
		s && n(i + c / 2, a + l / 2) && (o += `M${i},${a}h${c}a${s},${s} 0 0 ${t ^ r} ${-c},${l}z`);
	}
	return o;
}
function kn(e, t, n, r, i) {
	let a = e.state.__activeStagePosition, o = a || G(r), s = G(i);
	a = {
		x: St(t, o.x, s.x - o.x, n),
		y: St(t, o.y, s.y - o.y, n),
		width: St(t, o.width, s.width - o.width, n),
		height: St(t, o.height, s.height - o.height, n)
	}, In(e, a, i), e.state.__activeStagePosition = a;
}
function An(e, t) {
	if (!t) return;
	let n = G(t), r = {
		x: n.x,
		y: n.y,
		width: n.width,
		height: n.height
	};
	e.state.__activeStagePosition = r, In(e, r, t);
}
function jn(e) {
	let t = e.state.__activeStagePosition, n = e.state.__overlaySvg;
	!t || !n || n.setAttribute("viewBox", Cn());
}
function Mn(e, t, n) {
	let r = zn(e, t);
	return Ht(r, zt(n), !0), ht(r, (t) => {
		t.target.tagName === "path" && e.tour.overlayClick();
	}), e.state.__overlaySvg = r, r;
}
function Nn(e) {
	e.style.animation = "none";
}
function Pn(e, t) {
	Ut(e, t, !0) && Nn(e);
}
function Fn(e, t) {
	let n = e.closest("dialog");
	return n ? On(t, Array.from(n.querySelectorAll(".driver-allowed-element")).map((e) => e.getBoundingClientRect())) : "";
}
function In(e, t, n) {
	let r = e.state.__overlaySvg ?? Mn(e, t, n);
	Pn(r, n);
	let i = r.firstElementChild;
	if (i?.tagName !== "path") return;
	let a = Rn(e), o = En(t, a) + Fn(r, Tn(t, a));
	i.getAttribute("d") !== o && i.setAttribute("d", o);
}
function Ln(e, t = !1) {
	let n = e.state.__activeStagePosition, r = e.state.activeElement, i = e.state.__overlaySvg;
	n && r && i && (t || i.closest("dialog")) && In(e, n, r);
}
function Rn(e) {
	let t = e.state.activeElement;
	return t && (U(t) || bt(t)) ? {
		padding: 0,
		radius: 0
	} : {
		padding: e.config.stagePadding || 0,
		radius: e.config.stageRadius || 0
	};
}
function zn(e, t) {
	let n = wn("driver-overlay driver-overlay-animated", En(t, Rn(e)), e.config.overlayColor || "rgb(0,0,0)", `${e.config.overlayOpacity}`);
	return n.setAttribute("version", "1.1"), n.style.cssText += "clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;z-index:10000;position:fixed;top:0;left:0;width:100%;height:100%", n.firstElementChild.style.cursor = "auto", n;
}
function Bn(e) {
	let t = e.state.__overlaySvg;
	t && (gt(t), Vt(t));
}
function Vn(e, t) {
	return z(e, t, "allowedElements");
}
function Hn(e) {
	return e ? typeof e == "function" ? Array.from(e() || []) : (Array.isArray(e) ? e : [e]).flatMap((e) => typeof e == "string" ? Array.from(document.querySelectorAll(e)) : e ? [e] : []) : [];
}
function Un(e, t, n) {
	let r = Vn(e, t);
	if (!r) return;
	let i = /* @__PURE__ */ new Set(), a, o = () => {
		if (n.aborted) return;
		let t = new Set(Hn(r));
		i.forEach((e) => {
			!t.has(e) && e.classList.contains("driver-allowed-element") && e.classList.remove(W);
		}), t.forEach((e) => {
			e.classList.contains("driver-allowed-element") || e.classList.add(W);
		}), i = t;
		let a = e.state.activeElement, o = !!a && !U(a) && bt(a);
		a && o !== a.classList.contains("driver-active-element-raised") && (a.classList.toggle(vt, o), Ln(e, !0));
	}, s = () => {
		a === void 0 && (a = window.requestAnimationFrame(() => {
			a = void 0, o(), Ln(e);
		}));
	}, c = new MutationObserver((e) => {
		let t = !1;
		e.forEach((e) => {
			let n = e.target;
			n.closest?.(".driver-layer, .driver-overlay, .driver-popover") || (t = !0, e.attributeName === "class" && i.has(n) && !n.classList.contains("driver-allowed-element") && n.classList.add(W));
		}), t && s();
	}), l = typeof r == "function" || [r].flat().some((e) => typeof e == "string");
	o(), c.observe(document.body, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		...l ? {} : { attributeFilter: ["class"] }
	}), e.state.__syncAllowedElements = o, n.addEventListener("abort", () => {
		c.disconnect(), a !== void 0 && window.cancelAnimationFrame(a), i.forEach((e) => e.classList.remove(W)), e.state.__syncAllowedElements === o && (e.state.__syncAllowedElements = void 0);
	});
}
function Wn(e, t, n) {
	let r = document.activeElement;
	if (!r || r === document.body) return !1;
	let i = z(e, n, "disableActiveInteraction") !== !0;
	return !U(t) && i && t.contains(r) ? !0 : Hn(Vn(e, n)).some((e) => e.contains(r));
}
function Gn(e) {
	if (e.state.__liveRegion) return;
	let t = document.createElement("div");
	t.className = "driver-live-region", t.setAttribute("aria-live", "polite"), t.setAttribute("aria-atomic", "true"), t.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0", document.body.appendChild(t), e.state.__liveRegion = t;
}
function Kn(e, t) {
	let n = e.state.__liveRegion, r = t.trim();
	!n || !r || e.state.__lastAnnouncement === r || (e.state.__lastAnnouncement = r, n.textContent = r);
}
function qn(e) {
	e.state.__liveRegion?.remove();
}
function Jn(e, t) {
	return !z(e, t, "skipMissingElement") || !t.element ? !1 : !H(t.element);
}
function Yn(e, t, n) {
	let r = e.config.steps || [];
	for (let i = t; i >= 0 && i < r.length; i += n) if (!Jn(e, r[i])) return i;
}
function X(e, t) {
	let n = e.state.activeIndex;
	return n !== void 0 && Yn(e, n + t, t) === void 0;
}
function Xn(e, t) {
	let n = X(e, 1), r = t?.popover?.onDoneClick || e.config.onDoneClick;
	return n && r ? r : t?.popover?.onNextClick || e.config.onNextClick;
}
function Zn(e, t) {
	return t?.popover?.onPrevClick || e.config.onPrevClick;
}
function Qn(e, t) {
	return t?.popover?.onCloseClick || e.config.onCloseClick;
}
function $n(e, t, n) {
	let r = (e.config.steps || []).length;
	return t.replace("{{current}}", `${n + 1}`).replace("{{total}}", `${r}`);
}
var er = [
	"next",
	"previous",
	"close"
];
function tr(e, t) {
	return {
		index: t,
		hasNext: Yn(e, t + 1, 1) !== void 0,
		hasPrevious: Yn(e, t - 1, -1) !== void 0
	};
}
function nr(e, t = {}, n) {
	let r = e.config, i = t.showButtons || r.showButtons, a = r.progressText || "{{current}} of {{total}}", o = {
		showProgress: t.showProgress ?? r.showProgress ?? !1,
		prevBtnText: t.prevBtnText ?? (r.prevBtnText || "Previous"),
		closeBtnLabel: t.closeBtnLabel ?? (r.closeBtnLabel || "Close"),
		popoverClass: t.popoverClass || r.popoverClass || ""
	};
	return n ? {
		...o,
		showButtons: er.filter((e) => (e !== "close" || r.allowClose) && (!i || i.includes(e))),
		disableButtons: [...r.disableButtons || [], ...n.hasPrevious ? [] : ["previous"]],
		progressText: $n(e, t.progressText || a, n.index),
		nextBtnText: n.hasNext ? t.nextBtnText ?? (r.nextBtnText || "Next") : t.doneBtnText || r.doneBtnText || "Done"
	} : {
		...o,
		showButtons: i || [],
		disableButtons: t.disableButtons || r.disableButtons || [],
		progressText: t.progressText ?? a,
		nextBtnText: t.nextBtnText ?? (r.nextBtnText || "Next")
	};
}
function rr(e, t) {
	let n = (e.config.steps || [])[t], r = n.popover || {}, i = tr(e, t), a = nr(e, r, i);
	return {
		...n,
		popover: {
			showButtons: a.showButtons,
			nextBtnText: i.hasNext ? void 0 : a.nextBtnText,
			disableButtons: a.disableButtons,
			showProgress: a.showProgress,
			onNextClick: r.onNextClick || e.config.onNextClick || e.tour.moveNext,
			onPrevClick: Zn(e, n) || e.tour.movePrevious,
			onCloseClick: Qn(e, n) || e.tour.close,
			...r,
			progressText: a.progressText
		}
	};
}
function Z(e) {
	return !!e?.popover?.instruction && !ar(e);
}
var ir = /* @__PURE__ */ new WeakSet();
function ar(e) {
	return !!e && ir.has(e);
}
function or(e) {
	return ir.add(e), e;
}
function sr(e, t, n) {
	let r = e.config.stagePadding || 0;
	return {
		side: n.popover?.side || "bottom",
		align: n.popover?.align || "start",
		offset: r + (e.config.popoverOffset || 0),
		padding: r,
		centered: U(t),
		onPositioned: () => {
			let t = n.popover?.onPopoverPositioned || e.config.onPopoverPositioned;
			t && e.state.popover && t(e.state.popover, V(e));
		}
	};
}
function cr(e, t) {
	let n = e.state.__activation;
	return n?.popoverPatch && n.step === t ? n.popoverPatch : void 0;
}
function lr(e, t) {
	let n = cr(e, t), r = {
		...t.popover,
		...n
	}, i = nr(e, r);
	return n?.popoverClass !== void 0 && (i.popoverClass = n.popoverClass), n?.progressText !== void 0 && (i.progressText = $n(e, n.progressText, e.state.activeIndex ?? 0)), {
		popover: r,
		options: i
	};
}
function ur(e, t) {
	let { showButtons: n, disableButtons: r } = t ? lr(e, t).options : nr(e);
	return {
		showButtons: n,
		disableButtons: r
	};
}
function dr(e, t, n) {
	let { popover: r, options: i } = lr(e, n), a = e.state.__activation, o = Z(n);
	return {
		...i,
		title: r.title,
		description: r.description,
		isGated: o,
		isDone: o && it(e, n),
		instruction: o || ar(n) ? r.instruction : void 0,
		feedback: a?.step === n ? a.feedback : void 0,
		doneButton: X(e, 1),
		smoothScroll: e.config.smoothScroll,
		scrollIntoView: z(e, n, "scrollIntoView"),
		onNextClick: e.tour.pressNext,
		onPrevClick: e.tour.previous,
		onCloseClick: () => {
			e.state.__destroyReason = "close";
			let r = Qn(e, n);
			return r ? r(e.state.activeElement ?? t, n, V(e)) : e.tour.requestClose();
		},
		onRender: (t) => {
			e.state.popover = t, (r.onPopoverRender || e.config.onPopoverRender)?.(t, V(e));
		},
		position: sr(e, t, n)
	};
}
function fr(e, t, n) {
	let r = !U(t) && z(e, n, "disableActiveInteraction") !== !0;
	if (z(e, n, "focus") === "element" && r) return Et([t])[0];
}
function pr(e, t, n) {
	Wn(e, t, n) || fr(e, t, n)?.focus({ preventScroll: !0 });
}
function mr(e, t, n) {
	xn(e.state.popover);
	let r = Wn(e, t, n) || z(e, n, "focus") === "none" || !!fr(e, t, n), i = hn(t, {
		...dr(e, t, n),
		keepFocus: r
	});
	gr(e), r && Kn(e, hr(i).filter(Boolean).join(". "));
}
function hr(e) {
	return [
		e.title,
		e.description,
		e.instruction
	].map((e) => !e || e.style.display === "none" ? "" : e.textContent || "");
}
function gr(e) {
	L(e) && yr(e);
}
function _r(e, t, n) {
	let r = e.state.popover;
	r && (mn(r, t, dr(e, t, n)), gr(e));
}
function vr(e, t, n) {
	let r = e.state.popover;
	r && Jt(r, t, sr(e, t, n));
}
function yr(e) {
	let t = e.state.popover;
	!t || t.wrapper.style.display === "none" || (t.wrapper.classList.add("driver-popover-waiting"), t.wrapper.setAttribute("aria-busy", "true"), J(t.nextButton, !0), J(t.previousButton, !0));
}
function br(e, t, n) {
	let r = e.state.popover;
	!r || r.wrapper.style.display === "none" || (r.wrapper.classList.remove("driver-popover-waiting"), r.wrapper.removeAttribute("aria-busy"), t && n && _r(e, t, n));
}
function xr(e, t) {
	if (!$e(e, t)) return;
	let n = z(e, t.step, "advanceDelay") ?? 0;
	if (n <= 0) {
		e.tour.next(), tt(e, t);
		return;
	}
	et(t), e.tour.refreshPopover(), Z(t.step) && e.ui.announce(e, t.step.popover?.doneBtnText || e.config.doneBtnText || "Done");
	let r = window.setTimeout(() => {
		I(e, t) && (e.tour.next(), tt(e, t));
	}, n);
	t.controller.signal.addEventListener("abort", () => window.clearTimeout(r));
}
function Sr(e) {
	let t = Xe(e);
	return {
		element: t?.element ?? e.state.activeElement,
		step: t?.step ?? e.state.activeStep
	};
}
function Cr(e, t) {
	Ge(e, t), e.ui.showWaiting(e);
}
function wr(e, t, n, r) {
	let i = e.state.__activation, a = z(e, t, "onWaitingForElement");
	if (!a || !i?.wait) return;
	i.waitController?.abort();
	let o = new AbortController();
	i.waitController = o, a(r, t, {
		...V(e),
		index: n,
		signal: o.signal
	});
}
function Tr(e) {
	let t = Sr(e);
	Ke(e) && e.ui.hideWaiting(e, t.element, t.step);
}
function Er(e, t, n, r) {
	let i = e.state.__activation, a, o = () => {
		l.disconnect(), window.clearTimeout(u), a !== void 0 && window.cancelAnimationFrame(a);
	}, s = (t) => {
		o(), qe(e), r(t), i && tt(e, i);
	}, c = () => {
		a = void 0, H(t.element) && s(!0);
	}, l = new MutationObserver(() => {
		a ??= window.requestAnimationFrame(c);
	}), u = Kt(n) ? void 0 : window.setTimeout(() => s(!1), n);
	qe(e, o), l.observe(document.documentElement, {
		childList: !0,
		subtree: !0,
		attributes: !0
	});
}
function Dr(e, t) {
	let n = rr(e, t), r = Or(e, n), i = !!e.state.activeStep;
	if (r === "stay" || typeof r == "string" && !i) {
		e.tour.drive(t, !0);
		return;
	}
	let a = e.state.__activation;
	if (Tr(e), typeof r == "string") return;
	let o = r(void 0, n, {
		...V(e),
		index: t,
		cause: "timeout"
	}), s = !e.state.isInitialized || !I(e, a) || Je(e);
	o === !1 || s || e.tour.drive(t, !0);
}
function Or(e, t) {
	return z(e, t, "onElementMissing") ?? "stay";
}
function kr(e, t) {
	let n = e.state.activeIndex;
	if (!n) return;
	let r = e.config.steps || [];
	for (let i = n - 1; t === "previousAction" && i >= 0; i--) {
		let t = r[i];
		if (Z(t) && t.element && H(t.element)?.isConnected) {
			e.tour.drive(i);
			return;
		}
	}
	e.tour.drive(n - 1);
}
function Ar(e, t) {
	let { step: n } = t, { signal: r } = t.controller;
	if (!n.element) return;
	let i, a, o = !1, s = (n) => {
		window.clearTimeout(a), a = void 0, o = !1, e.ui.rebind(e, n), nt(e, t) || Tr(e);
	}, c = () => {
		let t = H(n.element);
		if (!t || !t.isConnected) return !1;
		let i = e.state.activeElement;
		s(t);
		let a = z(e, n, "onElementReplaced");
		return a && t !== i && a(t, n, {
			...V(e),
			signal: r
		}), !0;
	}, l = (t) => {
		o = !0, Tr(e);
		let r = Or(e, n);
		typeof r == "function" ? r(t, n, {
			...V(e),
			cause: "removed"
		}) : r !== "stay" && kr(e, r);
	}, u = () => {
		i = void 0;
		let u = e.state.activeElement;
		if (r.aborted || !u || U(u)) return;
		if (u.isConnected) {
			(o || a !== void 0) && s(u);
			return;
		}
		if (rt(e, t) || c() || o || a || Or(e, n) === "stay") return;
		let d = z(e, n, "waitForRemovedElement") ?? z(e, n, "waitForElement") ?? 0;
		d <= 0 ? l(u) : (Cr(e, "missing"), a = Kt(d) ? -1 : window.setTimeout(() => {
			a = void 0, !(r.aborted || rt(e, t) || c()) && l(u);
		}, d), wr(e, n, e.state.activeIndex, u));
	}, d = () => {
		i === void 0 && (i = window.requestAnimationFrame(u));
	}, f = new MutationObserver(d);
	f.observe(document.documentElement, {
		childList: !0,
		subtree: !0
	}), t.recheck = d, r.addEventListener("abort", () => {
		f.disconnect(), window.clearTimeout(a), i !== void 0 && window.cancelAnimationFrame(i);
	});
}
function jr(e, t) {
	if (!t) return !1;
	let n = e.composedPath();
	return n.length > 0 ? n.includes(t) : e.target instanceof Node && t.contains(e.target);
}
function Mr(e, t, n, r) {
	let { signal: i } = n.controller, { types: a, when: o } = ct(t), s = () => st(e, n.step) && Ve(e), c = (t) => {
		let n = e.state.__advanceClick, r = t;
		return !n || r.detail < 2 || r.timeStamp - n.timeStamp > 500 ? !1 : Math.abs(r.clientX - n.clientX) < 8 && Math.abs(r.clientY - n.clientY) < 8;
	}, l = (e) => s() || c(e), u = (t) => {
		if (!o) return !0;
		let r = e.state.activeElement;
		return !!r && o(r, n.step, {
			...V(e),
			event: t
		});
	}, d, f, p = (t) => {
		d === t && (window.clearTimeout(f), d = void 0, f = void 0, Qe(n, !1), !i.aborted && (!e.consumed.has(t) && u(t) && (ut(t.type) && (e.state.__advanceClick = t), r()), n.recheck?.()));
	}, m = (t) => {
		jr(t, e.state.activeElement) && (ut(t.type) && l(t) || (d = t, Qe(n, !0), window.clearTimeout(f), f = window.setTimeout(() => p(t), 0)));
	};
	for (let e of a) window.addEventListener(e, m, {
		capture: !0,
		signal: i
	}), window.addEventListener(e, p, { signal: i });
	i.addEventListener("abort", () => window.clearTimeout(f));
}
var Q;
function Nr(e, t) {
	let n = ft(e, t, {
		drive: g,
		next: i,
		moveNext: a,
		movePrevious: o,
		close: () => y("close"),
		destroy: y,
		refreshPopover: m
	}), r = () => y("replaced", !1);
	function i() {
		let { element: e, step: t } = Sr(n), r = Xn(n, t);
		!t || !r ? ar(t) || a() : (X(n, 1) && (n.state.__destroyReason = "done"), r(e, t, V(n)));
	}
	function a() {
		let e = n.state.activeIndex, t = n.config.steps || [];
		if (e === void 0) return;
		let r = e + 1;
		t[r] ? g(r) : y("done");
	}
	function o() {
		let e = n.state.activeIndex, t = n.config.steps || [];
		if (e === void 0) return;
		let r = e - 1;
		t[r] ? g(r) : y("api");
	}
	function s(e) {
		(n.config.steps || [])[e] ? (h(), g(e)) : y("api");
	}
	function c() {
		let e = n.state.__activation;
		!e || L(n) || xr(n, e);
	}
	let l = /* @__PURE__ */ new WeakSet();
	function u(e, r) {
		let { types: i } = ct(r);
		if (!(t.blocksInteraction && z(n, e, "disableActiveInteraction")) || !i.length || !i.every(ut)) return;
		let a = n.state.activeIndex, o = a !== void 0 && n.config.steps?.[a] || e;
		if (l.has(o)) return;
		l.add(o);
		let s = a === void 0 ? "The highlight" : `Step ${a + 1}`;
		console.warn(`[driver.js] ${s} can't complete: disableActiveInteraction blocks its advanceOn events.`);
	}
	function d(e) {
		if (!I(n, e)) return;
		let { step: r } = e;
		t.trackAllowed(n, r, e.controller.signal), Ar(n, e);
		let i = ot(n, r);
		u(r, i), i && Mr(n, i, e, () => xr(n, e));
	}
	function f(e) {
		let t = n.state.__activation;
		t && (t.popoverPatch = e ? {
			...t.popoverPatch,
			...e
		} : void 0, m());
	}
	function p(e) {
		let r = n.state.__activation;
		!r || (r.feedback || "") === e || (r.feedback = e, m(), t.announce(n, n.state.popover?.feedback?.textContent || ""));
	}
	function m() {
		t.refreshPopover(n);
	}
	function h() {
		n.state.isInitialized || (Q && Q !== r && Q(), Q = r, n.state.isInitialized = !0, t.mount(n));
	}
	function g(e = 0, r = !1) {
		Ye(n), n.state.__destroyReason = void 0;
		let i = n.config.steps;
		if (!i) {
			console.error("No steps to drive through"), y("api");
			return;
		}
		if (!i[e]) {
			y("api");
			return;
		}
		let a = i[e], o = z(n, a, "waitForElement") ?? 0;
		if (!r && o > 0 && a.element && !H(a.element)) Xe(n)?.index === e ? Cr(n, "initial") : n.state.activeStep ? Cr(n, "next") : (t.endInitialWait(n), t.showInitialWait(n, e)), Er(n, a, o, (t) => {
			t ? g(e, !0) : Dr(n, e);
		}), wr(n, rr(n, e), e);
		else if (t.endInitialWait(n), Jn(n, a)) {
			let t = n.state.activeIndex, r = typeof t == "number" && e < t ? -1 : 1;
			i[e + r] ? g(e + r) : r === 1 && y("done");
		} else ze(n, e, !1), _(rr(n, e));
	}
	function _(e) {
		let r = Le(n, e);
		t.highlight(n, e), d(r);
	}
	function v() {
		Q === r && (Q = void 0), t.detach(n), Ye(n), Re(n), t.unmount(n);
		let e = n.state;
		return n.state = {}, e;
	}
	function y(e, r = !0) {
		if (!n.state.isInitialized) return;
		e === "api" && (e = n.state.__destroyReason ?? "api");
		let i = !!n.state.__activeElement || !!n.state.__activeStep, a = i ? n.state.__activeElement : n.state.activeElement, o = n.state.__activeStep ?? Xe(n)?.step ?? n.state.activeStep ?? n.state.__activation?.step, s = U(a) ? void 0 : a, c = document.activeElement, l = !c || c === document.body || n.state.popover?.wrapper.contains(c) ? n.state.__activeOnDestroyed : void 0, u = n.config.onDestroyStarted, d = R(n) ?? n.state.activeStep ?? n.state.__activation?.step;
		if (r && u && d) {
			n.state.__destroyReason = e, u(s, d, V(n, void 0, e));
			return;
		}
		let f = o?.onDeselected || n.config.onDeselected, p = n.config.onDestroyed, m = v();
		o && (i && f && f(s, o, V(n, m, e)), p?.(s, o, V(n, m, e))), l && t.restoreFocus(l);
	}
	let b = {
		isActive: () => n.state.isInitialized || !1,
		refresh: () => t.refresh(n),
		drive: (e = 0) => {
			h(), g(e);
		},
		setConfig: (e) => dt(n, e),
		setSteps: (e) => {
			n.state.isInitialized ? v() : n.state = {}, dt(n, {
				...n.config,
				steps: e
			});
		},
		getConfig: ((e) => e ? n.config[e] : n.config),
		getState: (e) => e ? n.state[e] : n.state,
		getActiveIndex: () => n.state.activeIndex,
		isFirstStep: () => X(n, -1),
		isLastStep: () => X(n, 1),
		getActiveStep: () => n.state.activeStep,
		getActiveElement: () => n.state.activeElement,
		getPreviousElement: () => n.state.previousElement,
		getPreviousStep: () => n.state.previousStep,
		getNextStep: () => {
			let e = n.config.steps || [], t = n.state.activeIndex;
			if (t === void 0) return;
			let r = Yn(n, t + 1, 1);
			return r === void 0 ? void 0 : e[r];
		},
		moveNext: a,
		movePrevious: o,
		moveTo: s,
		hasNextStep: () => n.state.activeIndex !== void 0 && !X(n, 1),
		hasPreviousStep: () => n.state.activeIndex !== void 0 && !X(n, -1),
		highlight: (e) => {
			h(), Ye(n), t.endInitialWait(n), n.state.__destroyReason = void 0, _(or({
				...e,
				popover: e.popover ? {
					showButtons: [],
					showProgress: !1,
					progressText: "",
					...e.popover
				} : void 0
			}));
		},
		updatePopover: f,
		advance: c,
		nudge: (e) => {
			typeof e == "object" && f(e), p(typeof e == "string" ? e : ""), t.nudge(n);
		},
		destroy: () => {
			y("api", !1);
		}
	};
	return n.driver = b, b;
}
function Pr(e, t, n) {
	let r = e.state.__activation, i = () => !I(e, r), a = e.state.__activeStep, o = e.state.__activeElement || (a ? void 0 : t), s = n.onHighlightStarted || e.config.onHighlightStarted, c = n.onHighlighted || e.config.onHighlighted, l = a?.onDeselected || e.config.onDeselected, u = r?.controller.signal, d = V(e);
	if (!(a && a !== n && l && (l(U(o) ? void 0 : o, a, d), i())) && !(s && (s(U(t) ? void 0 : t, n, {
		...d,
		signal: u
	}), i()))) return e.state.previousStep = a, e.state.previousElement = o, e.state.activeStep = n, e.state.activeElement = t, (r) => {
		e.state.__previousStep = a, e.state.__previousElement = o, e.state.__activeStep = n, e.state.__activeElement = r, c && c(U(t) ? void 0 : r, n, {
			...V(e),
			signal: u
		});
	};
}
function Fr(e, t, n) {
	return (e.state.activeStep === t ? e.state.activeElement : void 0) || n;
}
var Ir = {
	"aria-haspopup": "dialog",
	"aria-expanded": "true",
	"aria-controls": "driver-popover-content"
}, Lr = /* @__PURE__ */ new WeakSet();
function Rr(e) {
	if (!Object.keys(Ir).some((t) => e.hasAttribute(t)) || Lr.has(e)) {
		for (let [t, n] of Object.entries(Ir)) e.setAttribute(t, n);
		Lr.add(e);
	}
}
function zr(e) {
	if (Lr.has(e)) {
		for (let [t, n] of Object.entries(Ir)) e.getAttribute(t) === n && e.removeAttribute(t);
		Lr.delete(e);
	}
}
function Br() {
	let e = document.getElementById(_t);
	if (e) return e;
	let t = document.createElement("div");
	return t.id = _t, t.style.cssText = "width:0;height:0;pointer-events:none;opacity:0;position:fixed;top:50%;left:50%", document.body.appendChild(t), t;
}
function Vr(e, t) {
	let n = H(t.element);
	n ||= Br(), Gr(e, n, t);
}
function Hr(e, t) {
	let n = e.state.__resizeObserver;
	n?.disconnect(), t && n?.observe(t);
}
function Ur(e) {
	let t = e.state.__activeElement, n = e.state.__activeStep;
	if (t && n) {
		if (Ve(e)) {
			We(e), jn(e);
			return;
		}
		e.state.__syncAllowedElements?.(), Wr(e, t), An(e, t), jn(e), vr(e, t, n);
	}
}
function Wr(e, t) {
	let n = e.state.popover?.wrapper;
	n && Ut(n, t);
}
function Gr(e, t, n) {
	Hr(e);
	let r = e.config.duration || 400, i = Date.now(), a = e.config.animate, o = Pr(e, t, n);
	if (!o) return;
	let s = e.state.previousElement || t, c = s !== t && a, l = !1;
	$t(e.state.popover);
	let u = () => {
		if (!He(e, u)) return;
		let a = Date.now() - i, d = r - a <= r / 2, f = Fr(e, n, t);
		if (n.popover && d && !l && c && (mr(e, f, n), l = !0), e.config.animate && a < r) kn(e, a, r, s, f);
		else {
			if (An(e, f), o(f), !He(e, u)) return;
			pr(e, f, n);
			let t = Ue(e);
			Hr(e, f), t && Ur(e);
			return;
		}
		window.requestAnimationFrame(u);
	};
	Be(e, u), window.requestAnimationFrame(u), Xr(e);
	let d = z(e, n, "scrollIntoView");
	d !== !1 && Dt(t, e.config.smoothScroll, typeof d == "object" ? d : void 0), !c && n.popover && mr(e, t, n), Yr(e), Zr(e, t, n);
}
var Kr = /* @__PURE__ */ new WeakMap();
function qr(e, t) {
	Kr.get(e)?.disconnect();
	let n = new MutationObserver(() => {
		let n = t().filter((t) => !e.classList.contains(t));
		n.length > 0 && e.classList.add(...n);
	});
	n.observe(e, {
		attributes: !0,
		attributeFilter: ["class"]
	}), Kr.set(e, n);
}
function Jr(e) {
	Kr.get(e)?.disconnect(), Kr.delete(e), e.classList.remove("driver-active-element", "driver-no-interaction", vt), zr(e);
}
function Yr(e) {
	let t = e.state.__marked?.element;
	(/* @__PURE__ */ new Set([t, ...document.querySelectorAll(".driver-active-element")])).forEach((e) => {
		e && Jr(e);
	});
}
function Xr(e) {
	let t = e.state.__marked?.parent;
	(/* @__PURE__ */ new Set([t, ...document.querySelectorAll(".driver-active-element-parent")])).forEach((e) => {
		e?.classList.remove("driver-active-element-parent", "driver-active-element-parent-no-scroll");
	});
}
function Zr(e, t, n) {
	document.body.classList.toggle(yt, !!z(e, n, "allowPageInteraction"));
	let r = z(e, n, "disableActiveInteraction") === !0;
	r && t.classList.add("driver-no-interaction");
	let i = t.parentElement, a = i && i !== document.body ? i : void 0;
	a && (a.classList.add("driver-active-element-parent"), xt(a) && a.classList.add("driver-active-element-parent-no-scroll")), e.state.__marked = {
		element: t,
		parent: a
	}, t.classList.add("driver-active-element"), U(t) || (Rr(t), t.classList.toggle(vt, bt(t)), qr(t, () => [
		"driver-active-element",
		...r ? ["driver-no-interaction"] : [],
		...bt(t) ? [vt] : []
	]));
}
function Qr() {
	document.getElementById(_t)?.remove();
}
function $r(e) {
	Qr(), Xr(e), Yr(e);
}
function ei(e, t) {
	let n = e.state.activeStep;
	n && (Xr(e), Yr(e), Zr(e, t, n), e.state.activeElement = t, e.state.__activeElement = t, Hr(e, t), Wr(e, t), An(e, t), vr(e, t, n));
}
function ti(e, t) {
	let n = e.state.activeElement;
	return !U(n) && !!n && t.includes(n);
}
function ni(e, t) {
	let n = e.state.popover?.wrapper;
	return n && t.includes(n) ? "popover" : ti(e, t) ? "element" : e.ui.isAllowed(e, t) ? "allowed" : "outside";
}
function ri(e) {
	let t = [];
	for (let n = e; n;) t.push(n), n = n.parentNode || (n instanceof ShadowRoot ? n.host : null);
	return t;
}
var ii = /* @__PURE__ */ new Set([
	"pointerdown",
	"mousedown",
	"pointerup",
	"mouseup"
]), ai = [
	"click",
	"auxclick",
	"contextmenu",
	"dblclick"
];
function oi(e) {
	if (e instanceof MouseEvent) return ii.has(e.type) ? `press${e.button}` : ai.includes(e.type) ? e.type : void 0;
}
function si(e, t) {
	let { types: n, strict: r } = ct(ot(e, t));
	if (r && n.length) return n.every(ut) ? n : void 0;
}
function ci(e, t) {
	let n = e.state.activeStep, r = oi(t);
	if (!n || !r || !ti(e, t.composedPath())) return;
	if (e.ui.blocksInteraction && z(e, n, "disableActiveInteraction")) return "disabled";
	let i = si(e, n);
	if (i && !i.some((e) => lt[e].includes(r))) return "strict";
}
function li(e) {
	return e.isTrusted;
}
var ui = [
	"pointerdown",
	"mousedown",
	"touchstart"
], di = [
	"pointerup",
	"mouseup",
	"touchend"
], fi = /* @__PURE__ */ new Set(["touchstart", "touchend"]), pi = /* @__PURE__ */ new Set([
	"pointerdown",
	"mousedown",
	"pointerup",
	"mouseup",
	"click"
]);
function mi(e, t) {
	t.preventDefault(), t.stopImmediatePropagation(), e.consumed.add(t);
}
function hi(e, t) {
	if (!e.ui.blocksInteraction || at(e)) return;
	let n = t.composedPath();
	if (ni(e, n) !== "outside") return;
	let r = n[0];
	if (r === document.body || r === document.documentElement) return "root";
	let i = e.state.__overlaySvg;
	if (i && n.includes(i)) return "overlay";
}
function gi(e) {
	pi.has(e.type) && e.preventDefault(), e.stopImmediatePropagation();
}
function _i(e, t) {
	if (!e.state.isInitialized) return;
	let n = e.state.activeStep, r = z(e, n, "onInteraction");
	if (!n || !r || t.type === "auxclick" && t.button === 2) return;
	let i = ni(e, t.composedPath());
	if (i === "popover") return;
	let a = e.state.activeElement;
	r(U(a) ? void 0 : a, n, {
		...V(e),
		event: t,
		region: i
	}) === !1 && mi(e, t);
}
function vi(e) {
	let t = new AbortController(), n = !1, r = (t) => {
		!e.state.isInitialized || !li(t) || (n = !!hi(e, t), (n || ci(e, t)) && gi(t));
	}, i = (t) => {
		!e.state.isInitialized || !li(t) || (n && hi(e, t) || ci(e, t)) && gi(t);
	}, a = (t) => {
		if (_i(e, t), !e.state.isInitialized || e.consumed.has(t) || !li(t)) return;
		let r = t.type === "dblclick" || t.type === "auxclick" && t.button === 2;
		if (n && hi(e, t) === "root") {
			gi(t), Z(e.state.activeStep) && !r && e.ui.nudge(e);
			return;
		}
		let i = ci(e, t);
		i && (mi(e, t), i === "strict" && !r && e.ui.nudge(e));
	}, o = (e, n) => {
		window.addEventListener(e, n, {
			capture: !0,
			passive: fi.has(e) || void 0,
			signal: t.signal
		});
	};
	return ui.forEach((e) => o(e, r)), di.forEach((e) => o(e, i)), ai.forEach((e) => o(e, a)), () => t.abort();
}
function yi(e, t) {
	let n = ni(e, t);
	return n === "element" || n === "allowed" || n === "outside" && at(e);
}
function bi(e, t) {
	return Wt(t[0]) && yi(e, t);
}
function xi(e) {
	return bi(e, ri(document.activeElement));
}
function $(e) {
	return e.code || e.key;
}
function Si(e) {
	let t = e.state.__handledKeys;
	return t || (t = /* @__PURE__ */ new Set(), e.state.__handledKeys = t), t;
}
function Ci(e, t) {
	let n = e.state.__pressedKeys, r = $(t);
	return n?.has(r) ? n.get(r) !== e.state.__activation : t.repeat;
}
function wi(e) {
	let t = new AbortController(), n = /* @__PURE__ */ new Map();
	e.state.__pressedKeys = n;
	let r = (t) => {
		let r = t;
		r.type === "keydown" && !r.repeat && n.set($(r), e.state.__activation);
		let i = e.state.popover?.wrapper;
		i && r.composedPath().includes(i) && Ci(e, r) && r.preventDefault();
	};
	return [
		"keydown",
		"keypress",
		"keyup"
	].forEach((e) => window.addEventListener(e, r, {
		capture: !0,
		signal: t.signal
	})), window.addEventListener("blur", () => {
		e.state.__widgetKey = void 0, n.clear();
	}, { signal: t.signal }), () => t.abort();
}
function Ti(e) {
	let t = e.state.__resizeTimeout;
	t && window.cancelAnimationFrame(t), e.state.__resizeTimeout = window.requestAnimationFrame(() => Ur(e));
}
function Ei(e) {
	let t = e.state.__activeElement?.getBoundingClientRect();
	!t || t.width === 0 && t.height === 0 || Ti(e);
}
function Di(e, t) {
	if (!e.state.isInitialized || t.key !== "Tab" && t.keyCode !== 9 || at(e)) return;
	let n = e.state.__activeElement, r = e.state.popover?.wrapper, i = [...new Set(Et([
		...r ? [r] : [],
		...n ? [n] : [],
		...Array.from(document.querySelectorAll(`.${W}`))
	]))], a = i[0], o = i[i.length - 1];
	t.preventDefault(), t.shiftKey ? (i[i.indexOf(document.activeElement) - 1] || o)?.focus() : (i[i.indexOf(document.activeElement) + 1] || a)?.focus();
}
function Oi(e, t) {
	Si(e).add($(t)), (bi(e, t.composedPath()) || xi(e)) && (e.state.__widgetKey = $(t));
}
function ki(e, t) {
	let n = $(t);
	!t.defaultPrevented && e.state.__widgetKey !== n && Si(e).delete(n);
}
function Ai(e, t) {
	let n = e.config.allowKeyboardControl ?? !0, r = Si(e).delete($(t)), i = Ci(e, t);
	e.state.__pressedKeys?.delete($(t)), e.state.__widgetKey === $(t) && (e.state.__widgetKey = void 0), !(!n || r || i || xi(e)) && (t.key === "Escape" ? e.tour.escape() : t.key === "ArrowRight" ? e.tour.arrowRight() : t.key === "ArrowLeft" && e.tour.arrowLeft());
}
function ji(e) {
	if (e.state.__events) return;
	let t = (t) => Ai(e, t), n = (t) => {
		ki(e, t), Di(e, t);
	}, r = (t) => Oi(e, t), i = () => Ti(e), a = (t) => {
		t.target instanceof Node && e.state.popover?.wrapper.contains(t.target) || Ti(e);
	};
	e.state.__events = {
		onKeyup: t,
		onKeydown: n,
		onKeydownCapture: r,
		onResize: i,
		onScroll: a
	}, typeof ResizeObserver < "u" && (e.state.__resizeObserver = new ResizeObserver(() => Ei(e)));
	let o = new MutationObserver(() => Ti(e));
	o.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: ["open"],
		subtree: !0
	}), e.state.__openObserver = o;
	let s = vi(e), c = wi(e);
	e.state.__teardownGate = () => {
		s(), c();
	}, window.addEventListener("keydown", r, !0), window.addEventListener("keyup", t, !1), window.addEventListener("keydown", n, !1), window.addEventListener("resize", i), window.addEventListener("scroll", a, !0), document.addEventListener("close", i, !0);
}
function Mi(e) {
	let t = e.state.__events;
	t && (window.removeEventListener("keyup", t.onKeyup), window.removeEventListener("keydown", t.onKeydown), window.removeEventListener("keydown", t.onKeydownCapture, !0), e.state.__teardownGate?.(), e.state.__resizeObserver?.disconnect(), e.state.__openObserver?.disconnect(), window.removeEventListener("resize", t.onResize), document.removeEventListener("close", t.onResize, !0), window.removeEventListener("scroll", t.onScroll, !0));
}
function Ni(e) {
	let t = e.state.__activation?.step ?? R(e);
	return !L(e) && !Z(t);
}
function Pi(e) {
	let t = e.state.__activation;
	return Z(t?.step ?? R(e)) ? (!(t && it(e, t.step)) && !L(e) && e.ui.nudge(e), !0) : !1;
}
function Fi(e, t) {
	if (t === "previous" && L(e) || t === "next" && !Ni(e)) return !1;
	let n = ur(e, R(e));
	return n.showButtons.includes(t) && !n.disableButtons.includes(t);
}
function Ii(e, t = "close") {
	e.config.allowClose && e.tour.destroy(t);
}
function Li(e) {
	ur(e, R(e)).disableButtons.includes("close") || Ii(e, "escape");
}
function Ri(e) {
	Pi(e) || e.tour.next();
}
function zi(e) {
	let { element: t, step: n } = Sr(e), r = Zn(e, n);
	!n || !r ? ar(n) || e.tour.movePrevious() : r(t, n, V(e));
}
function Bi(e) {
	let t = e.config.overlayClickBehavior;
	if (!(typeof t != "function" && t !== "none" && Pi(e))) {
		if (e.config.allowClose && t === "close") {
			e.tour.destroy("overlay");
			return;
		}
		if (typeof t == "function") {
			e.state.__destroyReason = "overlay";
			let n = R(e) ?? e.state.activeStep;
			n && t(e.state.__activeElement, n, V(e));
			return;
		}
		t === "nextStep" && Ni(e) && e.tour.next();
	}
}
function Vi(e) {
	let t = e.state.activeIndex;
	Ve(e) || t === void 0 || !e.state.__activeStep || !(e.config.steps || [])[t - 1] || !Fi(e, "previous") || zi(e);
}
function Hi(e) {
	let t = e.state.activeIndex !== void 0 && !!R(e);
	Ve(e) || !t || Pi(e) || !Fi(e, "next") || e.tour.next();
}
function Ui(e) {
	return {
		pressNext: () => Ri(e),
		previous: () => zi(e),
		requestClose: () => Ii(e),
		overlayClick: () => Bi(e),
		escape: () => Li(e),
		arrowLeft: () => Vi(e),
		arrowRight: () => Hi(e)
	};
}
var Wi = "driver-popover-nudge", Gi = /* @__PURE__ */ new WeakMap();
function Ki() {
	let e = getComputedStyle(document.documentElement).getPropertyValue("--driver-nudge-duration").trim(), t = parseFloat(e);
	return Number.isNaN(t) ? 500 : e.endsWith("ms") || !e.endsWith("s") ? t : t * 1e3;
}
function qi(e, t) {
	window.clearTimeout(Gi.get(e));
	let n = () => {
		window.clearTimeout(Gi.get(e)), Gi.delete(e), e.removeEventListener("animationend", r), t();
	}, r = (e) => {
		let t = e.animationName;
		t && !t.startsWith("driver-nudge") || n();
	};
	e.addEventListener("animationend", r), Gi.set(e, window.setTimeout(n, Ki() + 150));
}
function Ji(e) {
	e.classList.remove(Wi), e.offsetWidth, e.classList.add(Wi);
}
function Yi(e) {
	let t = e.state.popover?.wrapper;
	e.state.isInitialized && t && t.isConnected && t.style.display !== "none" && (Ji(t), qi(t, () => t.classList.remove(Wi)));
}
function Xi(e) {
	document.body.classList.add("driver-active", e.config.animate ? "driver-fade" : "driver-simple"), e.config.allowScroll || document.body.classList.add("driver-no-scroll"), document.body.style.setProperty("--driver-animation-duration", `${e.config.duration || 400}ms`), ji(e), Gn(e);
}
function Zi() {
	document.body.classList.remove("driver-active", "driver-fade", "driver-simple", "driver-no-scroll", yt), document.body.style.removeProperty("--driver-animation-duration");
}
function Qi(e) {
	Mi(e), qn(e), xn(e.state.popover), $r(e), Bn(e);
}
function $i(e, t) {
	let n = rr(e, t);
	if (!n.popover) return;
	let r = Br();
	ze(e, t, !0), Le(e, n, {
		element: r,
		index: t
	}), mr(e, r, n), Cr(e, "initial");
}
function ea(e) {
	Ze(e) && (xn(e.state.popover), e.state.popover = void 0, Qr());
}
function ta(e) {
	let t = e.state.__activation;
	if (!t) return;
	let n = e.state.popover, { element: r, step: i } = Sr(e);
	if (!n || !r || i !== t.step || n.wrapper.style.display === "none" || !n.wrapper.isConnected) return;
	let a = hr(n);
	_r(e, r, t.step), Kn(e, hr(n).filter((e, t) => e && e !== a[t]).join(". "));
}
var na = {
	blocksInteraction: !0,
	controls: Ui,
	mount: Xi,
	detach: Zi,
	unmount: Qi,
	highlight: Vr,
	rebind: ei,
	refresh: Ti,
	trackAllowed: Un,
	isAllowed: (e, t) => t.some((e) => e instanceof Element && e.classList.contains("driver-allowed-element")),
	showWaiting: yr,
	hideWaiting: br,
	showInitialWait: $i,
	endInitialWait: ea,
	refreshPopover: ta,
	nudge: Yi,
	announce: Kn,
	restoreFocus: (e) => e.focus()
};
function ra(e = {}) {
	return Nr(e, na);
}
// src/helpers/default-config.js
var ia = { onPopoverRender: (e, { config: t, state: n }) => {
	if (e.wrapper.classList.add("padding"), e.previousButton && (e.previousButton.innerHTML = `
        <span style="pointer-events: none">${t.prevBtnText || "Previous"}</span>
      `, e.previousButton.style.display = t.showButtons?.includes("previous") ? "flex" : "none", e.previousButton.classList.add("small", "small-text", "transparent", "primary-text")), e.nextButton) {
		let r = t.steps[n.activeIndex], i = n.activeIndex === t.steps.length - 1 && !r.popover?.targetIframe && !r.popover?.returnToParent && (!t.totalSteps || n.activeIndex + 1 + (t.stepOffset || 0) >= t.totalSteps);
		e.nextButton.innerHTML = `
        <span style="pointer-events: none">${i ? t.doneBtnText || "Done" : t.nextBtnText || "Next"}</span>
        <i style="pointer-events: none" class="icon small">
          ${i ? "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><title>check</title><path d=\"M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z\" /></svg>" : "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><title>menu-right</title><path d=\"M10,17L15,12L10,7V17Z\" /></svg>"}
        </i>
      `, e.nextButton.style.display = t.showButtons?.includes("next") ? "flex" : "none", e.nextButton.classList.add("small", "small-text");
	}
	if (e.closeButton && (e.closeButton.innerHTML = "\n        <i style=\"pointer-events: none\" class=\"icon small\">\n          <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><title>close</title><path d=\"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z\" /></svg>\n        </i>\n      ", e.closeButton.style.display = t.showButtons?.includes("close") ? "flex" : "none", e.closeButton.classList.add("transparent", "circle", "small", "absolute", "top", "right", "small-margin")), e.progress && (e.progress.style.display = t.showProgress ? "flex" : "none", e.progress.style.alignItems = "center", e.progress.classList.add("small-text")), e.footerButtons && e.footerButtons.parentElement) {
		let t = document.createElement("nav");
		for (t.style.display = "flex", t.style.alignItems = "center", t.style.marginLeft = "auto"; e.footerButtons.firstChild;) t.appendChild(e.footerButtons.firstChild);
		e.footerButtons.parentElement.replaceChild(t, e.footerButtons), e.footerButtons = t;
	}
	if (e.title && e.title.parentElement) {
		let t = document.createElement("h6");
		t.innerHTML = e.title.innerHTML, e.title.parentElement.replaceChild(t, e.title), t.classList.add("small");
	}
} };
// src/methods/tour/show-tour.js
function aa(e) {
	if (!e.config || e.preventAutoStart) return;
	if (e.showEveryTime) {
		e.driver.drive();
		return;
	}
	let t;
	try {
		t = localStorage.getItem(e.TOUR_KEY);
	} catch {
		e.driver.drive();
		return;
	}
	let n = null;
	try {
		n = JSON.parse(t);
	} catch {}
	if (!(n === !0 && !e.id || n && typeof n == "object" && n[e.id])) {
		e.driver.drive();
		try {
			if (e.id) {
				let t = typeof n == "object" && n ? n : {};
				t[e.id] = !0, localStorage.setItem(e.TOUR_KEY, JSON.stringify(t));
			} else localStorage.setItem(e.TOUR_KEY, "true");
		} catch {}
	}
}
// src/methods/tour/initialize-driver.js
function oa(e) {
	e.driver && e.driver.destroy();
	let t = !1, n = !1, r = () => {
		let e = t;
		return t = !1, e;
	}, i = (e) => e?.targetIframe || e?.popover?.targetIframe, a = (t, n, r, a) => {
		if (!t) {
			let t = a.driver.getActiveIndex() ?? 0, n = a.config.steps[t] || {}, i = r === "movePrevious";
			if (window.parent !== window && (!i && n.popover?.returnToParent || i && n.popover?.returnToParentBackward)) {
				a.driver.destroy();
				let t = i ? n.popover?.backwardParentStepIndex : n.popover?.parentStepIndex;
				window.parent.postMessage({
					type: "EOX_TOUR_RESUME",
					tourId: e.id,
					stepIndex: t
				}, "*");
				return;
			}
			o.onDestroyStarted(a.driver.getActiveElement(), n, a), a.driver.destroy();
			return;
		}
		let s = a.driver.getActiveIndex() ?? 0, c = a.config.steps[s] || {}, l = i(c), u = i(t), d = !1;
		if (u) {
			let e = document.querySelector(u);
			e && e.tagName === "IFRAME" && (d = !0);
		}
		if (d) {
			if (u && u !== l) {
				let i = document.querySelector(u);
				if (i && i.contentWindow) {
					a.driver[r]();
					let o = JSON.parse(JSON.stringify(e.config)), s = n;
					r === "movePrevious" && c.popover?.backwardChildStepIndex !== void 0 ? s = c.popover.backwardChildStepIndex : t.popover?.childStepIndex === void 0 ? t.childStepIndex !== void 0 && (s = t.childStepIndex) : s = t.popover.childStepIndex, i.contentWindow.postMessage({
						type: "EOX_TOUR_HANDOFF",
						tourId: e.id,
						config: o,
						stepIndex: s
					}, "*");
				} else console.warn(`[eox-tour] Parent cannot navigate over iframe handoff: Iframe ${u} not found.`), a.driver[r]();
			} else a.driver[r]();
		} else if (u === l) a.driver[r]();
		else {
			a.driver.destroy();
			let t = n;
			r === "movePrevious" && c.popover?.backwardParentStepIndex !== void 0 ? t = c.popover.backwardParentStepIndex : c.popover?.parentStepIndex !== void 0 && (t = c.popover.parentStepIndex), window.parent.postMessage({
				type: "EOX_TOUR_RESUME",
				tourId: e.id,
				stepIndex: t
			}, "*");
		}
	}, o = {
		showProgress: !1,
		showButtons: [],
		...ia,
		...e.config,
		steps: e.config.steps?.map((e) => {
			let t = i(e);
			return t ? {
				...e,
				get element() {
					let n = document.querySelector(t);
					return n && n.tagName.toLowerCase() === "iframe" ? t : e.element;
				}
			} : e;
		}) || [],
		onNextClick: (n, r, i) => {
			t = !0;
			try {
				e.config.onNextClick && e.config.onNextClick(n, r, i);
				let t = i.driver.getActiveIndex() ?? 0;
				a(i.config.steps[t + 1], t + 1, "moveNext", i);
			} finally {
				t = !1;
			}
		},
		onPrevClick: (n, r, i) => {
			t = !0;
			try {
				e.config.onPrevClick && e.config.onPrevClick(n, r, i);
				let t = i.driver.getActiveIndex() ?? 0;
				a(i.config.steps[t - 1], t - 1, "movePrevious", i);
			} finally {
				t = !1;
			}
		},
		onCloseClick: (r, i, a) => {
			t = !0, n = !1;
			try {
				e.config.onCloseClick && e.config.onCloseClick(r, i, a), o.onDestroyStarted(r, i, a), a.driver.destroy(), window.parent !== window && window.parent.postMessage({
					type: "EOX_TOUR_DESTROY",
					tourId: e.id
				}, "*");
			} finally {
				t = !1;
			}
		},
		onHighlightStarted: (t, n, a) => {
			let o = i(n), s = !1;
			if (o) {
				let e = document.querySelector(o);
				e && e.tagName === "IFRAME" && (s = !0);
			}
			s ? a.driver.setConfig({
				...a.config,
				stagePadding: 0,
				stageRadius: 0
			}) : a.driver.setConfig({
				...a.config,
				stagePadding: e.config.stagePadding ?? 10,
				stageRadius: e.config.stageRadius ?? 5
			}), Pe(e, "tour-highlight-started", {
				detail: {
					element: t,
					step: n,
					options: a
				},
				activity: r(),
				action: "tour-highlight-started"
			}), e.config.onHighlightStarted && e.config.onHighlightStarted(t, n, a);
		},
		onHighlighted: (t, n, r) => {
			Pe(e, "tour-highlighted", {
				detail: {
					element: t,
					step: n,
					options: r
				},
				activity: !1
			}), e.config.onHighlighted && e.config.onHighlighted(t, n, r);
		},
		onDeselected: (t, n, r) => {
			Pe(e, "tour-deselected", {
				detail: {
					element: t,
					step: n,
					options: r
				},
				activity: !1
			}), e.config.onDeselected && e.config.onDeselected(t, n, r);
		},
		onDestroyStarted: (t, i, a) => {
			n || (n = !0, Pe(e, "tour-destroy-started", {
				detail: {
					element: t,
					step: i,
					options: a
				},
				activity: r(),
				action: "tour-destroy-started"
			}), e.config.onDestroyStarted && e.config.onDestroyStarted(t, i, a));
		},
		onPopoverRender: (t, n) => {
			ia.onPopoverRender && ia.onPopoverRender(t, n);
			let r = n.state.activeIndex ?? 0, a = n.config.steps[r], o = i(a), s = !1;
			if (o) {
				let e = document.querySelector(o);
				e && e.tagName === "IFRAME" && (s = !0);
			}
			if (s && t.wrapper && (t.wrapper.style.display = "none"), t.previousButton && (r === 0 && (a?.popover?.returnToParentBackward || window.parent !== window && a?.popover?.backwardParentStepIndex !== void 0 ? (t.previousButton.disabled = !1, t.previousButton.classList.remove("driver-popover-btn-disabled")) : t.previousButton.style.display = "none"), (t.previousButton.disabled || t.previousButton.classList.contains("driver-popover-btn-disabled")) && (t.previousButton.style.display = "none")), t.progress && (e.config.stepOffset !== void 0 || e.config.totalSteps !== void 0 || a?.popover?.stepOffset !== void 0)) {
				let i = a?.popover?.stepOffset ?? e.config.stepOffset ?? 0, o = e.config.totalSteps || n.config.steps.length, s = r + 1 + i;
				t.progress.innerText = `${s} of ${o}`;
			}
			e.config.onPopoverRender && e.config.onPopoverRender(t, n);
		}
	};
	e.driver = ra(o), aa(e);
}
// src/main.js
var sa = class extends Te {
	static get properties() {
		return {
			config: { type: Object },
			showEveryTime: {
				attribute: "show-every-time",
				type: Boolean
			},
			preventAutoStart: {
				attribute: "prevent-auto-start",
				type: Boolean
			},
			unstyled: {
				attribute: "unstyled",
				type: Boolean
			}
		};
	}
	constructor() {
		super(), this.config = {}, this.showEveryTime = !1, this.preventAutoStart = !1, this.unstyled = !1, this.driver = null, this.TOUR_KEY = "eox-tour-shown";
	}
	connectedCallback() {
		super.connectedCallback(), window.addEventListener("message", this._handleMessage);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.removeEventListener("message", this._handleMessage), this.driver && this.driver.destroy();
	}
	_handleMessage = (e) => {
		Ie(e, this);
	};
	updated(e) {
		e.has("config") && this.config && oa(this);
	}
	start(e = 0) {
		let t = this.config?.steps?.[e], n = t?.targetIframe || t?.popover?.targetIframe, r = !1;
		if (n) {
			let e = document.querySelector(n);
			e && e.tagName.toLowerCase() === "iframe" && (r = !0);
		}
		if (r) {
			let t = document.querySelector(n);
			if (t && t.contentWindow) {
				let n = JSON.parse(JSON.stringify(this.config));
				t.contentWindow.postMessage({
					type: "EOX_TOUR_HANDOFF",
					tourId: this.id,
					config: n,
					stepIndex: e
				}, "*");
			}
		} else this.driver && (this.driver.isActive() ? this.driver.moveTo(e) : this.driver.drive(e));
	}
	createRenderRoot() {
		return this;
	}
	render() {
		return de`
      <style>
        ${Ee}
        @scope (.driver-popover) {
          ${this.unstyled ? "" : Fe}
        }
      </style>
    `;
	}
};
customElements.define("eox-tour", sa);
export { sa as EOxTour };
