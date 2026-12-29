"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The ring round "10%" follows the scroll: it is drawn as the sentence moves up the screen and
 * undrawn when the visitor scrolls back. With reduced motion the ring is simply shown complete.
 */
export function useTenPercentOpening(ref: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const sec = ref.current;
        const path = sec?.querySelector<SVGPathElement>("[data-ring]");
        if (!sec || !path) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            // a dash as long as the line hides it; sliding the dash away draws it
            const len = Math.ceil(path.getTotalLength()) + 2;
            gsap.set(path, { strokeDasharray: len });
            gsap.fromTo(path, { strokeDashoffset: len }, {
                strokeDashoffset: 0, ease: "none",
                scrollTrigger: { trigger: path, start: "top 85%", end: "top 35%", scrub: 0.6 },
            });
        });

        return () => mm.revert();
    }, [ref]);
}
