var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "cl-dark" : scheme === "light" ? "cl-light" : "cl-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("cl-kit-font", on), document.getElementById("cl-fonts")) return;
  const link = document.createElement("link");
  link.id = "cl-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("cl-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--cl-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".cl-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".cl-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#0f2a33; --ink-soft:#2f4b54; --muted:#71878d; --line:#d6e8eb; --page:#f2fafb; --card:#ffffff; --soft:#e1f2f4; --soft-2:#cde6ea; --accent:#0aa5b8; --accent-2:#a3d63b;", DARK = "--ink:#eaf6f8; --ink-soft:#c6dde1; --muted:#8eabb1; --line:rgba(234,246,248,.13); --page:#0b1a1f; --card:#13262c; --soft:#1a3038; --soft-2:#223b44; --accent:#2cc3d6; --accent-2:#b8e65a;", baseCss = `
html[data-lp-editing="0"] .cl-empty, html[data-lp-editing="0"] .cl-hint { display: none !important; }
.cl-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.cl-host) { background: #f2fafb; }
html.cl-mode-light { ${LIGHT} }
html.cl-mode-dark { ${DARK} }
html.cl-mode-dark body:has(.cl-host) { background: #0b1a1f; }
.component-card:has(> .cl-host:not(:empty)) { min-height: 0; }
.cl-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--cl-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.cl-kit-font .cl-root { --display:'Noto Kufi Arabic', system-ui, sans-serif; --sans:'Noto Kufi Arabic', system-ui, sans-serif; font-family: var(--sans); }
.cl-root.cl-light { ${LIGHT} }
.cl-root.cl-dark, html.cl-mode-dark .cl-root.cl-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.cl-mode-light) body:has(.cl-host) { background: #0b1a1f; }
  html:not(.cl-mode-light) .cl-root.cl-auto { ${DARK} }
}
.cl-root *, .cl-root *::before, .cl-root *::after { box-sizing: border-box; }
.cl-root img { max-width: 100%; display: block; }
.cl-root :where(a) { color: inherit; text-decoration: none; }
.cl-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.cl-root :where(ul, ol) { padding: 0; list-style: none; }
.cl-root :where(button, a, input, select, textarea) { font: inherit; }
.cl-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.cl-sec { padding-block: clamp(56px, 8vw, 112px); }
.cl-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.cl-head.is-start { margin-inline: 0; text-align: start; }
.cl-lead { color: var(--muted); margin-top: 10px; }
.cl-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.cl-root a.cl-btn, .cl-root button.cl-btn { color: var(--color-primary-reverse, #fff); }
.cl-root a.cl-btn.ghost, .cl-root button.cl-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.cl-root a.cl-btn.ghost:hover, .cl-root button.cl-btn.ghost:hover { border-color: var(--ink); }
.cl-root a.cl-btn.light, .cl-root button.cl-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.cl-btn:focus-visible, .cl-root a:focus-visible, .cl-root button:focus-visible, .cl-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.cl-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.cl-rev.in { opacity: 1; transform: none; }
.cl-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.cl-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.cl-hint { font-size: .72rem; color: var(--muted); }
.cl-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 10px; color: var(--accent); font-size: .84rem; font-weight: 700; }
.cl-kicker::before { content: ""; width: 14px; height: 14px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #fff, currentColor); }
.cl-h2 { font-family: var(--display); font-weight: 800; font-size: clamp(1.9rem, 4.2vw, 2.9rem); line-height: 1.4; }
.cl-btn { border-radius: 999px; padding-inline: 30px; font-weight: 700; }
.cl-btn:hover { transform: translateY(-2px); filter: brightness(1.05); }
.cl-card { background: var(--card); border-radius: 28px; }
@media (prefers-reduced-motion: reduce) {
  .cl-rev { opacity: 1; transform: none; transition: none; }
  .cl-root *, .cl-root *::before, .cl-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="cl-head ${extra}">
    ${kicker ? html`<p class="cl-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="cl-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="cl-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="cl-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function mount(host, id, css2) {
  host.classList.add("cl-host"), injectFonts(), injectStyles("cl-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.cl-sc { display: grid; gap: 24px; align-items: center; }
@container (min-width: 900px) { .cl-sc { grid-template-columns: 1.1fr .9fr; } }
.cl-sc-pic { position: relative; aspect-ratio: 4 / 3; border-radius: 30px; overflow: hidden; background: var(--soft); --p: 50%; }
.cl-sc-pic > img, .cl-sc-pic > .cl-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.cl-sc-before { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--p)) 0 0); }
.cl-sc-before img, .cl-sc-before .cl-ph { width: 100%; height: 100%; object-fit: cover; filter: grayscale(.7) sepia(.45) brightness(.78) contrast(.9) blur(.4px); }
.cl-sc-line { position: absolute; top: 0; bottom: 0; left: var(--p); width: 4px; margin-left: -2px; background: #fff; pointer-events: none; }
.cl-sc-line::after { content: "⇆"; position: absolute; top: 50%; left: 50%; display: grid; place-items: center; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; background: #fff; color: var(--accent); font-weight: 800; }
.cl-sc-pic input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: ew-resize; direction: ltr; }
.cl-sc-tag { position: absolute; top: 14px; padding: 4px 12px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .78rem; pointer-events: none; }
.cl-sc-tag.is-b { left: 14px; }
.cl-sc-tag.is-a { right: 14px; background: var(--accent); }
.cl-sc-list { display: grid; gap: 12px; }
.cl-sc-list blockquote { margin: 0; padding: 16px 18px; border-radius: 22px; background: var(--card); }
.cl-sc-list cite { display: block; margin-top: 6px; font-style: normal; color: var(--muted); font-size: .84rem; }`, _ShineCompare = class _ShineCompare extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.pos = 50;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "cl-shine-compare", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), text: localizedString(row.text) })).filter((row) => row.text), title = localizedString(cfg.title);
    return html`<section id="results" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        <div class="cl-sc">
          <div class="cl-sc-pic cl-rev" style=${`--p:${this.pos}%`}>
            ${img(cfg.image, title)}
            <div class="cl-sc-before" aria-hidden="true">${img(cfg.image, "")}</div>
            <span class="cl-sc-line" aria-hidden="true"></span>
            <span class="cl-sc-tag is-b">${t({ ar: "قبل", en: "Before" })}</span><span class="cl-sc-tag is-a">${t({ ar: "بعد", en: "After" })}</span>
            <input type="range" min="0" max="100" .value=${String(this.pos)} aria-label=${t({ ar: "قارن قبل وبعد", en: "Compare before and after" })} @input=${(e) => {
      this.pos = Number(e.target.value);
    }} />
          </div>
          ${items.length ? html`<div class="cl-sc-list cl-rev" style="--i:1">${items.map((row) => html`<blockquote>${row.text}<cite>${row.name}</cite></blockquote>`)}</div>` : nothing}
        </div>
        ${localizedString(cfg.note) ? html`<p class="cl-hint" style="margin-top:10px">${localizedString(cfg.note)}</p>` : nothing}
      </div>
    </section>`;
  }
};
__name(_ShineCompare, "ShineCompare");
let ShineCompare = _ShineCompare;
__decorateClass([
  property({ type: Object })
], ShineCompare.prototype, "config");
__decorateClass([
  state()
], ShineCompare.prototype, "pos");
typeof ShineCompare < "u" && ShineCompare.registerSallaComponent("salla-shine-compare");
export {
  ShineCompare as default
};
