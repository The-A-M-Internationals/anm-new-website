import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { indexAt, LAST_HELD, offsetOf, type SkipMode } from "./skipPreview";

/** Scroll distance given to each service while the stage holds the screen */
export const STEP = 420;
/** After a step, further wheel movement is ignored for this long (ms), so one turn never skips a service */
const HOLD = 800;
/** This many wheel turns, each within QUICK_GAP ms of the one before, let the visitor out of the services */
const QUICK_TURNS = 3;
const QUICK_GAP = 500;

/**
 * One service at a time. The section is as tall as the screen plus one STEP per service and its stage
 * sticks to the top, so scrolling through the section walks through the services. On every change the
 * service names (`[data-name]`) swap inside their mask, the group label (`[data-group]`) follows, and
 * the row of names (`[data-track]` inside `[data-rail]`) slides so the current one sits in the middle.
 * `jump` scrolls the page to a service, so arrows, names and scrolling always agree. The wheel moves one
 * service per turn; a few quick turns leave the section and stop at the button under it.
 */
export function useServiceStage(ref: RefObject<HTMLElement | null>, groupOf: number[], mode: SkipMode = null) {
  const count = groupOf.length;
  const [at, setAt] = useState(0);
  const prev = useRef(-1);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    let trigger: ScrollTrigger | undefined;
    // one frame after mount: a trigger made while GSAP is still measuring the page's other new triggers crashes it
    const frame = requestAnimationFrame(() => {
      trigger = ScrollTrigger.create({
        trigger: root, start: "top top", end: "bottom bottom",
        onUpdate: (s) => setAt(indexAt(s.progress * offsetOf(count - 1, STEP, mode), STEP, mode, count)),
      });
    });
    return () => { cancelAnimationFrame(frame); trigger?.kill(); };
  }, [ref, count, mode]);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = prev.current, T = from < 0 || calm ? 0 : 1, down = at > from;
    prev.current = at;
    // every name and label is sent to its place on each change, so a fast scroll can never leave two showing
    root.querySelectorAll<HTMLElement>("[data-name]").forEach((name, k) => {
      if (k !== at) { gsap.to(name, { yPercent: k < at ? -240 : 240, duration: k === from ? T * 0.7 : 0, ease: "expo.in", overwrite: true }); return; }
      if (T && Math.abs(at - from) > 1) gsap.set(name, { yPercent: down ? 240 : -240 });
      gsap.to(name, { yPercent: 0, duration: T, ease: "expo.out", delay: T * 0.25, overwrite: true });
    });
    const group = groupOf[at];
    root.querySelectorAll<HTMLElement>("[data-group]").forEach((label, k) =>
      gsap.to(label, { yPercent: k === group ? 0 : k < group ? -110 : 110, duration: T * 0.7, ease: "expo.out", overwrite: true }));
    const rail = root.querySelector<HTMLElement>("[data-rail]"), track = root.querySelector<HTMLElement>("[data-track]");
    const item = track?.children[at] as HTMLElement | undefined;
    if (rail && track && item) gsap.to(track, { x: rail.clientWidth / 2 - (item.offsetLeft + item.offsetWidth / 2), duration: T * 0.9, ease: "expo.out", overwrite: true });
  }, [ref, at, groupOf]);

  const glide = useCallback((top: number, duration = 0.9) => {
    if (window.__lenis) window.__lenis.scrollTo(top, { duration });
    else window.scrollTo({ top, behavior: "smooth" });
  }, []);

  const jump = useCallback((i: number) => {
    const root = ref.current;
    if (root) glide(root.getBoundingClientRect().top + window.scrollY + offsetOf(Math.max(0, Math.min(count - 1, i)), STEP, mode));
  }, [ref, count, mode, glide]);

  // one turn of the wheel = one service: while the stage holds the screen the wheel steps instead of scrolling freely
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let lockedUntil = 0, skipUntil = 0, turns = 0, last = 0, turnAt = 0, movedAt = -1, cameIn = -1, caught = -1, peak = 0, floor = 0, wasDown = true;
    const eat = (e: WheelEvent) => { e.preventDefault(); e.stopPropagation(); };   // also keeps the page's smooth scrolling from moving
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
      const now = performance.now(), down = e.deltaY > 0, size = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 40 : 1), gap = now - last;
      if (now < skipUntil) { eat(e); return; }                      // gliding out of the section
      // One push of the wheel or one swipe is one turn, however many events it sends. A new turn starts after a real pause,
      // when a swipe that had died away picks up again, or on a change of direction.
      const fresh = gap > 130 || (floor < peak * 0.5 && size > Math.max(floor * 3, 40)) || down !== wasDown;
      if (fresh && now - turnAt > 90) {
        turns = now - turnAt < QUICK_GAP && down === wasDown ? turns + 1 : 1;
        turnAt = now; peak = floor = size;
      } else if (size >= peak) peak = floor = size;                 // still building up: nothing has died away yet
      else floor = Math.min(floor, size);
      last = now; wasDown = down;
      const r = root.getBoundingClientRect();
      if (r.top > 1 || r.bottom < window.innerHeight - 1) { turns = 0; cameIn = turnAt; return; }   // the stage is not holding the screen
      // the turn that brought the visitor here only arrives: it is caught on the first service (or the last, coming up) and moves no further
      if (turnAt === cameIn) { eat(e); if (caught !== turnAt) { caught = turnAt; jump(down ? 0 : count - 1); } return; }
      if (mode !== "few" && turns >= QUICK_TURNS) {
        eat(e); turns = 0; skipUntil = now + 1500;   // further wheel movement is ignored until the page has come to rest
        const after = root.nextElementSibling, cta = (after?.querySelector("button") ?? after)?.getBoundingClientRect();
        const out = down && cta ? cta.top + cta.height / 2 - window.innerHeight / 2 : down ? r.bottom - window.innerHeight * 0.5 : r.top - window.innerHeight * 0.4;
        glide(out + window.scrollY, 1.2);
        return;
      }
      const cur = indexAt(-r.top, STEP, mode, count), next = cur + (down ? 1 : -1);
      if (mode === "few" && (down ? cur >= LAST_HELD : cur > LAST_HELD)) return;   // preview: the rest scroll freely
      // the dying tail of a turn that has already moved a service must not move another, nor leak out past the ends
      const busy = now < lockedUntil || (turnAt === movedAt && size < Math.max(25, peak * 0.5));
      if (!busy && (next < 0 || next > count - 1)) return;          // past the first or last service: the page scrolls on
      eat(e);
      if (busy) return;
      lockedUntil = now + HOLD; movedAt = turnAt;
      jump(next);
    };
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => window.removeEventListener("wheel", onWheel, { capture: true });
  }, [ref, count, mode, jump, glide]);

  return { at, jump };
}
