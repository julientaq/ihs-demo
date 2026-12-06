/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t = globalThis,
  e =
    t.ShadowRoot &&
    (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) &&
    "adoptedStyleSheets" in Document.prototype &&
    "replace" in CSSStyleSheet.prototype,
  r = Symbol(),
  i = new WeakMap();
class o {
  constructor(t, e, i) {
    if (((this._$cssResult$ = !0), i !== r))
      throw Error(
        "CSSResult is not constructable. Use `unsafeCSS` or `css` instead.",
      );
    ((this.cssText = t), (this.t = e));
  }
  get styleSheet() {
    let t = this.o;
    const r = this.t;
    if (e && void 0 === t) {
      const e = void 0 !== r && 1 === r.length;
      (e && (t = i.get(r)),
        void 0 === t &&
          ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText),
          e && i.set(r, t)));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
}
const s = (t, ...e) => {
    const i =
      1 === t.length
        ? t[0]
        : e.reduce(
            (e, r, i) =>
              e +
              ((t) => {
                if (!0 === t._$cssResult$) return t.cssText;
                if ("number" == typeof t) return t;
                throw Error(
                  "Value passed to 'css' function must be a 'css' function result: " +
                    t +
                    ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.",
                );
              })(r) +
              t[i + 1],
            t[0],
          );
    return new o(i, t, r);
  },
  n = e
    ? (t) => t
    : (t) =>
        t instanceof CSSStyleSheet
          ? ((t) => {
              let e = "";
              for (const r of t.cssRules) e += r.cssText;
              return ((t) =>
                new o("string" == typeof t ? t : t + "", void 0, r))(e);
            })(t)
          : t,
  {
    is: a,
    defineProperty: l,
    getOwnPropertyDescriptor: d,
    getOwnPropertyNames: h,
    getOwnPropertySymbols: p,
    getPrototypeOf: g,
  } = Object,
  c = globalThis,
  m = c.trustedTypes,
  u = m ? m.emptyScript : "",
  b = c.reactiveElementPolyfillSupport,
  f = (t, e) => t,
  $ = {
    toAttribute(t, e) {
      switch (e) {
        case Boolean:
          t = t ? u : null;
          break;
        case Object:
        case Array:
          t = null == t ? t : JSON.stringify(t);
      }
      return t;
    },
    fromAttribute(t, e) {
      let r = t;
      switch (e) {
        case Boolean:
          r = null !== t;
          break;
        case Number:
          r = null === t ? null : Number(t);
          break;
        case Object:
        case Array:
          try {
            r = JSON.parse(t);
          } catch (t) {
            r = null;
          }
      }
      return r;
    },
  },
  _ = (t, e) => !a(t, e),
  y = {
    attribute: !0,
    type: String,
    converter: $,
    reflect: !1,
    useDefault: !1,
    hasChanged: _,
  };
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ ((Symbol.metadata ??= Symbol("metadata")),
  (c.litPropertyMetadata ??= new WeakMap()));
class v extends HTMLElement {
  static addInitializer(t) {
    (this._$Ei(), (this.l ??= []).push(t));
  }
  static get observedAttributes() {
    return (this.finalize(), this._$Eh && [...this._$Eh.keys()]);
  }
  static createProperty(t, e = y) {
    if (
      (e.state && (e.attribute = !1),
      this._$Ei(),
      this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0),
      this.elementProperties.set(t, e),
      !e.noAccessor)
    ) {
      const r = Symbol(),
        i = this.getPropertyDescriptor(t, r, e);
      void 0 !== i && l(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, r) {
    const { get: i, set: o } = d(this.prototype, t) ?? {
      get() {
        return this[e];
      },
      set(t) {
        this[e] = t;
      },
    };
    return {
      get: i,
      set(e) {
        const s = i?.call(this);
        (o?.call(this, e), this.requestUpdate(t, s, r));
      },
      configurable: !0,
      enumerable: !0,
    };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? y;
  }
  static _$Ei() {
    if (this.hasOwnProperty(f("elementProperties"))) return;
    const t = g(this);
    (t.finalize(),
      void 0 !== t.l && (this.l = [...t.l]),
      (this.elementProperties = new Map(t.elementProperties)));
  }
  static finalize() {
    if (this.hasOwnProperty(f("finalized"))) return;
    if (
      ((this.finalized = !0), this._$Ei(), this.hasOwnProperty(f("properties")))
    ) {
      const t = this.properties,
        e = [...h(t), ...p(t)];
      for (const r of e) this.createProperty(r, t[r]);
    }
    const t = this[Symbol.metadata];
    if (null !== t) {
      const e = litPropertyMetadata.get(t);
      if (void 0 !== e)
        for (const [t, r] of e) this.elementProperties.set(t, r);
    }
    this._$Eh = new Map();
    for (const [t, e] of this.elementProperties) {
      const r = this._$Eu(t, e);
      void 0 !== r && this._$Eh.set(r, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const r = new Set(t.flat(1 / 0).reverse());
      for (const t of r) e.unshift(n(t));
    } else void 0 !== t && e.push(n(t));
    return e;
  }
  static _$Eu(t, e) {
    const r = e.attribute;
    return !1 === r
      ? void 0
      : "string" == typeof r
        ? r
        : "string" == typeof t
          ? t.toLowerCase()
          : void 0;
  }
  constructor() {
    (super(),
      (this._$Ep = void 0),
      (this.isUpdatePending = !1),
      (this.hasUpdated = !1),
      (this._$Em = null),
      this._$Ev());
  }
  _$Ev() {
    ((this._$ES = new Promise((t) => (this.enableUpdating = t))),
      (this._$AL = new Map()),
      this._$E_(),
      this.requestUpdate(),
      this.constructor.l?.forEach((t) => t(this)));
  }
  addController(t) {
    ((this._$EO ??= new Set()).add(t),
      void 0 !== this.renderRoot && this.isConnected && t.hostConnected?.());
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = new Map(),
      e = this.constructor.elementProperties;
    for (const r of e.keys())
      this.hasOwnProperty(r) && (t.set(r, this[r]), delete this[r]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const r =
      this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return (
      ((r, i) => {
        if (e)
          r.adoptedStyleSheets = i.map((t) =>
            t instanceof CSSStyleSheet ? t : t.styleSheet,
          );
        else
          for (const e of i) {
            const i = document.createElement("style"),
              o = t.litNonce;
            (void 0 !== o && i.setAttribute("nonce", o),
              (i.textContent = e.cssText),
              r.appendChild(i));
          }
      })(r, this.constructor.elementStyles),
      r
    );
  }
  connectedCallback() {
    ((this.renderRoot ??= this.createRenderRoot()),
      this.enableUpdating(!0),
      this._$EO?.forEach((t) => t.hostConnected?.()));
  }
  enableUpdating(t) {}
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, r) {
    this._$AK(t, r);
  }
  _$ET(t, e) {
    const r = this.constructor.elementProperties.get(t),
      i = this.constructor._$Eu(t, r);
    if (void 0 !== i && !0 === r.reflect) {
      const o = (
        void 0 !== r.converter?.toAttribute ? r.converter : $
      ).toAttribute(e, r.type);
      ((this._$Em = t),
        null == o ? this.removeAttribute(i) : this.setAttribute(i, o),
        (this._$Em = null));
    }
  }
  _$AK(t, e) {
    const r = this.constructor,
      i = r._$Eh.get(t);
    if (void 0 !== i && this._$Em !== i) {
      const t = r.getPropertyOptions(i),
        o =
          "function" == typeof t.converter
            ? { fromAttribute: t.converter }
            : void 0 !== t.converter?.fromAttribute
              ? t.converter
              : $;
      this._$Em = i;
      const s = o.fromAttribute(e, t.type);
      ((this[i] = s ?? this._$Ej?.get(i) ?? s), (this._$Em = null));
    }
  }
  requestUpdate(t, e, r) {
    if (void 0 !== t) {
      const i = this.constructor,
        o = this[t];
      if (
        ((r ??= i.getPropertyOptions(t)),
        !(
          (r.hasChanged ?? _)(o, e) ||
          (r.useDefault &&
            r.reflect &&
            o === this._$Ej?.get(t) &&
            !this.hasAttribute(i._$Eu(t, r)))
        ))
      )
        return;
      this.C(t, e, r);
    }
    !1 === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: r, reflect: i, wrapped: o }, s) {
    (r &&
      !(this._$Ej ??= new Map()).has(t) &&
      (this._$Ej.set(t, s ?? e ?? this[t]), !0 !== o || void 0 !== s)) ||
      (this._$AL.has(t) ||
        (this.hasUpdated || r || (e = void 0), this._$AL.set(t, e)),
      !0 === i && this._$Em !== t && (this._$Eq ??= new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const t = this.scheduleUpdate();
    return (null != t && (await t), !this.isUpdatePending);
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (((this.renderRoot ??= this.createRenderRoot()), this._$Ep)) {
        for (const [t, e] of this._$Ep) this[t] = e;
        this._$Ep = void 0;
      }
      const t = this.constructor.elementProperties;
      if (t.size > 0)
        for (const [e, r] of t) {
          const { wrapped: t } = r,
            i = this[e];
          !0 !== t ||
            this._$AL.has(e) ||
            void 0 === i ||
            this.C(e, void 0, r, i);
        }
    }
    let t = !1;
    const e = this._$AL;
    try {
      ((t = this.shouldUpdate(e)),
        t
          ? (this.willUpdate(e),
            this._$EO?.forEach((t) => t.hostUpdate?.()),
            this.update(e))
          : this._$EM());
    } catch (e) {
      throw ((t = !1), this._$EM(), e);
    }
    t && this._$AE(e);
  }
  willUpdate(t) {}
  _$AE(t) {
    (this._$EO?.forEach((t) => t.hostUpdated?.()),
      this.hasUpdated || ((this.hasUpdated = !0), this.firstUpdated(t)),
      this.updated(t));
  }
  _$EM() {
    ((this._$AL = new Map()), (this.isUpdatePending = !1));
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    ((this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t]))),
      this._$EM());
  }
  updated(t) {}
  firstUpdated(t) {}
}
((v.elementStyles = []),
  (v.shadowRootOptions = { mode: "open" }),
  (v[f("elementProperties")] = new Map()),
  (v[f("finalized")] = new Map()),
  b?.({ ReactiveElement: v }),
  (c.reactiveElementVersions ??= []).push("2.1.1"));
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const A = globalThis,
  x = A.trustedTypes,
  S = x ? x.createPolicy("lit-html", { createHTML: (t) => t }) : void 0,
  w = "$lit$",
  E = `lit$${Math.random().toFixed(9).slice(2)}$`,
  C = "?" + E,
  k = `<${C}>`,
  P = document,
  R = () => P.createComment(""),
  M = (t) => null === t || ("object" != typeof t && "function" != typeof t),
  U = Array.isArray,
  T = "[ \t\n\f\r]",
  N = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,
  H = /-->/g,
  O = />/g,
  F = RegExp(
    `>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,
    "g",
  ),
  q = /'/g,
  j = /"/g,
  z = /^(?:script|style|textarea|title)$/i,
  L = (
    (t) =>
    (e, ...r) => ({ _$litType$: t, strings: e, values: r })
  )(1),
  D = Symbol.for("lit-noChange"),
  B = Symbol.for("lit-nothing"),
  I = new WeakMap(),
  G = P.createTreeWalker(P, 129);
function V(t, e) {
  if (!U(t) || !t.hasOwnProperty("raw"))
    throw Error("invalid template strings array");
  return void 0 !== S ? S.createHTML(e) : e;
}
const W = (t, e) => {
  const r = t.length - 1,
    i = [];
  let o,
    s = 2 === e ? "<svg>" : 3 === e ? "<math>" : "",
    n = N;
  for (let e = 0; e < r; e++) {
    const r = t[e];
    let a,
      l,
      d = -1,
      h = 0;
    for (; h < r.length && ((n.lastIndex = h), (l = n.exec(r)), null !== l); )
      ((h = n.lastIndex),
        n === N
          ? "!--" === l[1]
            ? (n = H)
            : void 0 !== l[1]
              ? (n = O)
              : void 0 !== l[2]
                ? (z.test(l[2]) && (o = RegExp("</" + l[2], "g")), (n = F))
                : void 0 !== l[3] && (n = F)
          : n === F
            ? ">" === l[0]
              ? ((n = o ?? N), (d = -1))
              : void 0 === l[1]
                ? (d = -2)
                : ((d = n.lastIndex - l[2].length),
                  (a = l[1]),
                  (n = void 0 === l[3] ? F : '"' === l[3] ? j : q))
            : n === j || n === q
              ? (n = F)
              : n === H || n === O
                ? (n = N)
                : ((n = F), (o = void 0)));
    const p = n === F && t[e + 1].startsWith("/>") ? " " : "";
    s +=
      n === N
        ? r + k
        : d >= 0
          ? (i.push(a), r.slice(0, d) + w + r.slice(d) + E + p)
          : r + E + (-2 === d ? e : p);
  }
  return [
    V(t, s + (t[r] || "<?>") + (2 === e ? "</svg>" : 3 === e ? "</math>" : "")),
    i,
  ];
};
class J {
  constructor({ strings: t, _$litType$: e }, r) {
    let i;
    this.parts = [];
    let o = 0,
      s = 0;
    const n = t.length - 1,
      a = this.parts,
      [l, d] = W(t, e);
    if (
      ((this.el = J.createElement(l, r)),
      (G.currentNode = this.el.content),
      2 === e || 3 === e)
    ) {
      const t = this.el.content.firstChild;
      t.replaceWith(...t.childNodes);
    }
    for (; null !== (i = G.nextNode()) && a.length < n; ) {
      if (1 === i.nodeType) {
        if (i.hasAttributes())
          for (const t of i.getAttributeNames())
            if (t.endsWith(w)) {
              const e = d[s++],
                r = i.getAttribute(t).split(E),
                n = /([.?@])?(.*)/.exec(e);
              (a.push({
                type: 1,
                index: o,
                name: n[2],
                strings: r,
                ctor:
                  "." === n[1] ? Y : "?" === n[1] ? tt : "@" === n[1] ? et : X,
              }),
                i.removeAttribute(t));
            } else
              t.startsWith(E) &&
                (a.push({ type: 6, index: o }), i.removeAttribute(t));
        if (z.test(i.tagName)) {
          const t = i.textContent.split(E),
            e = t.length - 1;
          if (e > 0) {
            i.textContent = x ? x.emptyScript : "";
            for (let r = 0; r < e; r++)
              (i.append(t[r], R()),
                G.nextNode(),
                a.push({ type: 2, index: ++o }));
            i.append(t[e], R());
          }
        }
      } else if (8 === i.nodeType)
        if (i.data === C) a.push({ type: 2, index: o });
        else {
          let t = -1;
          for (; -1 !== (t = i.data.indexOf(E, t + 1)); )
            (a.push({ type: 7, index: o }), (t += E.length - 1));
        }
      o++;
    }
  }
  static createElement(t, e) {
    const r = P.createElement("template");
    return ((r.innerHTML = t), r);
  }
}
function K(t, e, r = t, i) {
  if (e === D) return e;
  let o = void 0 !== i ? r._$Co?.[i] : r._$Cl;
  const s = M(e) ? void 0 : e._$litDirective$;
  return (
    o?.constructor !== s &&
      (o?._$AO?.(!1),
      void 0 === s ? (o = void 0) : ((o = new s(t)), o._$AT(t, r, i)),
      void 0 !== i ? ((r._$Co ??= [])[i] = o) : (r._$Cl = o)),
    void 0 !== o && (e = K(t, o._$AS(t, e.values), o, i)),
    e
  );
}
class Z {
  constructor(t, e) {
    ((this._$AV = []), (this._$AN = void 0), (this._$AD = t), (this._$AM = e));
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const {
        el: { content: e },
        parts: r,
      } = this._$AD,
      i = (t?.creationScope ?? P).importNode(e, !0);
    G.currentNode = i;
    let o = G.nextNode(),
      s = 0,
      n = 0,
      a = r[0];
    for (; void 0 !== a; ) {
      if (s === a.index) {
        let e;
        (2 === a.type
          ? (e = new Q(o, o.nextSibling, this, t))
          : 1 === a.type
            ? (e = new a.ctor(o, a.name, a.strings, this, t))
            : 6 === a.type && (e = new rt(o, this, t)),
          this._$AV.push(e),
          (a = r[++n]));
      }
      s !== a?.index && ((o = G.nextNode()), s++);
    }
    return ((G.currentNode = P), i);
  }
  p(t) {
    let e = 0;
    for (const r of this._$AV)
      (void 0 !== r &&
        (void 0 !== r.strings
          ? (r._$AI(t, r, e), (e += r.strings.length - 2))
          : r._$AI(t[e])),
        e++);
  }
}
class Q {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, r, i) {
    ((this.type = 2),
      (this._$AH = B),
      (this._$AN = void 0),
      (this._$AA = t),
      (this._$AB = e),
      (this._$AM = r),
      (this.options = i),
      (this._$Cv = i?.isConnected ?? !0));
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return (void 0 !== e && 11 === t?.nodeType && (t = e.parentNode), t);
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    ((t = K(this, t, e)),
      M(t)
        ? t === B || null == t || "" === t
          ? (this._$AH !== B && this._$AR(), (this._$AH = B))
          : t !== this._$AH && t !== D && this._(t)
        : void 0 !== t._$litType$
          ? this.$(t)
          : void 0 !== t.nodeType
            ? this.T(t)
            : ((t) => U(t) || "function" == typeof t?.[Symbol.iterator])(t)
              ? this.k(t)
              : this._(t));
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), (this._$AH = this.O(t)));
  }
  _(t) {
    (this._$AH !== B && M(this._$AH)
      ? (this._$AA.nextSibling.data = t)
      : this.T(P.createTextNode(t)),
      (this._$AH = t));
  }
  $(t) {
    const { values: e, _$litType$: r } = t,
      i =
        "number" == typeof r
          ? this._$AC(t)
          : (void 0 === r.el &&
              (r.el = J.createElement(V(r.h, r.h[0]), this.options)),
            r);
    if (this._$AH?._$AD === i) this._$AH.p(e);
    else {
      const t = new Z(i, this),
        r = t.u(this.options);
      (t.p(e), this.T(r), (this._$AH = t));
    }
  }
  _$AC(t) {
    let e = I.get(t.strings);
    return (void 0 === e && I.set(t.strings, (e = new J(t))), e);
  }
  k(t) {
    U(this._$AH) || ((this._$AH = []), this._$AR());
    const e = this._$AH;
    let r,
      i = 0;
    for (const o of t)
      (i === e.length
        ? e.push((r = new Q(this.O(R()), this.O(R()), this, this.options)))
        : (r = e[i]),
        r._$AI(o),
        i++);
    i < e.length && (this._$AR(r && r._$AB.nextSibling, i), (e.length = i));
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const e = t.nextSibling;
      (t.remove(), (t = e));
    }
  }
  setConnected(t) {
    void 0 === this._$AM && ((this._$Cv = t), this._$AP?.(t));
  }
}
class X {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, r, i, o) {
    ((this.type = 1),
      (this._$AH = B),
      (this._$AN = void 0),
      (this.element = t),
      (this.name = e),
      (this._$AM = i),
      (this.options = o),
      r.length > 2 || "" !== r[0] || "" !== r[1]
        ? ((this._$AH = Array(r.length - 1).fill(new String())),
          (this.strings = r))
        : (this._$AH = B));
  }
  _$AI(t, e = this, r, i) {
    const o = this.strings;
    let s = !1;
    if (void 0 === o)
      ((t = K(this, t, e, 0)),
        (s = !M(t) || (t !== this._$AH && t !== D)),
        s && (this._$AH = t));
    else {
      const i = t;
      let n, a;
      for (t = o[0], n = 0; n < o.length - 1; n++)
        ((a = K(this, i[r + n], e, n)),
          a === D && (a = this._$AH[n]),
          (s ||= !M(a) || a !== this._$AH[n]),
          a === B ? (t = B) : t !== B && (t += (a ?? "") + o[n + 1]),
          (this._$AH[n] = a));
    }
    s && !i && this.j(t);
  }
  j(t) {
    t === B
      ? this.element.removeAttribute(this.name)
      : this.element.setAttribute(this.name, t ?? "");
  }
}
class Y extends X {
  constructor() {
    (super(...arguments), (this.type = 3));
  }
  j(t) {
    this.element[this.name] = t === B ? void 0 : t;
  }
}
class tt extends X {
  constructor() {
    (super(...arguments), (this.type = 4));
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== B);
  }
}
class et extends X {
  constructor(t, e, r, i, o) {
    (super(t, e, r, i, o), (this.type = 5));
  }
  _$AI(t, e = this) {
    if ((t = K(this, t, e, 0) ?? B) === D) return;
    const r = this._$AH,
      i =
        (t === B && r !== B) ||
        t.capture !== r.capture ||
        t.once !== r.once ||
        t.passive !== r.passive,
      o = t !== B && (r === B || i);
    (i && this.element.removeEventListener(this.name, this, r),
      o && this.element.addEventListener(this.name, this, t),
      (this._$AH = t));
  }
  handleEvent(t) {
    "function" == typeof this._$AH
      ? this._$AH.call(this.options?.host ?? this.element, t)
      : this._$AH.handleEvent(t);
  }
}
class rt {
  constructor(t, e, r) {
    ((this.element = t),
      (this.type = 6),
      (this._$AN = void 0),
      (this._$AM = e),
      (this.options = r));
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    K(this, t);
  }
}
const it = A.litHtmlPolyfillSupport;
(it?.(J, Q), (A.litHtmlVersions ??= []).push("3.3.1"));
const ot = globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ class st extends v {
  constructor() {
    (super(...arguments),
      (this.renderOptions = { host: this }),
      (this._$Do = void 0));
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return ((this.renderOptions.renderBefore ??= t.firstChild), t);
  }
  update(t) {
    const e = this.render();
    (this.hasUpdated || (this.renderOptions.isConnected = this.isConnected),
      super.update(t),
      (this._$Do = ((t, e, r) => {
        const i = r?.renderBefore ?? e;
        let o = i._$litPart$;
        if (void 0 === o) {
          const t = r?.renderBefore ?? null;
          i._$litPart$ = o = new Q(e.insertBefore(R(), t), t, void 0, r ?? {});
        }
        return (o._$AI(t), o);
      })(e, this.renderRoot, this.renderOptions)));
  }
  connectedCallback() {
    (super.connectedCallback(), this._$Do?.setConnected(!0));
  }
  disconnectedCallback() {
    (super.disconnectedCallback(), this._$Do?.setConnected(!1));
  }
  render() {
    return D;
  }
}
((st._$litElement$ = !0),
  (st.finalized = !0),
  ot.litElementHydrateSupport?.({ LitElement: st }));
const nt = ot.litElementPolyfillSupport;
(nt?.({ LitElement: st }), (ot.litElementVersions ??= []).push("4.2.1"));
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const at = 2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ class lt {
  constructor(t) {}
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, e, r) {
    ((this._$Ct = t), (this._$AM = e), (this._$Ci = r));
  }
  _$AS(t, e) {
    return this.update(t, e);
  }
  update(t, e) {
    return this.render(...e);
  }
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const dt = (t, e) => {
    const r = t._$AN;
    if (void 0 === r) return !1;
    for (const t of r) (t._$AO?.(e, !1), dt(t, e));
    return !0;
  },
  ht = (t) => {
    let e, r;
    do {
      if (void 0 === (e = t._$AM)) break;
      ((r = e._$AN), r.delete(t), (t = e));
    } while (0 === r?.size);
  },
  pt = (t) => {
    for (let e; (e = t._$AM); t = e) {
      let r = e._$AN;
      if (void 0 === r) e._$AN = r = new Set();
      else if (r.has(t)) break;
      (r.add(t), mt(e));
    }
  };
function gt(t) {
  void 0 !== this._$AN
    ? (ht(this), (this._$AM = t), pt(this))
    : (this._$AM = t);
}
function ct(t, e = !1, r = 0) {
  const i = this._$AH,
    o = this._$AN;
  if (void 0 !== o && 0 !== o.size)
    if (e)
      if (Array.isArray(i))
        for (let t = r; t < i.length; t++) (dt(i[t], !1), ht(i[t]));
      else null != i && (dt(i, !1), ht(i));
    else dt(this, t);
}
const mt = (t) => {
  t.type == at && ((t._$AP ??= ct), (t._$AQ ??= gt));
};
class ut extends lt {
  constructor() {
    (super(...arguments), (this._$AN = void 0));
  }
  _$AT(t, e, r) {
    (super._$AT(t, e, r), pt(this), (this.isConnected = t._$AU));
  }
  _$AO(t, e = !0) {
    (t !== this.isConnected &&
      ((this.isConnected = t),
      t ? this.reconnected?.() : this.disconnected?.()),
      e && (dt(this, t), ht(this)));
  }
  setValue(t) {
    if (((t) => void 0 === t.strings)(this._$Ct)) this._$Ct._$AI(t, this);
    else {
      const e = [...this._$Ct._$AH];
      ((e[this._$Ci] = t), this._$Ct._$AI(e, this, 0));
    }
  }
  disconnected() {}
  reconnected() {}
}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ class bt {}
const ft = new WeakMap(),
  $t = (
    (t) =>
    (...e) => ({ _$litDirective$: t, values: e })
  )(
    class extends ut {
      render(t) {
        return B;
      }
      update(t, [e]) {
        const r = e !== this.G;
        return (
          r && void 0 !== this.G && this.rt(void 0),
          (r || this.lt !== this.ct) &&
            ((this.G = e),
            (this.ht = t.options?.host),
            this.rt((this.ct = t.element))),
          B
        );
      }
      rt(t) {
        if ((this.isConnected || (t = void 0), "function" == typeof this.G)) {
          const e = this.ht ?? globalThis;
          let r = ft.get(e);
          (void 0 === r && ((r = new WeakMap()), ft.set(e, r)),
            void 0 !== r.get(this.G) && this.G.call(this.ht, void 0),
            r.set(this.G, t),
            void 0 !== t && this.G.call(this.ht, t));
        } else this.G.value = t;
      }
      get lt() {
        return "function" == typeof this.G
          ? ft.get(this.ht ?? globalThis)?.get(this.G)
          : this.G?.value;
      }
      disconnected() {
        this.lt === this.ct && this.rt(void 0);
      }
      reconnected() {
        this.rt(this.ct);
      }
    },
  ),
  _t = L`<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  version="1.1"
  id="Layer_1"
  x="0px"
  y="0px"
  width="32.537px"
  height="32.537px"
  viewBox="0.104 0.104 32.537 32.537"
  enable-background="new 0.104 0.104 32.537 32.537"
  xml:space="preserve"
>
  <path
    fill="none"
    stroke="#FFFFFF"
    stroke-width="3.3893"
    stroke-miterlimit="10"
    d="M29.931,16.373c0,7.489-6.068,13.56-13.558,13.56c-7.483,0-13.557-6.072-13.557-13.56c0-7.486,6.074-13.554,13.557-13.554C23.862,2.819,29.931,8.887,29.931,16.373z"
  />
  <line
    fill="none"
    stroke="#FFFFFF"
    stroke-width="3.3893"
    stroke-miterlimit="10"
    x1="0.104"
    y1="16.373"
    x2="32.642"
    y2="16.373"
  />
  <line
    fill="none"
    stroke="#FFFFFF"
    stroke-width="3.3893"
    stroke-miterlimit="10"
    x1="16.373"
    y1="0.104"
    x2="16.373"
    y2="32.642"
  />
  <path
    fill="none"
    stroke="#FFFFFF"
    stroke-width="3.3893"
    stroke-miterlimit="10"
    d="M24.508,16.373c0,4.496-3.638,8.135-8.135,8.135c-4.491,0-8.135-3.638-8.135-8.135c0-4.489,3.644-8.135,8.135-8.135C20.869,8.239,24.508,11.884,24.508,16.373z"
  />
  <path
    fill="none"
    stroke="#000000"
    stroke-width="0.6778"
    stroke-miterlimit="10"
    d="M29.931,16.373c0,7.489-6.068,13.56-13.558,13.56c-7.483,0-13.557-6.072-13.557-13.56c0-7.486,6.074-13.554,13.557-13.554C23.862,2.819,29.931,8.887,29.931,16.373z"
  />
  <line
    fill="none"
    stroke="#000000"
    stroke-width="0.6778"
    stroke-miterlimit="10"
    x1="0.104"
    y1="16.373"
    x2="32.642"
    y2="16.373"
  />
  <line
    fill="none"
    stroke="#000000"
    stroke-width="0.6778"
    stroke-miterlimit="10"
    x1="16.373"
    y1="0.104"
    x2="16.373"
    y2="32.642"
  />
  <path
    d="M24.508,16.373c0,4.496-3.638,8.135-8.135,8.135c-4.491,0-8.135-3.638-8.135-8.135c0-4.489,3.644-8.135,8.135-8.135C20.869,8.239,24.508,11.884,24.508,16.373"
  />
  <line
    fill="none"
    stroke="#FFFFFF"
    stroke-width="0.6778"
    stroke-miterlimit="10"
    x1="8.239"
    y1="16.373"
    x2="24.508"
    y2="16.373"
  />
  <line
    fill="none"
    stroke="#FFFFFF"
    stroke-width="0.6778"
    stroke-miterlimit="10"
    x1="16.373"
    y1="8.239"
    x2="16.373"
    y2="24.508"
  />
</svg>`;
class yt extends st {
  #t = null;
  static properties = {
    name: { type: String, reflect: !0 },
    index: { type: Number },
    width: { type: String, reflect: !0 },
    height: { type: String, reflect: !0 },
    bleed: { type: String },
    margin: { type: String },
    marks: { type: String },
  };
  static styles = s`
    body {
      margin: 0;
      padding: 0;
    }
    *,
    * * {
      box-sizing: border-box;
    }

    :host {

      --paged-mark-color: black;
      --paged-bleed: 0mm;
      --paged-width: 210mm;
      --paged-height: 297mm;

      width: calc(var(--paged-bleed) + var(--paged-width) + var(--paged-bleed));
      height: calc(var(--paged-bleed) + var(--paged-height) + var(--paged-bleed));
      overflow: hidden;
      break-after: page;
      display: grid;
      margin: 0;
      padding: 0;

      grid-template-rows:
        [bleed-top-start] var(--paged-bleed, 0)
        [bleed-top-end margin-top-start] var(--paged-margin-top , 2in)
        [margin-top-end page-area-start] minmax(1px, 1fr)
        [page-area-end margin-bottom-start] var(--paged-margin-bottom, 2in)
        [margin-bottom-end bleed-bottom-start] var(--paged-bleed, 0)
        [bleed-bottom-end];

      grid-template-columns:
        [bleed-left-start] var(--paged-bleed, 0)
        [bleed-left-end margin-left-start] var(--paged-margin-left, 2in)
        [margin-left-end page-area-start] 1fr
        [page-area-end margin-right-start] var(--paged-margin-right, 2in)
        [margin-right-end bleed-right-start] var(--paged-bleed, 0)
        [bleed-right-end];

      /*  ==> dont need template area with template columns. (we should keep either one or the other
      //   grid-template-areas:
      //     "bleed-top bleed-top bleed-top bleed-top bleed-top"
      //     "bleed-left margin-top-left-corner margin-top margin-top-right-corner bleed-right"
      //     "bleed-left margin-left page-area margin-right bleed-right"
      //     "bleed-left margin-bottom-left-corner margin-bottom margin-bottom-right-corner bleed-right";
      //     "bleed-bottom bleed-bottom bleed-bottom bleed-bottom bleed-bottom ";
      //     */
    }

    // ::target(top) {
    // grid-area: margin-top;
    // }

    .page-area {
      grid-column: page-area-start / page-area-end;
      grid-row: page-area-start / page-area-end;
      /*the page-area has an overflow:hidden to follow the W3C specifications, but it can be overriden with the author css.*/
      overflow:hidden;
    }

    @media screen {
      :host {
        outline: 1px solid gainsboro;
        margin: 2rem auto;
      }
    }

    .page-margins, 
    .page-marks {
      display: contents;
    }

    .paged-crop {
      width: 100%;
      height:100%
      background: black;
    }

    #paged-crop-t,
    #paged-crop-b {
        grid-column: 2/5;
        grid-row: 1;
        height: 10px;
        border-left: 2px solid var(--paged-mark-color);
        border-right: 2px solid var(--paged-mark-color);
    }

    #paged-crop-b {
      grid-row: 5;
      align-self: end;
    }

    #paged-crop-r,
    #paged-crop-l {
        grid-row: 2/5;
        grid-column: 1;
        width: 10px;
        height: 100%;
        border-top: 2px solid var(--paged-mark-color);
        border-bottom: 2px solid var(--paged-mark-color);
    }

    #paged-crop-r {
      grid-column: 5;
      align-self: end;
      justify-self: end;
    }

    .paged-cross {
      width: 4mm;
      height: auto;
      align-self: center;
      justify-self: center;
      svg {
        width: 100%;
        height: auto;
      }
    }

    #paged-cross-t {
      grid-column: 3;
      grid-row: 1;
    }
    #paged-cross-b {
      grid-column: 3;
      grid-row: 5;
    }
    #paged-cross-l {
      grid-column: 1;
      grid-row: 3;
    }
    #paged-cross-r {
      grid-column: 5;
      grid-row: 3;
    }

    /*
      Make slotted content of page-margins, and default content
      render as a subgrid;
     */
    .page-margins slot *,
    .page-margins ::slotted(*) {
      grid-template-columns: subgrid;
      grid-template-rows: subgrid;
      grid-column: margin-left-start / margin-right-end;
      grid-row: margin-top-start / margin-bottom-end;
    }
  `;
  constructor() {
    (super(),
      (this.index = null),
      (this.width = "210mm"),
      (this.height = "297mm"),
      (this.name = ""),
      (this.bleed = "0mm"),
      (this.marks = ""),
      (this.margin = ""));
  }
  updated(t) {
    ((t.has("width") || t.has("height") || t.has("bleed") || t.has("margin")) &&
      this.#e(),
      (t.has("name") || t.has("width") || t.has("height") || t.has("bleed")) &&
        this.#r());
  }
  connectedCallback() {
    if (
      (super.connectedCallback(),
      !this.hasAttribute("name") || !this.name?.trim())
    ) {
      const t = `page-${crypto.randomUUID()}`;
      this.name = t;
    }
    (((this.width && !CSS.supports("width", this.width)) || !this.width) &&
      (console.log("there is no width for the page, using 210mm"),
      (this.width = "210mm")),
      ((this.height && !CSS.supports("height", this.height)) || !this.height) &&
        (console.log("there is no height for the page, using 210mm"),
        (this.height = "297mm")),
      (this.bleed && "0" != this.bleed) || (this.bleed = "0mm"),
      this.#e(),
      this.#r(),
      this.#i());
  }
  static globalPrintStylesApplied = !1;
  #i() {
    if (yt.globalPrintStylesApplied) return;
    yt.globalPrintStylesApplied = !0;
    const t = new CSSStyleSheet();
    (t.replaceSync(
      "\n    @media print {\n      body {\n        margin: 0 !important;\n        padding: 0 !important;\n      }\n    }\n  ",
    ),
      (document.adoptedStyleSheets = [...document.adoptedStyleSheets, t]));
  }
  #e() {
    (this.style.setProperty("--paged-width", this.width),
      this.style.setProperty("--paged-height", this.height),
      this.style.setProperty("--paged-bleed", this.bleed));
    const t = (function (t = "0") {
      const e = t.trim().split(/\s+/);
      switch (e.length) {
        case 4:
          return { top: e[0], right: e[1], bottom: e[2], left: e[3] };
        case 3:
          return { top: e[0], right: e[1], bottom: e[2], left: e[1] };
        case 2:
          return { top: e[0], right: e[1], bottom: e[0], left: e[1] };
        default:
          return { top: e[0], right: e[0], bottom: e[0], left: e[0] };
      }
    })(this.margin);
    (this.style.setProperty("--paged-margin-top", t.top),
      this.style.setProperty("--paged-margin-right", t.right),
      this.style.setProperty("--paged-margin-bottom", t.bottom),
      this.style.setProperty("--paged-margin-left", t.left));
  }
  #r() {
    const t = new CSSStyleSheet();
    (t.replaceSync(
      `\n    @page ${this.name} {\n      margin: 0;\n      size:\n        calc(${this.bleed} + ${this.width} + ${this.bleed})\n        calc(${this.bleed} + ${this.height} + ${this.bleed});\n    }\n\n    [name="${this.name}"] {\n      page: ${this.name};\n    }\n  `,
    ),
      this.#t &&
        (document.adoptedStyleSheets = document.adoptedStyleSheets.filter(
          (t) => t !== this.#t,
        )),
      (document.adoptedStyleSheets = [...document.adoptedStyleSheets, t]),
      (this.#t = t));
  }
  render() {
    const t = [],
      e = [];
    return (
      this.marks?.includes("cross") &&
        "0mm" != this.bleed &&
        (t.push(L`<div class="paged-cross" id="paged-cross-t">${_t}</div>`),
        t.push(L`<div class="paged-cross" id="paged-cross-r">${_t}</div>`),
        t.push(L`<div class="paged-cross" id="paged-cross-b">${_t}</div>`),
        t.push(L`<div class="paged-cross" id="paged-cross-l">${_t}</div>`)),
      this.marks?.includes("crop") &&
        "0mm" != this.bleed &&
        (e.push(L`<div class="paged-crop" id="paged-crop-t"></div>`),
        e.push(L`<div class="paged-crop" id="paged-crop-r"></div>`),
        e.push(L`<div class="paged-crop" id="paged-crop-b"></div>`),
        e.push(L`<div class="paged-crop" id="paged-crop-l"></div>`)),
      L`
      <div class="page-marks">${t} ${e}</div>
      <div class="page-margins">
        <slot name="margins">
          <paged-margins
            exportparts="margin-box, top, right, bottom, left,
            margin-box-group, margin-box-group-top, margin-box-group-right,
            margin-box-group-bottom, margin-box-group-left,
            top-left-corner, top-left, top-center, top-right, top-right-corner,
            left-top, left-middle, left-bottom,
            right-top, right-middle, right-bottom,
            bottom-left-corner, bottom-left, bottom-center, bottom-right,
            bottom-right-corner"
          >
          </paged-margins>
        </slot>
      </div>
      <div class="page-area" part="page-area">
        <slot></slot>
      </div>
    `
    );
  }
}
customElements.define("paged-page", yt);
customElements.define(
  "paged-document",
  class extends st {
    static properties = { pages: { type: Array } };
    constructor() {
      (super(), (this.pages = new Array()), (this.pagesTemplate = Array()));
    }
    connectedCallback() {
      super.connectedCallback();
    }
    addPage() {
      let t = { ref: new bt() };
      (this.pages.push(t),
        this.pagesTemplate.push(L`<paged-page
        ${$t(t.ref)}
        index="${this.pagesTemplate.length + 1}"
      ></paged-page>`),
        this.requestUpdate());
    }
    render() {
      return L` <slot> ${this.pagesTemplate} </slot> `;
    }
  },
);
class vt extends st {
  constructor() {
    super();
  }
  static styles = s`
    :host {
      --paged-margin-top: 15mm;
      --paged-margin-right: 15mm;
      --paged-margin-bottom: 15mm;
      --paged-margin-left: 15mm;

      display: grid;

      grid-template-columns: 
        [margin-left-start] var(--paged-margin-left)
        [margin-left-end page-area-start] 1fr
        [margin-right-start page-area-end] var(--paged-margin-right)
        [margin-right-end];
      
      grid-template-rows:
        [margin-top-start] var(--paged-margin-top)
        [margin-top-end page-area-start] 1fr
        [margin-bottom-start page-area-end] var(--paged-margin-bottom)
        [margin-bottom-end];
    }

    #top-left-corner {
      grid-row: margin-top-start;
      grid-column: margin-left-start;
    }

    #top {
      grid-row: margin-top-start;
      grid-column: page-area-start;
    }

    #top-right-corner {
      grid-row: margin-top-start;
      grid-column: margin-right-start;
    }

    #right {
      grid-row: page-area-start;
      grid-column: margin-right-start;
    }

    #bottom-left-corner {
      grid-row: margin-bottom-start;
      grid-column: margin-left-start;
    }

    #bottom {
      grid-row: margin-bottom-start;
      grid-column: page-area-start;
    }

    #bottom-right-corner {
      grid-row: margin-bottom-start;
      grid-column: margin-right-start;
    }

    #left {
      grid-row: page-area-start;
      grid-column: margin-left-start;
    }

    paged-margin-box {
      flex-grow: 1;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    #top,
    #bottom {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
    }
    
    #left,
    #right {
      display: grid;
      grid-template-rows: 1fr 1fr 1fr;
    }

    #top-left,
    #bottom-left {
      text-align: left;
      justify-content: start;
    }

    #top-right,
    #bottom-right {
      text-align: right;
      justify-content: end;
    }

    #left-top,
    #right-top {
      align-items: start;
    }

    #left-bottom,
    #right-bottom {
      align-items: end;
    }
  `;
  get marginBoxes() {
    return this.renderRoot
      ? {
          topLeftCorner:
            this.renderRoot.querySelector("#top-left-corner") ?? null,
          topLeft: this.renderRoot.querySelector("#top-left") ?? null,
          topCenter: this.renderRoot.querySelector("#top-center") ?? null,
          topRight: this.renderRoot.querySelector("#top-right") ?? null,
          topRightCorner:
            this.renderRoot.querySelector("#top-right-corner") ?? null,
          leftTop: this.renderRoot.querySelector("#left-top") ?? null,
          leftMiddle: this.renderRoot.querySelector("#left-middle") ?? null,
          leftBottom: this.renderRoot.querySelector("#left-bottom") ?? null,
          rightTop: this.renderRoot.querySelector("#right-top") ?? null,
          rightMiddle: this.renderRoot.querySelector("#right-middle") ?? null,
          rightBottom: this.renderRoot.querySelector("#right-bottom") ?? null,
          bottomLeftCorner:
            this.renderRoot.querySelector("#bottom-left-corner") ?? null,
          bottomLeft: this.renderRoot.querySelector("#bottom-left") ?? null,
          bottomCenter: this.renderRoot.querySelector("#bottom-center") ?? null,
          bottomRight: this.renderRoot.querySelector("#bottom-right") ?? null,
          bottomRightCorner:
            this.renderRoot.querySelector("#bottom-right-corner") ?? null,
        }
      : null;
  }
  render() {
    return L`
      <paged-margin-box id="top-left-corner" part="margin-box top left corner top-left-corner">
        <slot name="top-left-corner"></slot>
      </paged-margin-box>

      <div id="top" part="margin-box-group margin-box-group-top">
        <paged-margin-box id="top-left" part="margin-box top top-left">
          <slot name="top-left"></slot>
        </paged-margin-box>
        <paged-margin-box id="top-center" part="margin-box top top-center">
          <slot name="top-center"></slot>
        </paged-margin-box>
        <paged-margin-box id="top-right" part="margin-box top top-right">
          <slot name="top-right"></slot>
        </paged-margin-box>
      </div>

      <paged-margin-box id="top-right-corner" part="margin-box top right corner top-right-corner">
        <slot name="top-right-corner"></slot>
      </paged-margin-box>
      
      <div id="left" part="margin-box-group margin-box-group-left">
        <paged-margin-box id="left-top" part="margin-box left left-top">
          <slot name="left-top"></slot>
        </paged-margin-box>
        <paged-margin-box id="left-middle" part="margin-box left left-middle">
          <slot name="left-middle"></slot>
        </paged-margin-box>
        <paged-margin-box id="left-bottom" part="margin-box left left-bottom">
          <slot name="left-bottom"></slot>
        </paged-margin-box>
      </div>

      <div id="right" part="margin-box-group margin-box-group-right">
        <paged-margin-box id="right-top" part="margin-box right right-top">
          <slot name="right-top"></slot>
        </paged-margin-box>
        <paged-margin-box id="right-middle" part="margin-box right right-middle">
          <slot name="right-middle"></slot>
        </paged-margin-box>
        <paged-margin-box id="right-bottom" part="margin-box right right-bottom">
          <slot name="right-bottom"></slot>
        </paged-margin-box>
      </div>
      
      <paged-margin-box id="bottom-left-corner" part="margin-box bottom left corner bottom-left-corner">
        <slot name="bottom-left-corner"></slot>
      </paged-margin-box>
      
      <div id="bottom" part="margin-box-group margin-box-group-bottom">
        <paged-margin-box id="bottom-left" part="margin-box bottom bottom-left">
          <slot name="bottom-left"></slot>
        </paged-margin-box>
        <paged-margin-box id="bottom-center" part="margin-box bottom bottom-center">
          <slot name="bottom-center"></slot>
        </paged-margin-box>
        <paged-margin-box id="bottom-right" part="margin-box bottom bottom-right">
          <slot name="bottom-right"></slot>
        </paged-margin-box>
      </div>

      <paged-margin-box id="bottom-right-corner" part="margin-box bottom right corner bottom-right-corner">
        <slot name="bottom-right-corner"></slot>
      </paged-margin-box>
    `;
  }
}
(customElements.define(
  "paged-margin-content",
  class extends st {
    constructor() {
      super();
    }
    render() {
      return L`<slot></slot>`;
    }
  },
),
  customElements.define(
    "paged-margin-box",
    class extends st {
      constructor() {
        super();
      }
      get slottedNodes() {
        return (
          this.renderRoot
            .querySelector("slot")
            .assignedNodes({ flatten: !0 }) ?? null
        );
      }
      get slottedElements() {
        return (
          this.renderRoot
            .querySelector("slot")
            .assignedElements({ flatten: !0 }) ?? null
        );
      }
      render() {
        return L`<slot></slot>`;
      }
    },
  ),
  customElements.define("paged-margins", vt));
class At extends st {
  static styles = s`
    body {
      margin: 0;
      padding: 0;
    }
  `;
  constructor() {
    super();
  }
  connectedCallback() {
    super.connectedCallback();
  }
  render() {
    return L`
      <slot>
        <paged-document></paged-document>
      </slot>
    `;
  }
}
customElements.define("paged-preview", At);
export { At as PagedPreview };
//# sourceMappingURL=PagedPreview.js.map
