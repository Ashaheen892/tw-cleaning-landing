import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cl-fh { position: relative; overflow: hidden; }
.cl-fh-grid { display: grid; gap: clamp(26px, 5vw, 60px); align-items: center; }
@container (min-width: 900px) { .cl-fh-grid { grid-template-columns: 1fr 1fr; } }
.cl-fh-title { margin: 10px 0 14px; font-family: var(--display); font-weight: 800; font-size: clamp(2.4rem, 6vw, 4.4rem); line-height: 1.3; }
.cl-fh-title em { font-style: normal; color: var(--accent); }
.cl-fh-tags { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 24px; }
.cl-fh-tags span { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; background: var(--card); font-size: .86rem; font-weight: 600; box-shadow: 0 8px 18px -14px rgba(10,80,100,.4); }
.cl-fh-tags span::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: var(--accent-2); }
.cl-fh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.cl-fh-buy strong { font-size: 1.7rem; }
.cl-fh-art { position: relative; justify-self: center; width: min(100%, 480px); aspect-ratio: 1; }
.cl-fh-art figure { position: absolute; inset: 6%; border-radius: 50%; overflow: hidden; background: var(--soft); box-shadow: inset -20px -20px 0 rgba(255,255,255,.2); }
.cl-fh-art img { width: 100%; height: 100%; object-fit: cover; }
.cl-fh-bub { position: absolute; bottom: -20px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, rgba(255,255,255,.95), rgba(160,230,240,.35) 45%, rgba(10,165,184,.15)); box-shadow: inset 0 0 0 1px rgba(10,165,184,.35); animation: cl-rise linear infinite; }
.cl-fh-bub:nth-of-type(1) { inset-inline-start: 4%; width: 60px; height: 60px; animation-duration: 9s; }
.cl-fh-bub:nth-of-type(2) { inset-inline-start: 30%; width: 26px; height: 26px; animation-duration: 6s; animation-delay: -2s; }
.cl-fh-bub:nth-of-type(3) { inset-inline-end: 8%; width: 44px; height: 44px; animation-duration: 8s; animation-delay: -4s; }
.cl-fh-bub:nth-of-type(4) { inset-inline-end: 34%; width: 18px; height: 18px; animation-duration: 5s; animation-delay: -1s; }
@keyframes cl-rise { from { transform: translateY(0); opacity: 0; } 15% { opacity: 1; } to { transform: translateY(-560px); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .cl-fh-bub { animation: none; display: none; } }`;

export default class FreshHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-fresh-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const tags = rows<Record<string, any>>(cfg, "tags").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`cl-root cl-sec cl-fh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <span class="cl-fh-bub" aria-hidden="true"></span><span class="cl-fh-bub" aria-hidden="true"></span><span class="cl-fh-bub" aria-hidden="true"></span><span class="cl-fh-bub" aria-hidden="true"></span>
      <div class="cl-wrap cl-fh-grid">
        <div class="cl-rev">
          ${localizedString(cfg.kicker) ? html`<p class="cl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="cl-fh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="cl-lead">${localizedString(cfg.text)}</p>` : nothing}
          ${tags.length ? html`<div class="cl-fh-tags">${tags.map((tag) => html`<span>${tag}</span>`)}</div>` : nothing}
          <div class="cl-fh-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>
        <div class="cl-fh-art cl-rev" style="--i:1"><figure>${img(cfg.image, title)}</figure></div>
      </div>
    </section>`;
  }
}
