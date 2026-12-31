import gsap from "gsap";
import { fmt } from "../epmData";

export type Say = (step: number) => void;
export type Story = (root: HTMLElement, tl: gsap.core.Timeline, say: Say) => void;
export const all = (root: Element, sel: string) => gsap.utils.toArray<HTMLElement>(root.querySelectorAll(sel));
export const one = (root: Element, sel: string) => root.querySelector<HTMLElement>(sel);
const GOLD = "rgba(201,161,59,.5)", CLEAR = "rgba(201,161,59,0)";

/** Puts the whole screen back to its starting state for the service `scene` (now, and again each time the story restarts). */
export function reset(tl: gsap.core.Timeline, root: HTMLElement, scene: number) {
    const apply = () => {
        root.classList.remove("is-night", "is-clock");
        text(root, "[data-clock]", "01:00"); text(root, "[data-cmd]", "");
        const env = one(root, "[data-env]"), ent = one(root, "[data-entname]");
        if (env) env.textContent = env.dataset[`e${scene}`] ?? "";
        if (ent) ent.textContent = ent.dataset.group ?? "";
        all(root, "[data-v]").forEach((c) => { c.textContent = fmt(Number(c.dataset.v)); });
        all(root, "[data-item], [data-go], [data-pe], [data-var], [data-hot], [data-chip]").forEach((e) => e.classList.remove("is-hit", "is-run", "is-ok", "is-hot", "is-warm"));
    };
    apply();
    tl.call(apply, [], 0);
    tl.set(all(root, "[data-menu], [data-go], [data-ptr], [data-col], [data-scan], [data-msg], [data-ents]"), { autoAlpha: 0 }, 0);
    tl.set(all(root, "[data-chip]"), { display: "none", autoAlpha: 0 }, 0).set(all(root, "[data-cc]"), { height: 0, autoAlpha: 0 }, 0);
    tl.set(one(root, "[data-ptr]"), { x: () => root.clientWidth * 0.45, y: () => root.clientHeight * 0.6 }, 0);
    show(tl, root, "ready", 0);
}
export const text = (root: Element, sel: string, value: string) => { const el = one(root, sel); if (el) el.textContent = value; };
/** Adds or removes a class on everything matching `sel` at `at`. */
export const mark = (tl: gsap.core.Timeline, root: Element, sel: string, cls: string, on: boolean, at: number) => tl.call(() => all(root, sel).forEach((e) => e.classList.toggle(cls, on)), [], at);

/** The agent strip changes to the line named `key`. */
export function show(tl: gsap.core.Timeline, root: Element, key: string, at: number) {
    tl.set(all(root, "[data-msg]"), { autoAlpha: 0 }, at);
    tl.fromTo(one(root, `[data-msg="${key}"]`), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, at + 0.01);
}
/** A result pill appears at the end of the strip. */
export function chip(tl: gsap.core.Timeline, root: Element, key: string, at: number) {
    const el = one(root, `[data-chip="${key}"]`);
    tl.set(el, { display: "flex" }, at).fromTo(el, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, at + 0.01);
}
/** The number in data-count runs up from zero, starting at `at`. */
export function countUp(tl: gsap.core.Timeline, el: HTMLElement | null, at: number, duration: number) {
    if (!el) return;
    const to = Number(el.dataset.count), o = { n: 0 }, put = () => { el.textContent = fmt(o.n); };
    tl.call(() => { o.n = 0; put(); }, [], 0);
    tl.fromTo(o, { n: 0 }, { n: to, duration, ease: "power3.out", onUpdate: put, immediateRender: false }, at);
}
/** `value` types itself into the command bar. */
export function typeCmd(tl: gsap.core.Timeline, root: Element, value: string, at: number, duration: number) {
    const el = one(root, "[data-cmd]"), o = { n: 0 };
    if (el) tl.fromTo(o, { n: 0 }, { n: value.length, duration, ease: "none", immediateRender: false, onUpdate: () => { el.textContent = value.slice(0, Math.round(o.n)); } }, at);
}
/** Where `el` sits inside the screen. */
function spot(root: HTMLElement, el: HTMLElement) {
    let x = el.offsetWidth * 0.5, y = el.offsetHeight * 0.55;
    for (let n: HTMLElement | null = el; n && n !== root; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft; y += n.offsetTop; }
    return { x, y };
}
/** The pointer travels to `el` and presses it (the press lands 0.95s after `at`). */
export function point(tl: gsap.core.Timeline, root: HTMLElement, el: HTMLElement | null, at: number) {
    const ptr = one(root, "[data-ptr]");
    if (!ptr || !el) return;
    tl.to(ptr, { autoAlpha: 1, duration: 0.2 }, at).to(ptr, { x: () => spot(root, el).x, y: () => spot(root, el).y, duration: 0.9, ease: "power3.inOut" }, at);
    tl.call(() => el.classList.add("is-hit"), [], at + 0.95).to(ptr, { autoAlpha: 0, duration: 0.25 }, at + 1.3);
}
/** The command menu opens, the pointer picks command `n`, and it types itself into the bar. Takes 3.1s. */
export function ask(tl: gsap.core.Timeline, root: HTMLElement, n: number, at: number) {
    const menu = one(root, "[data-menu]"), item = all(root, "[data-item]")[n];
    tl.fromTo(menu, { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "expo.out", immediateRender: false }, at);
    point(tl, root, item, at + 0.5);
    tl.to(menu, { autoAlpha: 0, y: -6, duration: 0.3 }, at + 1.8);
    typeCmd(tl, root, item?.textContent ?? "", at + 2.1, 0.8);
}
/** A gold line sweeps down the grid while every number is rewritten at `share` of the group, row by row. Takes 1s. */
export function sweep(tl: gsap.core.Timeline, root: Element, share: number, at: number) {
    const scan = one(root, "[data-scan]"), grid = one(root, "[data-grid]");
    tl.fromTo(scan, { autoAlpha: 1, y: 0 }, { y: () => grid?.offsetHeight ?? 0, duration: 1, ease: "none", immediateRender: false }, at).set(scan, { autoAlpha: 0 }, at + 1);
    all(root, "[data-row]").forEach((row, i) => {
        const cells = all(row, "[data-v]"), when = at + 0.08 + i * 0.08;
        tl.call(() => cells.forEach((c) => { c.textContent = fmt(Number(c.dataset.v) * share); }), [], when);
        tl.fromTo(cells, { backgroundColor: GOLD }, { backgroundColor: CLEAR, duration: 0.7, immediateRender: false, clearProps: "backgroundColor" }, when);
    });
}
