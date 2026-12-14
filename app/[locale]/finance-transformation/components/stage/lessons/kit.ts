import gsap from "gsap";

/**
 * Shared pieces for the small visual lessons on the Finance page.
 * Each lesson is one SVG group (`data-lesson`) drawn inside a 440-unit square, plus a looping
 * timeline that plays its story. The words and figures inside the lessons are illustrative.
 */
type N = number | string;
export const WB = 'fill="#fff" stroke="#050e30" stroke-width="2" rx="10"';
export const GR = 'font-size="13" fill="#64748b"';
export const MID = 'text-anchor="middle"';
export const BD = 'font-weight="700" fill="#050e30"';
export const NV = 'fill="#050e30"';
export const SOFT = 'stroke="#050e30" stroke-width="3" stroke-linecap="round" opacity=".35"';
export const THIN = 'stroke="#050e30" stroke-width="1.4" opacity=".5"';
export const TICK = '<path d="M-6 0 L-2 5 L7 -5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';

export const R = (c: string, x: N, y: N, w: N, h: N, o = "") => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" ${o}/>`;
export const X = (c: string, x: N, y: N, s: N, o = "") => `<text class="${c}" x="${x}" y="${y}" ${o}>${s}</text>`;
/** a stroke that can draw itself (dash offset 1 -> 0) */
export const LN = (c: string, d: string, o = 'stroke="#050e30" stroke-width="2"') => `<path class="${c}" d="${d}" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" ${o}/>`;
/** a gold badge with a tick */
export const TK = (c: string, x: N, y: N, r = 12) => `<g class="${c}" transform="translate(${x} ${y})"><circle r="${r}" fill="#c9a13b"/>${TICK}</g>`;
/** one lesson: `head` stays on screen, `body` is what the timeline fades out before it loops */
export const LS = (i: number, body: string, head = "") => `<g data-lesson="${i}" opacity="0">${head}<g data-in>${body}</g></g>`;

export const setAttrs = (el: Element, a: Record<string, N>) => { for (const k in a) el.setAttribute(k, String(a[k])); };
export const num = (v: number) => Math.round(v).toLocaleString("en-US");

/** Timeline helpers bound to one lesson */
export function makeCtx(el: Element, tl: gsap.core.Timeline) {
  const inner = el.querySelector("[data-in]") as Element;
  const $ = (s: string) => Array.from(el.querySelectorAll(s));
  const one = (s: string) => el.querySelector(s) as Element;
  const draw = (els: gsap.TweenTarget, pos?: gsap.Position, dur = 0.5, st = 0.08) => tl.to(els, { strokeDashoffset: 0, duration: dur, ease: "power2.inOut", stagger: st }, pos);
  const pop = (els: gsap.TweenTarget, pos?: gsap.Position, st = 0.08) => tl.fromTo(els, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.45, ease: "back.out(2.4)", stagger: st }, pos);
  const rise = (els: gsap.TweenTarget, pos?: gsap.Position, st = 0.08) => tl.from(els, { y: 16, opacity: 0, duration: 0.5, ease: "power3.out", stagger: st }, pos);
  const show = (els: gsap.TweenTarget, pos?: gsap.Position) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.35 }, pos);
  const count = (e: Element, from: number, to: number, pos?: gsap.Position, fmt: (v: number) => string = (v) => String(Math.round(v)), dur = 0.6) => {
    const o = { v: from };
    tl.fromTo(o, { v: from }, { v: to, duration: dur, ease: "power2.out", onUpdate: () => { e.textContent = fmt(o.v); } }, pos);
  };
  /** one word slides out, the next slides in */
  const swap = (e: Element, txt: string, pos?: gsap.Position) =>
    tl.to(e, { opacity: 0, y: -6, duration: 0.2 }, pos).call(() => { e.textContent = txt; }).fromTo(e, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3 });
  /** hold the finished picture, then clear it for the next loop */
  const fin = (hold = 2.6) => tl.to({}, { duration: hold }).to(inner, { opacity: 0, duration: 0.45 });
  return { el, tl, inner, $, one, draw, pop, rise, show, count, swap, fin };
}
export type Ctx = ReturnType<typeof makeCtx>;
