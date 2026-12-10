"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * One founder's scroll story (desktop, motion allowed): the large photo shrinks and glides into its place in
 * the sentence, the sentence rises word by word, then the bio fills in word by word. Transform and clip-path
 * only. Phones and reduced motion keep the plain stacked layout from the markup.
 */
export function useFounderStory(ref: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const sec = ref.current;
        if (!sec) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();

        // set up one frame after mount, so the page's other triggers already exist
        const frame = requestAnimationFrame(() => {
            mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
                const pin = sec.querySelector<HTMLElement>("[data-pin]");
                const fly = sec.querySelector<HTMLElement>("[data-fly]");
                const slot = sec.querySelector<HTMLElement>("[data-slot]");
                if (!pin || !fly || !slot) return;
                const rtl = getComputedStyle(pin).direction === "rtl";

                /** the photo's large starting box, on the end side of the screen */
                const big = () => {
                    const H = pin.clientHeight, W = pin.clientWidth, h = H * 0.76, w = Math.min(h * 0.8, W * 0.44), pad = W * 0.055;
                    return { w, h, l: rtl ? pad : W - w - pad, t: (H - h) / 2 + H * 0.03 };
                };
                /** how far to move and shrink so the photo lands on its slot in the sentence */
                const end = () => {
                    const a = slot.getBoundingClientRect(), b = pin.getBoundingClientRect(), s = big();
                    return { x: a.left - b.left - s.l, y: a.top - b.top - s.t, k: a.width / s.w };
                };
                const place = () => { const s = big(); gsap.set(fly, { left: s.l, top: s.t, width: s.w, height: s.h, transformOrigin: "0 0" }); };
                place();

                // hidden starting states are set outright, so nothing depends on when a tween first renders
                const words = sec.querySelectorAll("[data-word]"), who = sec.querySelector("[data-who]"), paras = sec.querySelectorAll("[data-para]"), bw = sec.querySelectorAll("[data-bw]");
                gsap.set(words, { autoAlpha: 0, yPercent: 60 });
                gsap.set([who, ...paras], { autoAlpha: 0, y: 30 });
                gsap.set(bw, { opacity: 0.16 });

                const END = 1.31;                                         // both timelines share one length, so they stay in step
                const on = { trigger: sec, start: "top top", end: "bottom bottom", scrub: 1.2 };

                // the photo: its own timeline, re-measured whenever the layout is refreshed
                gsap.timeline({ scrollTrigger: { ...on, invalidateOnRefresh: true, onRefreshInit: place } })
                    .fromTo(fly,
                        { x: 0, y: 0, scale: 1, clipPath: () => `inset(0px 0px 0px 0px round ${pin.clientHeight * 0.018}px)` },
                        {
                            x: () => end().x, y: () => end().y, scale: () => end().k, ease: "sine.inOut", duration: 0.5,
                            clipPath: () => { const s = big(); return `inset(0px 0px ${s.h - s.w}px 0px round ${s.w / 2}px)`; },
                        }, 0.07)
                    .set({}, {}, END);

                // the words: name out, sentence in, then the bio fills in word by word
                gsap.timeline({ scrollTrigger: on })
                    .to(sec.querySelector("[data-cap]"), { autoAlpha: 0, y: -30, duration: 0.14, ease: "power1.in" }, 0.05)
                    .to(words, { autoAlpha: 1, yPercent: 0, duration: 0.16, stagger: 0.024, ease: "power2.out" }, 0.32)
                    .to(who, { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out" }, 0.62)
                    .to(paras, { autoAlpha: 1, y: 0, duration: 0.1, stagger: 0.03, ease: "power2.out" }, 0.68)
                    .to(bw, { opacity: 1, duration: 0.03, ease: "none", stagger: { amount: 0.46 } }, 0.76)
                    .set({}, {}, END);
            });
        });

        return () => { cancelAnimationFrame(frame); mm.revert(); };
    }, [ref]);
}
