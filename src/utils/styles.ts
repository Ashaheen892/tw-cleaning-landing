/** Editor hints ("add items in the settings") show in the Salla editor and local preview, never on the live page. */
function markEditing(): void {
  const root = document.documentElement;
  const read = () => {
    let on = true;
    try {
      const salla = (window as any).Salla;
      on = window.self !== window.top || salla?.config?.get?.("page.is_landing_page") !== true;
    } catch {
      on = true;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  };
  if (root.dataset.lpEditing) return;
  read();
  try { (window as any).Salla?.onReady?.(read); } catch { /* Salla is not on the page */ }
}

export function injectStyles(id: string, css: string): void {
  markEditing();
  let style = document.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

const KIT_FONT = "https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&display=swap";

/** When on, sections use the collection typeface. When off, they inherit the Salla store font. */
export function setKitFont(on: boolean): void {
  document.documentElement.classList.toggle("cl-kit-font", on);
  const current = document.getElementById("cl-fonts");
  if (!on) {
    current?.remove();
    return;
  }
  if (current) return;
  const link = document.createElement("link");
  link.id = "cl-fonts";
  link.rel = "stylesheet";
  link.href = KIT_FONT;
  document.head.appendChild(link);
}

export function injectFonts(): void {
  if (!document.documentElement.classList.contains("cl-kit-font")) return;
  setKitFont(true);
}

export function sectionStyle(cfg: Record<string, any>): string {
  return cfg.bg_color ? `--cl-section-bg:${cfg.bg_color}` : "";
}

export function watchReveal(host: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    host.querySelectorAll(".cl-rev").forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const scan = () => host.querySelectorAll(".cl-rev:not(.in)").forEach((el) => io.observe(el));
  const mo = new MutationObserver(scan);
  mo.observe(host, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

const LIGHT = `--ink:#0f2a33; --ink-soft:#2f4b54; --muted:#71878d; --line:#d6e8eb; --page:#f2fafb; --card:#ffffff; --soft:#e1f2f4; --soft-2:#cde6ea; --accent:#0aa5b8; --accent-2:#a3d63b;`;
const DARK = `--ink:#eaf6f8; --ink-soft:#c6dde1; --muted:#8eabb1; --line:rgba(234,246,248,.13); --page:#0b1a1f; --card:#13262c; --soft:#1a3038; --soft-2:#223b44; --accent:#2cc3d6; --accent-2:#b8e65a;`;

export const baseCss = `
html[data-lp-editing="0"] .cl-empty, html[data-lp-editing="0"] .cl-hint { display: none !important; }
.cl-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.cl-host) { background: #f2fafb; }
html.cl-mode-light { ${LIGHT} }
html.cl-mode-dark { ${DARK} }
html.cl-mode-dark body:has(.cl-host) { background: #0b1a1f; }
.component-card:has(> .cl-host:not(:empty)) { min-height: 0; }
.cl-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--cl-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.cl-kit-font .cl-root { --display:'Noto Kufi Arabic', system-ui, sans-serif; --sans:'Noto Kufi Arabic', system-ui, sans-serif; font-family: var(--sans); }
.cl-root.cl-light { ${LIGHT} }
.cl-root.cl-dark, html.cl-mode-dark .cl-root.cl-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.cl-mode-light) body:has(.cl-host) { background: #0b1a1f; }
  html:not(.cl-mode-light) .cl-root.cl-auto { ${DARK} }
}
.cl-root *, .cl-root *::before, .cl-root *::after { box-sizing: border-box; }
.cl-root img { max-width: 100%; display: block; }
.cl-root :where(a) { color: inherit; text-decoration: none; }
.cl-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.cl-root :where(ul, ol) { padding: 0; list-style: none; }
.cl-root :where(button, a, input, select, textarea) { font: inherit; }
.cl-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.cl-sec { padding-block: clamp(56px, 8vw, 112px); }
.cl-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.cl-head.is-start { margin-inline: 0; text-align: start; }
.cl-lead { color: var(--muted); margin-top: 10px; }
.cl-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.cl-root a.cl-btn, .cl-root button.cl-btn { color: var(--color-primary-reverse, #fff); }
.cl-root a.cl-btn.ghost, .cl-root button.cl-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.cl-root a.cl-btn.ghost:hover, .cl-root button.cl-btn.ghost:hover { border-color: var(--ink); }
.cl-root a.cl-btn.light, .cl-root button.cl-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.cl-btn:focus-visible, .cl-root a:focus-visible, .cl-root button:focus-visible, .cl-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.cl-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.cl-rev.in { opacity: 1; transform: none; }
.cl-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.cl-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.cl-hint { font-size: .72rem; color: var(--muted); }
.cl-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 10px; color: var(--accent); font-size: .84rem; font-weight: 700; }
.cl-kicker::before { content: ""; width: 14px; height: 14px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #fff, currentColor); }
.cl-h2 { font-family: var(--display); font-weight: 800; font-size: clamp(1.9rem, 4.2vw, 2.9rem); line-height: 1.4; }
.cl-btn { border-radius: 999px; padding-inline: 30px; font-weight: 700; }
.cl-btn:hover { transform: translateY(-2px); filter: brightness(1.05); }
.cl-card { background: var(--card); border-radius: 28px; }
@media (prefers-reduced-motion: reduce) {
  .cl-rev { opacity: 1; transform: none; transition: none; }
  .cl-root *, .cl-root *::before, .cl-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
