import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cl-cp { text-align: center; }
.cl-cp > p { max-width: 58ch; margin: 10px auto 0; color: var(--ink-soft); }
.cl-cp-cloud { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 14px; margin-top: 30px; }
.cl-cp-bub { display: grid; place-content: center; justify-items: center; gap: 4px; width: var(--d); aspect-ratio: 1; padding: 14px; border-radius: 50%; background: radial-gradient(circle at 30% 25%, #fff, color-mix(in srgb, var(--accent) 14%, var(--card)) 70%); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent); color: var(--ink); font-size: .86rem; }
.cl-cp-bub img { max-width: 80%; max-height: 40px; }
.cl-cp-bub small { color: var(--accent); font-weight: 700; font-size: .74rem; }`;

export default class CleanPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-clean-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const sizes = [150, 120, 170, 130, 140, 115];
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap cl-cp">
        <div class="cl-rev">
          ${localizedString(cfg.kicker) ? html`<p class="cl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="cl-h2">${localizedString(cfg.title)}</h2>` : nothing}
        </div>
        ${localizedString(cfg.text) ? html`<p class="cl-rev">${localizedString(cfg.text)}</p>` : nothing}
        ${items.length ? html`<div class="cl-cp-cloud">${items.map((row, at) => row.url
          ? html`<a class="cl-cp-bub cl-rev" style=${`--i:${at % 6};--d:${sizes[at % sizes.length]}px`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="cl-cp-bub cl-rev" style=${`--i:${at % 6};--d:${sizes[at % sizes.length]}px`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
