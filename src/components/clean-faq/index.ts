import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cl-cq { display: grid; gap: 10px; max-width: 900px; margin-inline: auto; }
.cl-cq details { border-radius: 26px; background: var(--card); transition: background .3s; }
.cl-cq details[open] { background: color-mix(in srgb, var(--accent) 12%, var(--card)); }
.cl-cq summary { list-style: none; display: grid; grid-template-columns: 1fr 40px; gap: 12px; align-items: center; padding: 18px 22px; cursor: pointer; font-weight: 700; }
.cl-cq summary::-webkit-details-marker { display: none; }
.cl-cq summary span { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #fff, color-mix(in srgb, var(--accent) 30%, #fff)); color: var(--accent); font-size: 1.3rem; transition: transform .3s; }
.cl-cq details[open] summary span { transform: rotate(45deg); }
.cl-cq p { padding: 0 22px 20px; color: var(--ink-soft); }`;

export default class CleanFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-clean-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cl-cq">${items.map((row, at) => html`<details class="cl-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}<span aria-hidden="true">+</span></summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
