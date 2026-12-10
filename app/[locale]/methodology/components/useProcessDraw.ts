import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * "Why Process Matters" motion: the heading words (`[data-word]`) rise from behind their masks, the
 * intro fades up, and each cell's line drawing (`[data-draw]`) draws itself when the cells arrive
 * and again when a cell is pointed at (mouse only). With reduced motion nothing is hidden or moved.
 *
 * Two plain timelines, no self-removing (`once`) triggers, and set up one frame after mount: a trigger
 * that removes itself while GSAP is still measuring the page's other new triggers crashes ScrollTrigger.
 */
export function useProcessDraw(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const cells = Array.from(root.querySelectorAll<HTMLElement>("[data-cell]"));
    const drawIn = (cell: HTMLElement) =>
      cell.querySelectorAll<SVGGeometryElement>("[data-draw]").forEach((el, k) => {
        const len = el.getTotalLength();
        gsap.fromTo(el, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", delay: k * 0.15, overwrite: true });
      });

    const mm = gsap.matchMedia();
    const frame = requestAnimationFrame(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const grid = root.querySelector("[data-cells]");
        const words = Array.from(root.querySelectorAll("[data-word]"));
        const lede = root.querySelector("[data-lede]");
        const head = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 80%" } });
        if (words.length) head.from(words, { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.06 }, 0);
        if (lede) head.from(lede, { y: 30, autoAlpha: 0, duration: 0.9, ease: "power3.out" }, 0.2);

        const body = gsap.timeline({ scrollTrigger: { trigger: grid, start: "top 80%" } });
        cells.forEach((cell, i) => {
          body.from(Array.from(cell.querySelectorAll("h3, p")), { y: 24, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.06 }, i * 0.12);
          body.call(() => drawIn(cell), undefined, i * 0.15);
        });
      });
      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
        const offs = cells.map((cell) => {
          const enter = () => drawIn(cell);
          cell.addEventListener("mouseenter", enter);
          return () => cell.removeEventListener("mouseenter", enter);
        });
        return () => offs.forEach((off) => off());
      });
    });
    return () => { cancelAnimationFrame(frame); mm.revert(); };
  }, [ref]);
}
