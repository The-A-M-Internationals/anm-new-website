"use client";

import { useEffect, useState, type RefObject } from "react";
import gsap from "gsap";

/**
 * Corporate Social Responsibility "in focus": which cause is sharp.
 * - While the section is on screen and nobody is pointing at it, the focus moves to the next cause every few seconds.
 * - Pointing at, focusing or tapping a cause holds it; moving away lets the rotation carry on.
 * - Mouse only: the photos drift a little against the pointer, the nearer ones more.
 * - Reduced motion: no rotation and no drift; the visitor picks.
 */
export function useCsrFocus(ref: RefObject<HTMLElement | null>, count: number) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!seen || held || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % count), 2800);
    return () => window.clearInterval(timer);
  }, [seen, held, count]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const movers = gsap.utils.toArray<HTMLElement>("[data-depth]", el).map((p) => ({
        d: Number(p.dataset.depth), x: gsap.quickTo(p, "x", { duration: 0.9, ease: "power3.out" }), y: gsap.quickTo(p, "y", { duration: 0.9, ease: "power3.out" }),
      }));
      const move = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
        movers.forEach((m) => { m.x(-nx * m.d * 2); m.y(-ny * m.d * 2); });
      };
      el.addEventListener("pointermove", move);
      return () => el.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  }, [ref]);

  return { active, hold: (i: number) => { setHeld(true); setActive(i); }, release: () => setHeld(false) };
}
