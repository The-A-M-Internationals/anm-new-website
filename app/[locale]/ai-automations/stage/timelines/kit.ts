import gsap from "gsap";

export type Say = (step: number) => void;
export type Story = (root: Element, tl: gsap.core.Timeline, say: Say) => void;
export const all = (root: Element, sel: string) => gsap.utils.toArray<HTMLElement>(root.querySelectorAll(sel));
export const one = (root: Element, sel: string) => root.querySelector<HTMLElement>(sel);
export const GOLD = "#E3C973";

/** The element's own text (kept in data-text) types itself in, starting at `at`. */
export function typeInto(tl: gsap.core.Timeline, el: HTMLElement | null, at: number, duration: number) {
    if (!el) return;
    const text = el.dataset.text ?? "", o = { n: 0 };
    tl.call(() => { el.textContent = ""; }, [], 0);
    tl.fromTo(o, { n: 0 }, { n: text.length, duration, ease: "none", onUpdate: () => { el.textContent = text.slice(0, Math.round(o.n)); } }, at);
}

/** The number in data-count runs up from zero, starting at `at`. */
export function countUp(tl: gsap.core.Timeline, el: HTMLElement | null, at: number, duration: number) {
    if (!el) return;
    const to = Number(el.dataset.count), o = { n: 0 }, show = () => { el.textContent = Math.round(o.n).toLocaleString("en"); };
    tl.call(() => { o.n = 0; show(); }, [], 0);
    tl.fromTo(o, { n: 0 }, { n: to, duration, ease: "power3.out", onUpdate: show }, at);
}

/** Moves the status pill to its first ("a"), second ("b") or last ("c") text at `at`. */
export function pill(tl: gsap.core.Timeline, root: Element, which: "a" | "b" | "c", at: number) {
    const el = one(root, "[data-pill]");
    if (el) tl.call(() => { el.textContent = el.dataset[which] ?? ""; el.dataset.state = which; }, [], at);
}
