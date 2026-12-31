import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { build } from "./timelines/build";
import { cloud } from "./timelines/cloud";
import { night } from "./timelines/night";

const SCENES = [build, night, cloud];

/**
 * Plays the service in focus on the one screen: its story runs, rests, and runs again for as long as that
 * service stays in focus and the panel is on screen. `step` is where the story is (0 to 2, then 3 when
 * it has finished) and drives the caption and the step marks.
 * With reduced motion the picture is simply shown finished.
 */
export function useSceneLoop(panel: RefObject<HTMLElement | null>, active: number) {
    const [step, setStep] = useState(0);
    const tl = useRef<gsap.core.Timeline | null>(null);

    useEffect(() => {
        const el = panel.current;
        const root = el?.querySelector<HTMLElement>("[data-screen]");
        if (!el || !root) return;
        const mm = gsap.matchMedia();
        mm.add({ move: "(prefers-reduced-motion: no-preference)", still: "(prefers-reduced-motion: reduce)" }, (ctx) => {
            const line = gsap.timeline({ repeat: ctx.conditions?.still ? 0 : -1, repeatDelay: 4.2, delay: 0.35 });
            SCENES[active](root, line, setStep);
            if (ctx.conditions?.still) line.progress(1);
            tl.current = line;
        }, el);
        // nothing runs while the panel is off screen
        const seen = new IntersectionObserver(([e]) => tl.current?.paused(!e.isIntersecting));
        seen.observe(el);
        return () => { seen.disconnect(); mm.revert(); tl.current = null; };
    }, [panel, active]);

    const again = useCallback(() => tl.current?.restart(true), []);
    return { step, again };
}
