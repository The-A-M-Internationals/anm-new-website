"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";


const PHOTOS = "abcdefgh".split("").map((k) => `/redesign/trail-${k}.jpg`);
const W = 236, H = 168;

/**
 * Closing banner photo trail (mouse devices, motion allowed): the pointer leaves a trail of photos
 * behind it. Until someone moves the pointer, a slow loop shows the effect. Transform and opacity only.
 */
export function useInnovationTrail(ref: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const band = ref.current;
        if (!band) return;

        const mm = gsap.matchMedia();

        mm.add("(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
            const pool = PHOTOS.map((src) => {
                const el = document.createElement("div");
                el.setAttribute("aria-hidden", "true");
                el.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;border-radius:12px;overflow:hidden;opacity:0;z-index:1;pointer-events:none;will-change:transform`;
                const img = document.createElement("img");
                img.src = src; img.alt = ""; img.decoding = "async";
                img.style.cssText = "display:block;width:100%;height:100%;object-fit:cover";
                el.appendChild(img);
                band.appendChild(el);
                return el;
            });

            let n = 0, lx = -999, ly = -999;
            let auto: gsap.core.Tween | null = null;
            const drop = (x: number, y: number) => {
                if (Math.hypot(x - lx, y - ly) < 110) return;
                const dx = x - lx, dy = y - ly;
                lx = x; ly = y;
                const el = pool[n++ % pool.length];
                gsap.killTweensOf(el);
                gsap.timeline()
                    .fromTo(el, { x: x - W / 2, y: y - H / 2, scale: 0.4, opacity: 1, rotation: gsap.utils.random(-10, 10) }, { scale: 1, duration: 0.5, ease: "expo.out" })
                    .to(el, { x: `+=${gsap.utils.clamp(-60, 60, dx * 0.4)}`, y: `+=${gsap.utils.clamp(-60, 60, dy * 0.4)}`, duration: 1.1, ease: "power2.out" }, 0)
                    .to(el, { opacity: 0, scale: 0.7, duration: 0.5, ease: "power2.in" }, 0.75);
            };
            const onMove = (e: PointerEvent) => {
                const b = band.getBoundingClientRect();
                auto?.kill(); auto = null;
                drop(e.clientX - b.left, e.clientY - b.top);
            };
            band.addEventListener("pointermove", onMove);

            const loop = { t: 0 };
            let moved = false;
            band.addEventListener("pointermove", () => { moved = true; }, { once: true });
            // the loop runs only while the banner is on screen
            const io = new IntersectionObserver(([entry]) => {
                auto?.kill(); auto = null;
                if (!entry.isIntersecting || moved) return;
                auto = gsap.to(loop, {
                    t: Math.PI * 2, duration: 7, ease: "none", repeat: -1,
                    onUpdate: () => { const b = band.getBoundingClientRect(); drop(b.width * (0.5 + 0.36 * Math.cos(loop.t)), b.height * (0.5 + 0.3 * Math.sin(loop.t * 2))); },
                });
            }, { threshold: 0.4 });
            io.observe(band);

            return () => {
                band.removeEventListener("pointermove", onMove);
                io.disconnect(); auto?.kill();
                pool.forEach((el) => { gsap.killTweensOf(el); el.remove(); });
            };
        });

        return () => mm.revert();
    }, [ref]);
}
