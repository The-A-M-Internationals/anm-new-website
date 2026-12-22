'use client';

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

/**
 * What a service includes, as a list that ticks itself off: for each line the ring closes in gold,
 * the tick is drawn inside it, and the words turn from pale to dark, one line after another.
 * `at` is the service index; the list replays whenever it changes. With reduced motion every line
 * is simply shown ticked.
 */
export default function TickList({ items, at }: { items: string[]; at: number }) {
    const ref = useRef<HTMLUListElement>(null);

    useLayoutEffect(() => {
        const root = ref.current;
        if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ctx = gsap.context(() => {
            const rows = Array.from(root.children);
            gsap.from(rows, { y: 10, opacity: 0, duration: 0.45, stagger: 0.05, delay: 0.5, ease: "power3.out" });
            rows.forEach((row, n) => {
                const when = 1.2 + n * 0.32;
                gsap.fromTo(row.querySelector("[data-tick-ring]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, delay: when, ease: "power2.inOut" });
                gsap.fromTo(row.querySelector("[data-tick-mark]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, delay: when + 0.25, ease: "power2.out" });
                gsap.fromTo(row.querySelector("[data-tick-text]"), { opacity: 0.35 }, { opacity: 1, duration: 0.3, delay: when + 0.2 });
            });
        }, root);
        return () => ctx.revert();
    }, [at]);

    return (
        <ul ref={ref} className="mt-[2.4vh] grid min-h-[150px] max-w-[40rem] grid-cols-2 content-start gap-x-6 gap-y-[11px] text-[#050E30]">
            {items.map((item) => (
                <li key={`${at}-${item}`} className="flex items-start gap-2.5 text-[15.5px] font-medium leading-tight">
                    <svg viewBox="0 0 20 20" aria-hidden className="-mt-px size-5 flex-none overflow-visible">
                        <circle cx="10" cy="10" r="8.5" fill="none" stroke="rgba(5,14,48,.2)" strokeWidth="1.6" />
                        <circle data-tick-ring cx="10" cy="10" r="8.5" fill="none" stroke="#C9A13B" strokeWidth="1.8" pathLength={1} strokeDasharray="1" transform="rotate(-90 10 10)" />
                        <path data-tick-mark d="M6 10.4 L9 13.2 L14.2 7.2" fill="none" stroke="#C9A13B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" />
                    </svg>
                    <span data-tick-text>{item}</span>
                </li>
            ))}
        </ul>
    );
}
