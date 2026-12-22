import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * AI services scroll behaviour: the tall block (`ref`) keeps its inner screen stuck (CSS sticky) for two screens of scrolling while the
 * service in focus steps forward (`onStep`), and the hero text above (`[data-ai-hero-copy]`) dims as
 * the white sheet slides over it. Off for reduced motion: the list is then simply clickable.
 * Set up one frame after mount and without self-removing triggers (see useProcessDraw).
 */
export function useServicePin(ref: RefObject<HTMLElement | null>, count: number, onStep: (i: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const frame = requestAnimationFrame(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: el, start: "top top", end: "bottom bottom",
          onUpdate: (self) => {
            const at = Math.min(count - 0.001, self.progress * count), i = Math.floor(at);
            onStep(i);
            // how far the scroll is through the service in focus, for the gold rule above its row
            el.style.setProperty("--ais-t", (at - i).toFixed(3));
          },
        });
        const copy = document.querySelector("[data-ai-hero-copy]");
        if (copy) gsap.to(copy, { opacity: 0.15, y: -50, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true } });
      });
    });
    return () => { cancelAnimationFrame(frame); mm.revert(); };
    // onStep is a state setter wrapper; it does not need to restart the triggers
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, count]);
}
