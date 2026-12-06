import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cl-cb { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 18px; }
.cl-cb-item { position: relative; display: grid; justify-items: center; gap: 8px; padding: 34px 14px 18px; border-radius: 30px 30px 26px 26px; background: var(--card); color: var(--ink); text-align: center; margin-top: 24px; }
.cl-cb-item::before { content: ""; position: absolute; top: -24px; left: 50%; width: 54px; height: 28px; margin-left: -27px; border-radius: 10px 10px 0 0; background: var(--accent); }
.cl-cb-item::after { content: ""; position: absolute; top: -34px; left: 50%; width: 34px; height: 12px; margin-left: -4px; border-radius: 4px; background: var(--ink); }
.cl-cb-item figure { width: 100px; height: 100px; border-radius: 50%; overflow: hidden; background: var(--soft); }
.cl-cb-item img { width: 100%; height: 100%; object-fit: cover; }
.cl-cb-item figure span { display: grid; place-items: center; height: 100%; font-size: 2.2rem; font-weight: 800; color: var(--accent); }
.cl-cb-item small { color: var(--muted); font-size: .78rem; }`;

export default class CleanBrands extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-clean-brands", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cl-cb">${items.map((row, at) => row.url
          ? html`<a class="cl-cb-item cl-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="cl-cb-item cl-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
