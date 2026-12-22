"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

/**
 * A service's three points as pills that tick themselves off, the same way the Finance Transformation
 * list does: for each one the ring closes in gold, the tick is drawn inside it, and the words turn
 * from pale to dark, one after another. It replays each time its service comes into focus (`on`).
 * With reduced motion every point is simply shown ticked.
 */
export default function PointTicks({ items, on }: { items: string[]; on: boolean }) {
    const ref = useRef<HTMLUListElement>(null);

    useLayoutEffect(() => {
        const root = ref.current;
        if (!root || !on || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
    }, [on]);

    return (
        <ul ref={ref}>
            {items.map((item) => (
                <li key={item}>
                    <svg viewBox="0 0 20 20" aria-hidden>
                        <circle cx="10" cy="10" r="8.5" fill="none" stroke="rgba(11,20,51,.2)" strokeWidth="1.6" />
                        <circle data-tick-ring cx="10" cy="10" r="8.5" fill="none" stroke="#C9A13B" strokeWidth="1.8" pathLength={1} strokeDasharray="1" transform="rotate(-90 10 10)" />
                        <path data-tick-mark d="M6 10.4 L9 13.2 L14.2 7.2" fill="none" stroke="#C9A13B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" />
                    </svg>
                    <span data-tick-text>{item}</span>
                </li>
            ))}
        </ul>
    );
}
