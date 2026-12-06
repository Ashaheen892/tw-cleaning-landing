import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, numOf, localDigits, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cl-rs { display: grid; gap: 22px; max-width: 980px; margin-inline: auto; padding: clamp(22px, 4vw, 40px); border-radius: 40px; background: color-mix(in srgb, var(--accent-2) 22%, var(--card)); }
.cl-rs-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 14px; }
.cl-rs-top output { font-size: 2.4rem; font-weight: 800; line-height: 1; color: var(--ink); }
.cl-rs input { width: 100%; accent-color: var(--accent); height: 30px; }
.cl-rs-bottles { display: flex; flex-wrap: wrap; gap: 6px; min-height: 60px; }
.cl-rs-bottles i { width: 18px; height: 44px; border-radius: 6px 6px 4px 4px; background: var(--accent); position: relative; animation: cl-pop .3s ease; }
.cl-rs-bottles i::before { content: ""; position: absolute; top: -8px; left: 5px; width: 8px; height: 8px; border-radius: 2px; background: var(--ink); }
@keyframes cl-pop { from { transform: scale(0); } }
.cl-rs-nums { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
.cl-rs-nums div { padding: 16px; border-radius: 22px; background: var(--card); }
.cl-rs-nums b { display: block; font-size: 1.8rem; color: var(--accent); }
.cl-rs-nums small { color: var(--muted); }`;

export default class RefillSaver extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private months = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-refill-saver", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const months = Math.min(24, Math.max(1, this.months || numOf(cfg.start, 6)));
    const perMonth = numOf(cfg.bottles_per_month, 3);
    const saveEach = numOf(cfg.save_per_bottle, 6);
    const bottles = Math.round(months * perMonth);
    return html`<section id="refill" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        <div class="cl-rs cl-rev">
          <div class="cl-rs-top"><span>${t({ ar: "مدة الاشتراك", en: "Plan length" })}</span><output>${t({ ar: `${localDigits(months)} ${months > 2 && months < 11 ? "أشهر" : "شهراً"}`, en: `${months} months` })}</output></div>
          <input type="range" min="1" max="24" .value=${String(months)} aria-label=${t({ ar: "عدد الأشهر", en: "Months" })} @input=${(e: Event) => { this.months = Number((e.target as HTMLInputElement).value); }} />
          <div class="cl-rs-bottles" aria-hidden="true">${Array.from({ length: Math.min(bottles, 72) }, () => html`<i></i>`)}</div>
          <div class="cl-rs-nums" aria-live="polite">
            <div><b>${localDigits(bottles)}</b><small>${t({ ar: "عبوة بلاستيك لن تُرمى", en: "plastic bottles not thrown away" })}</small></div>
            <div><b>${priceText(bottles * saveEach)}</b><small>${t({ ar: "توفير مع عبوات التعبئة", en: "saved with refill packs" })}</small></div>
          </div>
          ${renderCta(cfg.button, String(cfg.url || ""))}
          ${localizedString(cfg.note) ? html`<p class="cl-hint">${localizedString(cfg.note)}</p>` : nothing}
        </div>
      </div>
    </section>`;
  }
}
