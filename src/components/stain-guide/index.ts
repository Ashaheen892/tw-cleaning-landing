import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, linesOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cl-sg-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 24px; }
.cl-sg-chips button { display: inline-flex; align-items: center; gap: 10px; padding: 10px 18px 10px 10px; border: 0; border-radius: 999px; background: var(--card); color: var(--ink); font-weight: 700; cursor: pointer; box-shadow: 0 8px 18px -14px rgba(10,80,100,.4); }
html[dir="rtl"] .cl-sg-chips button { padding: 10px 10px 10px 18px; }
.cl-sg-chips i { width: 28px; height: 28px; border-radius: 45% 55% 60% 40% / 55% 40% 60% 45%; background: var(--c); }
.cl-sg-chips button.is-on { background: var(--ink); color: var(--page); }
.cl-sg-panel { display: grid; gap: 22px; align-items: start; }
@container (min-width: 880px) { .cl-sg-panel { grid-template-columns: 1.3fr .7fr; } }
.cl-sg-steps { display: grid; gap: 10px; counter-reset: st; }
.cl-sg-steps li { display: grid; grid-template-columns: 44px 1fr; gap: 14px; align-items: center; padding: 14px 16px; border-radius: 20px; background: var(--card); counter-increment: st; }
.cl-sg-steps li::before { content: counter(st, arabic-indic); display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: color-mix(in srgb, var(--accent) 16%, var(--card)); color: var(--accent); font-weight: 800; }
html[dir="ltr"] .cl-sg-steps li::before { content: counter(st); }
.cl-sg-prod { display: grid; gap: 12px; padding: 18px; border-radius: 28px; background: var(--accent); color: #fff; }
.cl-sg-prod figure { aspect-ratio: 1; border-radius: 20px; overflow: hidden; background: rgba(255,255,255,.2); }
.cl-sg-prod img { width: 100%; height: 100%; object-fit: cover; }
.cl-sg-prod small { opacity: .85; }`;

export default class StainGuide extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-stain-guide", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), color: String(row.color || "#8b5a2b"), steps: linesOf(localizedString(row.steps)), product: localizedString(row.product), price: numOf(row.price), image: row.image }))
      .filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="stains" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="cl-sg-chips cl-rev" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${`--c:${row.color}`} @click=${() => { this.at = i; }}><i aria-hidden="true"></i>${row.name}</button>`)}</div>
        <div class="cl-sg-panel cl-rev" style="--i:1" role="tabpanel">
          <ol class="cl-sg-steps">${item.steps.map((step) => html`<li>${step}</li>`)}</ol>
          <aside class="cl-sg-prod"><figure>${img(item.image, item.product)}</figure><small>${t({ ar: "استخدم", en: "Use" })}</small><b>${item.product}</b>${item.price ? html`<strong>${priceText(item.price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""), "light")}</aside>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
