import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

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
.cl-sc-list cite { display: block; margin-top: 6px; font-style: normal; color: var(--muted); font-size: .84rem; }`;

export default class ShineCompare extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private pos = 50;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-shine-compare", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), text: localizedString(row.text) })).filter((row) => row.text);
    const title = localizedString(cfg.title);
    return html`<section id="results" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        <div class="cl-sc">
          <div class="cl-sc-pic cl-rev" style=${`--p:${this.pos}%`}>
            ${img(cfg.image, title)}
            <div class="cl-sc-before" aria-hidden="true">${img(cfg.image, "")}</div>
            <span class="cl-sc-line" aria-hidden="true"></span>
            <span class="cl-sc-tag is-b">${t({ ar: "قبل", en: "Before" })}</span><span class="cl-sc-tag is-a">${t({ ar: "بعد", en: "After" })}</span>
            <input type="range" min="0" max="100" .value=${String(this.pos)} aria-label=${t({ ar: "قارن قبل وبعد", en: "Compare before and after" })} @input=${(e: Event) => { this.pos = Number((e.target as HTMLInputElement).value); }} />
          </div>
          ${items.length ? html`<div class="cl-sc-list cl-rev" style="--i:1">${items.map((row) => html`<blockquote>${row.text}<cite>${row.name}</cite></blockquote>`)}</div>` : nothing}
        </div>
        ${localizedString(cfg.note) ? html`<p class="cl-hint" style="margin-top:10px">${localizedString(cfg.note)}</p>` : nothing}
      </div>
    </section>`;
  }
}
