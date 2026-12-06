import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.cl-rl-media { position: relative; overflow: hidden; background: #111; }
.cl-rl-media > video, .cl-rl-media > img, .cl-rl-media > iframe, .cl-rl-media > .cl-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.cl-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.cl-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.cl-rl-bb { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 20px; }
.cl-rl-ball { display: grid; justify-items: center; gap: 10px; text-align: center; }
.cl-rl-ball .cl-rl-media { width: var(--d); aspect-ratio: 1; border-radius: 50%; box-shadow: inset -10px -10px 0 rgba(255,255,255,.25), 0 0 0 6px color-mix(in srgb, var(--accent) 30%, transparent), 0 24px 40px -26px rgba(0,0,0,.5); animation: cl-float 6s ease-in-out infinite; }
.cl-rl-ball:nth-child(even) .cl-rl-media { animation-delay: -3s; }
@keyframes cl-float { 50% { transform: translateY(-10px); } }
.cl-rl-ball .cl-rl-snd { top: auto; bottom: 16%; inset-inline-end: auto; left: 50%; transform: translateX(-50%); }
.cl-rl-ball small { color: var(--muted); font-size: .8rem; }`;

export default class FreshReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="cl-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="cl-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="cl-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cl-fresh-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;
    return html`<section id="reels" class=${`cl-root cl-sec  ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cl-wrap">
        ${heading(cfg)}
        ${clips.length ? html`<div class="cl-rl-bb">${clips.map((clip, i) => html`<article class="cl-rl-ball cl-rev" style=${`--i:${i};--d:${[260, 200, 240, 180, 220][i % 5]}px`}>
          <div class="cl-rl-media">${this.media(clip, i)}</div>
          <b>${clip.name}</b>${clip.detail ? html`<small>${clip.detail}</small>` : nothing}
          ${clip.button ? renderCta(clip.button, clip.url, "ghost") : nothing}
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
