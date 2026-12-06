import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.cl-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: cl-ofin .35s ease; }
@keyframes cl-ofin { from { opacity: 0; } }
.cl-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.cl-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.cl-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.cl-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.cl-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.cl-of-time b { font-variant-numeric: tabular-nums; }
.cl-of-note { display: block; opacity: .75; font-size: .76rem; }
.cl-of-pic img, .cl-of-pic .cl-ph { width: 100%; height: 100%; object-fit: cover; }

.cl-of-card { position: relative; display: grid; gap: 22px; align-items: center; max-width: 940px; margin-inline: auto; padding: clamp(30px, 5vw, 52px); border-radius: 60px 60px 60px 18px; background: linear-gradient(135deg, #0aa5b8, #076f7d); color: #fff; overflow: hidden; }
@container (min-width: 760px) { .cl-of-card { grid-template-columns: auto 1fr 210px; } }
.cl-of-b1, .cl-of-b2 { position: absolute; border-radius: 50%; background: radial-gradient(circle at 30% 30%, rgba(255,255,255,.6), rgba(255,255,255,.05)); box-shadow: inset 0 0 0 1px rgba(255,255,255,.4); }
.cl-of-b1 { width: 140px; height: 140px; top: -40px; inset-inline-end: 30%; }
.cl-of-b2 { width: 60px; height: 60px; bottom: 20px; inset-inline-start: 26%; }
.cl-of-big { position: relative; display: grid; place-items: center; width: 160px; height: 160px; border-radius: 50%; background: #a3d63b; color: #0f2a33; font-size: 2.8rem; font-weight: 800; box-shadow: inset -10px -10px 0 rgba(0,0,0,.08); }
.cl-of-body { position: relative; display: grid; gap: 10px; justify-items: start; }
.cl-of-kick { font-weight: 700; opacity: .9; }
.cl-of-title { font-family: var(--display); font-weight: 800; font-size: clamp(1.6rem, 3.8vw, 2.4rem); line-height: 1.35; }
.cl-of-code { border-radius: 999px; overflow: hidden; background: rgba(255,255,255,.15); box-shadow: inset 0 0 0 2px rgba(255,255,255,.6); }
.cl-of-code code { color: #fff; }
.cl-of-code button { background: #fff; color: #0aa5b8; }
.cl-of-card .cl-btn { background: #a3d63b; border-color: #a3d63b; color: #0f2a33; }
.cl-of-time { font-weight: 700; color: #e2ff9c; }
.cl-of-pic { position: relative; aspect-ratio: 1; border-radius: 50%; overflow: hidden; border: 6px solid rgba(255,255,255,.4); }`;

export default class FreshOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "cl-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-fresh-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`cl-of-card ${inPop ? "is-pop" : "cl-rev"}`}>
      <span class="cl-of-b1" aria-hidden="true"></span><span class="cl-of-b2" aria-hidden="true"></span>
      ${localizedString(cfg.percent) ? html`<p class="cl-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="cl-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="cl-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="cl-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="cl-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="cl-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="cl-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="cl-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="cl-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`cl-root cl-sec cl-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="cl-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="cl-of-popin"><button type="button" class="cl-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
