"use client";

import { useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOTION = "(prefers-reduced-motion: no-preference)";
const QUERIES = {
  desktop: `(min-width: 1024px) and ${MOTION}`,
  mobile: `(max-width: 1023.98px) and ${MOTION}`,
  reduce: "(prefers-reduced-motion: reduce)",
};

/**
 * Scroll motion for the home services rows (each [data-row]: [data-block] copy + [data-film] box).
 * - Desktop: each row holds still for a short stretch when it reaches the middle of the screen (CSS sticky,
 *   so the browser does the hold); scrolling through that stretch fills its sentence in letter by letter.
 * - Phones / tablets: no hold; the sentence fills in as the row scrolls up the screen.
 * - A row's film plays for as long as any part of its box is on screen (the hold never pauses it) and
 *   stops once it is scrolled past.
 * - Reduced motion: text at full strength, stills only.
 * Returns, per row, whether its film may play, and whether motion is allowed at all.
 */
export function useStageMotion(stageRef: RefObject<HTMLElement | null>) {
  const [playing, setPlaying] = useState<boolean[]>([]);
  const [motion, setMotion] = useState(false);

  useGSAP(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const rows = gsap.utils.toArray<HTMLElement>("[data-row]", stage);

    gsap.matchMedia().add(QUERIES, (ctx) => {
      const { desktop, reduce } = ctx.conditions as Record<keyof typeof QUERIES, boolean>;
      setMotion(!reduce);
      if (reduce) return;

      const watchers: IntersectionObserver[] = [];
      rows.forEach((row, i) => {
        const block = row.querySelector("[data-block]"), film = row.querySelector("[data-film]");
        const hold = row.parentElement;
        if (!block || !film || !hold) return;
        const letters = block.querySelectorAll("[data-fill]");
        gsap.set(letters, { opacity: 0.18 });
        gsap.to(letters, {
          opacity: 1, duration: 0.1, ease: "none", stagger: 0.015,
          scrollTrigger: desktop
            // the hold itself is CSS (sticky); this only ties the fill to the stretch where the row stands still
            ? {
                trigger: hold, scrub: 0.3, invalidateOnRefresh: true,
                start: () => `top ${(window.innerHeight - row.offsetHeight) / 2}px`,
                end: () => `+=${Math.max(1, hold.offsetHeight - row.offsetHeight)}`,
              }
            : { trigger: block, start: "top 85%", end: "top 30%", scrub: 0.3 },
        });
        // Plain visibility, so the film plays exactly while any part of its box is on screen
        const seen = new IntersectionObserver(([entry]) =>
          setPlaying((now) => { const next = [...now]; next[i] = entry.isIntersecting; return next; }));
        seen.observe(film);
        watchers.push(seen);
      });
      return () => { watchers.forEach((w) => w.disconnect()); setPlaying([]); };
    });
  }, { scope: stageRef });

  return { playing, motion };
}
