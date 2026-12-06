import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.cl-cs { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; }
.cl-cs-drop { display: grid; justify-items: center; gap: 14px; width: 180px; text-align: center; }
.cl-cs-drop b { display: grid; place-items: center; width: 140px; height: 140px; border-radius: 0 50% 50% 50%; transform: rotate(45deg); background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 45%, #fff), var(--accent)); color: #fff; font-size: 1.9rem; font-weight: 800; box-shadow: inset -12px -12px 0 rgba(0,0,0,.08); }
.cl-cs-drop b > * { transform: rotate(-45deg); }
.cl-cs-drop span { color: var(--ink-soft); font-size: .9rem; }`;

export default class CleanStats extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".cl-cs-drop em");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-clean-stats", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cl-cs">${items.map((row, at) => html`<div class="cl-cs-drop cl-rev" style=${`--i:${at}`}><b><em style="font-style:normal;display:block;transform:rotate(-45deg)" .textContent=${row.value}></em></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
