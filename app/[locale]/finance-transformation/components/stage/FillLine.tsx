'use client';

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

/**
 * A service's description that fills in word by word, pale to dark, each time the service changes.
 * With reduced motion the sentence is simply shown.
 */
export default function FillLine({ text, at }: { text: string; at: number }) {
    const ref = useRef<HTMLParagraphElement>(null);

    useLayoutEffect(() => {
        const root = ref.current;
        if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(root.children, { opacity: 0.22 }, { opacity: 1, duration: 0.3, stagger: 0.035, delay: 0.45, ease: "none" });
        }, root);
        return () => ctx.revert();
    }, [at]);

    return (
        <p ref={ref} className="mt-[3vh] min-h-[4.3em] max-w-[34rem] text-[clamp(17px,1.5vw,23px)] leading-[1.42] text-[#050E30]">
            {text.split(" ").map((word, i) => <span key={`${at}-${i}`}>{word} </span>)}
        </p>
    );
}
