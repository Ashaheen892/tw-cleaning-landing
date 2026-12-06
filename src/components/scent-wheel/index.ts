import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cl-sw { display: grid; gap: 26px; align-items: center; }
@container (min-width: 860px) { .cl-sw { grid-template-columns: 1fr 1fr; } }
.cl-sw-ring { position: relative; justify-self: center; width: min(86vw, 380px); aspect-ratio: 1; border-radius: 50%; background: var(--card); box-shadow: inset 0 0 0 14px var(--soft); }
.cl-sw-ring button { position: absolute; left: 50%; top: 50%; width: 64px; height: 64px; margin: -32px 0 0 -32px; border: 4px solid var(--card); border-radius: 50%; background: var(--c); cursor: pointer; transform: rotate(var(--a)) translateY(calc(-1 * min(36vw, 150px))) rotate(calc(-1 * var(--a))); transition: transform .3s, box-shadow .3s; }
.cl-sw-ring button.is-on { box-shadow: 0 0 0 4px var(--ink); }
.cl-sw-mid { position: absolute; inset: 28%; display: grid; place-content: center; justify-items: center; gap: 4px; border-radius: 50%; background: var(--c); color: #fff; text-align: center; padding: 10px; transition: background .4s; }
.cl-sw-mid b { font-size: 1.2rem; }
.cl-sw-mid small { font-size: .74rem; opacity: .9; }
.cl-sw-info { display: grid; gap: 12px; }
.cl-sw-info h3 { font-size: 1.6rem; color: var(--c); }
.cl-sw-info p { color: var(--ink-soft); }
.cl-sw-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.cl-sw-tags span { padding: 4px 12px; border-radius: 999px; border: 1.5px solid var(--c); font-size: .82rem; }`;

export default class ScentWheel extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-scent-wheel", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), color: String(row.color || "#0aa5b8"), notes: localizedString(row.notes).split(/[·•|،,]/).map((x) => x.trim()).filter(Boolean), text: localizedString(row.text), room: localizedString(row.room) }))
      .filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="scents" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="cl-sw" style=${`--c:${item.color}`}>
          <div class="cl-sw-ring cl-rev" role="radiogroup">
            ${items.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} aria-label=${row.name} title=${row.name} class=${i === at ? "is-on" : ""} style=${`--c:${row.color};--a:${(360 / items.length) * i}deg`} @click=${() => { this.at = i; }}></button>`)}
            <span class="cl-sw-mid" aria-live="polite"><b>${item.name}</b><small>${item.room}</small></span>
          </div>
          <div class="cl-sw-info cl-rev" style="--i:1">
            <h3>${item.name}</h3>
            ${item.text ? html`<p>${item.text}</p>` : nothing}
            ${item.notes.length ? html`<div class="cl-sw-tags">${item.notes.map((note) => html`<span>${note}</span>`)}</div>` : nothing}
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
