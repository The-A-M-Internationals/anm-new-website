import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Footer motion: the giant company name (`[data-foot-mark]`) rises from below the bottom edge as the
 * footer scrolls in and stays cropped; the columns (`[data-foot-col]`) fade up. Transform and opacity
 * only. With reduced motion everything simply sits in its final place.
 *
 * Set up one frame after mount and without self-removing (`once`) triggers, so it never changes the
 * trigger list while GSAP is still measuring the page's own new triggers.
 */
export function useFooterMotion(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const foot = ref.current;
    if (!foot) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const frame = requestAnimationFrame(() => {
      const mark = foot.querySelector("[data-foot-mark]");
      const cols = Array.from(foot.querySelectorAll("[data-foot-col]"));
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (mark) gsap.fromTo(mark, { yPercent: 70 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: foot, start: "top 90%", end: "bottom bottom", scrub: 0.5 } });
        if (cols.length) gsap.from(cols, { autoAlpha: 0, y: 30, duration: 0.8, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: foot, start: "top 75%" } });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => { if (mark) gsap.set(mark, { yPercent: 6 }); });
    });
    return () => { cancelAnimationFrame(frame); mm.revert(); };
  }, [ref]);
}
