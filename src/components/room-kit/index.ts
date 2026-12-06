import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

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
.cl-rk-foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-top: 8px; }`;

export default class RoomKit extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private rooms: number[] = [0];

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-room-kit", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const rooms = rows<Record<string, any>>(cfg, "rooms").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), items: String(row.items || "").split(/[,،\s]+/).map((v) => Number(v) - 1).filter((v) => v >= 0) })).filter((row) => row.name);
    const products = rows<Record<string, any>>(cfg, "products").map((row) => ({ name: localizedString(row.name), price: numOf(row.price) })).filter((row) => row.name);
    const chosen = this.rooms.filter((i) => i < rooms.length);
    const pick = [...new Set(chosen.flatMap((i) => rooms[i].items))].filter((i) => i < products.length).sort((a, b) => a - b);
    const total = pick.reduce((sum, i) => sum + products[i].price, 0);
    const flip = (i: number) => { this.rooms = chosen.includes(i) ? chosen.filter((x) => x !== i) : [...chosen, i]; };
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
}
