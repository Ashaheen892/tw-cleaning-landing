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
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "cl-btn ghost" : tone === "light" ? "cl-btn light" : "cl-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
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
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function emptyCopy() {
  return html`<p class="cl-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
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
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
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
const css = `.cl-rk { display: grid; gap: 22px; }
@container (min-width: 900px) { .cl-rk { grid-template-columns: 1fr 1fr; align-items: start; } }
.cl-rk-rooms { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.cl-rk-rooms button { position: relative; display: grid; gap: 6px; justify-items: start; min-height: 120px; padding: 18px; border: 2px solid transparent; border-radius: 28px; background: var(--card); color: var(--ink); text-align: start; cursor: pointer; }
.cl-rk-rooms button b { font-size: 1.1rem; }
.cl-rk-rooms button small { color: var(--muted); }
.cl-rk-rooms button::after { content: ""; position: absolute; top: 14px; inset-inline-end: 14px; width: 26px; height: 26px; border-radius: 50%; border: 2px solid var(--line); }
.cl-rk-rooms button.is-on { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 8%, var(--card)); }
.cl-rk-rooms button.is-on::after { background: var(--accent) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M5 12l4 4 10-10' fill='none' stroke='white' stroke-width='3'/></svg>") center / 70% no-repeat; border-color: var(--accent); }
.cl-rk-kit { display: grid; gap: 8px; padding: 22px; border-radius: 32px; background: var(--ink); color: var(--page); }
.cl-rk-kit li { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px dashed rgba(255,255,255,.2); }
.cl-rk-kit strong { font-size: 1.5rem; }
.cl-rk-foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-top: 8px; }`, _RoomKit = class _RoomKit extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.rooms = [0];
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "cl-room-kit", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), rooms = rows(cfg, "rooms").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), items: String(row.items || "").split(/[,،\s]+/).map((v) => Number(v) - 1).filter((v) => v >= 0) })).filter((row) => row.name), products = rows(cfg, "products").map((row) => ({ name: localizedString(row.name), price: numOf(row.price) })).filter((row) => row.name), chosen = this.rooms.filter((i) => i < rooms.length), pick = [...new Set(chosen.flatMap((i) => rooms[i].items))].filter((i) => i < products.length).sort((a, b) => a - b), total = pick.reduce((sum, i) => sum + products[i].price, 0), flip = /* @__PURE__ */ __name((i) => {
      this.rooms = chosen.includes(i) ? chosen.filter((x) => x !== i) : [...chosen, i];
    }, "flip");
    return html`<section id="rooms" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        ${rooms.length ? html`<div class="cl-rk">
          <div class="cl-rk-rooms cl-rev">${rooms.map((row, i) => html`<button type="button" aria-pressed=${chosen.includes(i) ? "true" : "false"} class=${chosen.includes(i) ? "is-on" : ""} @click=${() => flip(i)}><b>${row.name}</b><small>${row.note}</small></button>`)}</div>
          <div class="cl-rk-kit cl-rev" style="--i:1" aria-live="polite">
            <b>${t({ ar: "عدّتك", en: "Your kit" })}</b>
            ${pick.length ? html`<ul>${pick.map((i) => html`<li><span>${products[i].name}</span><span>${priceText(products[i].price)}</span></li>`)}</ul>` : html`<p>${t({ ar: "اختر غرفة", en: "Pick a room" })}</p>`}
            <div class="cl-rk-foot"><strong>${priceText(total)}</strong>${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_RoomKit, "RoomKit");
let RoomKit = _RoomKit;
__decorateClass([
  property({ type: Object })
], RoomKit.prototype, "config");
__decorateClass([
  state()
], RoomKit.prototype, "rooms");
typeof RoomKit < "u" && RoomKit.registerSallaComponent("salla-room-kit");
export {
  RoomKit as default
};
