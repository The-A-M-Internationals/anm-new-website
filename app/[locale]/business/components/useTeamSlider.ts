import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SMALL = 0.34;   // how small the waiting people are next to the one in the middle
const GAP = 14;

/**
 * Team slider motion. Every person (`[data-member]`) is the same full-size card; the chosen one sits in
 * the middle of `[data-stage]` and the rest are scaled down and lined up at its sides, so moving between
 * people is transform only. Heading words (`[data-rise]`) rise from their masks when the section arrives.
 */
export function useTeamSlider(ref: RefObject<HTMLElement | null>, count: number, rtl: boolean) {
  const [picked, setPicked] = useState(1);
  const at = Math.max(0, Math.min(count - 1, picked));
  const placed = useRef(false);
  const downX = useRef(0);
  const go = useCallback((i: number) => setPicked(Math.max(0, Math.min(count - 1, i))), [count]);

  useEffect(() => {
    const root = ref.current;
    const stage = root?.querySelector<HTMLElement>("[data-stage]");
    const cards = Array.from(root?.querySelectorAll<HTMLElement>("[data-member]") ?? []);
    if (!stage || !cards.length) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const place = (animate: boolean) => {
      const big = cards[0].offsetWidth, small = big * SMALL, mid = stage.clientWidth / 2 - big / 2, dir = rtl ? -1 : 1;
      cards.forEach((card, k) => {
        const x = k === at ? mid : k < at ? mid - (at - k) * (small + GAP) : mid + big + GAP + (k - at - 1) * (small + GAP);
        gsap.to(card, { x: x * dir, scale: k === at ? 1 : SMALL, duration: animate && !calm ? 0.9 : 0, ease: "expo.out", overwrite: true });
      });
    };
    place(placed.current);
    if (!placed.current) { placed.current = true; gsap.set(stage, { autoAlpha: 1 }); }

    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [ref, at, rtl, count]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    // one frame after mount: a trigger made while GSAP is still measuring the page's other new triggers crashes it
    const frame = requestAnimationFrame(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(root.querySelectorAll("[data-rise]"), { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: root, start: "top 75%" } });
      });
    });
    return () => { cancelAnimationFrame(frame); mm.revert(); };
  }, [ref]);

  /** next/previous in reading order, whichever way the page runs */
  const step = (visual: number) => go(at + visual * (rtl ? -1 : 1));
  const swipe = {
    onPointerDown: (e: PointerEvent) => { downX.current = e.clientX; },
    onPointerUp: (e: PointerEvent) => { const d = e.clientX - downX.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); },
  };
  return { at, go, step, swipe };
}
