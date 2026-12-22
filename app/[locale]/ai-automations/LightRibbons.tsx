"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Hero backdrop: seven slow ribbons of gold and blue light drawn on a canvas. Runs on the shared
 * GSAP ticker, pauses while off screen, caps pixel ratio at 1.5, and draws one still frame when the
 * visitor prefers reduced motion.
 */
export default function LightRibbons() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const cv = ref.current;
        const c = cv?.getContext("2d");
        if (!cv || !c) return;
        let W = 0, H = 0, live = true;

        const size = () => {
            const d = Math.min(window.devicePixelRatio || 1, 1.5);
            W = cv.clientWidth; H = cv.clientHeight;
            cv.width = W * d; cv.height = H * d;
            c.setTransform(d, 0, 0, d, 0, 0);
        };
        const draw = (time: number) => {
            if (!live) return;
            c.clearRect(0, 0, W, H);
            c.globalCompositeOperation = "lighter";
            for (let r = 0; r < 7; r++) {
                const gold = r % 3 === 0, p = time * 0.12 + r * 0.9, x0 = W * (0.35 + r * 0.07), sway = Math.sin(p) * W * 0.08;
                const g = c.createLinearGradient(x0, 0, W, H);
                g.addColorStop(0, "rgba(227,201,115,0)");
                g.addColorStop(0.45, gold ? "rgba(227,201,115,.75)" : "rgba(96,140,255,.5)");
                g.addColorStop(1, "rgba(227,201,115,0)");
                c.strokeStyle = g; c.lineWidth = gold ? 2.8 : 1.2; c.shadowBlur = 18; c.shadowColor = gold ? "#E3C973" : "#3b6cff";
                c.beginPath();
                c.moveTo(x0 - W * 0.2 + sway, -20);
                c.bezierCurveTo(x0 + W * 0.3 + sway, H * 0.25, x0 - W * 0.1 - sway, H * 0.7, W + 40, H * (0.55 + r * 0.07) + Math.cos(p) * 30);
                c.stroke();
            }
        };

        size();
        window.addEventListener("resize", size);
        const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; });
        io.observe(cv);
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (calm) draw(0); else gsap.ticker.add(draw);
        return () => { gsap.ticker.remove(draw); io.disconnect(); window.removeEventListener("resize", size); };
    }, []);

    // Mirrored in Arabic so the light still falls on the side away from the text
    return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full rtl:-scale-x-100" />;
}
