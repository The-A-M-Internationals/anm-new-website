"use client";

import { useEffect, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Mission viewfinder (desktop, motion allowed): while the section is held on screen, the strip of
 * photos runs up through the frame and the value in the frame becomes the active one.
 * Transform only. Returns the active value's position in the list.
 */
export function useViewfinder(ref: RefObject<HTMLElement | null>, count: number) {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const sec = ref.current;
        if (!sec) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();

        // set up one frame after mount, so the page's other triggers already exist
        const frame = requestAnimationFrame(() => {
            mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
                const strip = sec.querySelector<HTMLElement>("[data-strip]");
                if (!strip || strip.children.length < 2) return;
                /** distance from one photo to the next */
                const step = () => (strip.children[1] as HTMLElement).offsetTop - (strip.children[0] as HTMLElement).offsetTop;
                gsap.to(strip, {
                    y: () => -step() * (count - 1),
                    ease: "none",
                    scrollTrigger: {
                        trigger: sec, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true,
                        onUpdate: (s) => setActive(Math.round(s.progress * (count - 1))),
                    },
                });
                return () => setActive(0);
            });
        });

        return () => { cancelAnimationFrame(frame); mm.revert(); };
    }, [ref, count]);

    return active;
}
