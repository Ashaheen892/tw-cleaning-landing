import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.cl-ch { position: relative; display: grid; gap: 24px; padding: clamp(28px, 5vw, 54px); padding-bottom: clamp(60px, 8vw, 90px); border-radius: 40px; background: linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 60%, #0f2a33)); color: #fff; overflow: hidden; }
.cl-ch::after { content: ""; position: absolute; inset: auto 0 0; height: 46px; background: var(--page); -webkit-mask: radial-gradient(30px 22px at 50% 100%, #000 98%, transparent) 0 0 / 60px 46px repeat-x; mask: radial-gradient(30px 22px at 50% 100%, #000 98%, transparent) 0 0 / 60px 46px repeat-x; }
@container (min-width: 880px) { .cl-ch { grid-template-columns: 1fr 1fr; align-items: center; } }
.cl-ch .cl-h2, .cl-ch .cl-kicker { color: inherit; }
.cl-ch-text { margin-top: 10px; opacity: .9; }
.cl-ch-hours { margin-top: 12px; font-weight: 700; color: #e2ff9c; }
.cl-ch-acts { position: relative; z-index: 1; display: grid; gap: 1px; border-radius: 20px; overflow: hidden; background: rgba(255,255,255,.25); }
.cl-ch-acts a { display: grid; grid-template-columns: 100px 1fr; gap: 12px; align-items: center; padding: 16px 18px; background: rgba(255,255,255,.12); }
.cl-ch-acts a:hover { background: rgba(255,255,255,.22); }
.cl-ch-acts small { font-weight: 700; opacity: .85; font-size: .78rem; }
.cl-ch-acts b { overflow-wrap: anywhere; }`;

export default class CleanHelp extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-clean-help", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`cl-root cl-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="cl-wrap">
        <div class="cl-ch cl-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="cl-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="cl-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p class="cl-ch-text">${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="cl-ch-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="cl-ch-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
