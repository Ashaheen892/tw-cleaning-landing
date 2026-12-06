import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, numOf, localDigits } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cl-dc { display: grid; gap: 26px; align-items: center; max-width: 1000px; margin-inline: auto; }
@container (min-width: 860px) { .cl-dc { grid-template-columns: 260px 1fr; } }
.cl-dc-bucket { position: relative; justify-self: center; width: 220px; height: 240px; border: 6px solid var(--ink); border-top: 0; border-radius: 0 0 40px 40px; overflow: hidden; background: var(--card); clip-path: polygon(0 0, 100% 0, 88% 100%, 12% 100%); }
.cl-dc-bucket i { position: absolute; inset: auto 0 0; height: var(--h); background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 60%, #fff), var(--accent)); transition: height .4s; }
.cl-dc-bucket i::before { content: ""; position: absolute; inset: -8px 0 auto; height: 16px; background: radial-gradient(circle at 10px 8px, rgba(255,255,255,.8) 5px, transparent 6px) 0 0 / 22px 16px repeat-x; }
.cl-dc-bucket b { position: absolute; inset: 0; display: grid; place-items: center; font-size: 1.6rem; color: var(--ink); }
.cl-dc-ctrl { display: grid; gap: 16px; }
.cl-dc-ctrl input { width: 100%; accent-color: var(--accent); height: 30px; }
.cl-dc-out { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.cl-dc-out div { display: grid; gap: 4px; padding: 16px; border-radius: 22px; background: var(--card); }
.cl-dc-out b { font-size: 1.8rem; color: var(--accent); line-height: 1.1; }
.cl-dc-out small { color: var(--muted); font-size: .8rem; }`;

export default class DilutionCalc extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private liters = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-dilution-calc", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const max = Math.max(2, numOf(cfg.max_liters, 10));
    const liters = Math.min(max, Math.max(1, this.liters || numOf(cfg.start, 5)));
    const per = numOf(cfg.ml_per_liter, 10);
    const ml = Math.round(liters * per);
    const bottle = numOf(cfg.bottle_ml, 1000);
    const uses = Math.max(1, Math.floor(bottle / ml));
    return html`<section id="dilution" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        <div class="cl-dc">
          <div class="cl-dc-bucket cl-rev" aria-hidden="true"><i style=${`--h:${Math.round((liters / max) * 90)}%`}></i><b>${localDigits(liters)} ${t({ ar: "لتر", en: "L" })}</b></div>
          <div class="cl-dc-ctrl cl-rev" style="--i:1">
            <label>${t({ ar: "كم لتر ماء في الدلو؟", en: "How many litres in the bucket?" })}
              <input type="range" min="1" max=${max} .value=${String(liters)} @input=${(e: Event) => { this.liters = Number((e.target as HTMLInputElement).value); }} /></label>
            <div class="cl-dc-out" aria-live="polite">
              <div><small>${t({ ar: "أضف من المركّز", en: "Add concentrate" })}</small><b>${localDigits(ml)} ${t({ ar: "مل", en: "ml" })}</b></div>
              <div><small>${t({ ar: "ملاعق كبيرة تقريباً", en: "About tablespoons" })}</small><b>${localDigits(Math.max(1, Math.round(ml / 15)))}</b></div>
              <div><small>${t({ ar: "العبوة تكفي", en: "The bottle lasts" })}</small><b>${t({ ar: `${localDigits(uses)} مرة`, en: `${uses} uses` })}</b></div>
            </div>
            ${renderCta(cfg.button, String(cfg.url || ""))}
            ${localizedString(cfg.note) ? html`<p class="cl-hint">${localizedString(cfg.note)}</p>` : nothing}
          </div>
        </div>
      </div>
    </section>`;
  }
}
