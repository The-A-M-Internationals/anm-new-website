"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const TAU = Math.PI * 2;
type Seed = { u: number; v: number; w: number; blue: boolean; size: number };

/** Where particle `s` (number `i` of `n`) belongs in each of the three forms, in a -1..1 space. */
function place(shape: number, s: Seed, i: number, n: number, t: number): [number, number, number] {
    if (shape === 0) {                       // EPM Build Agent: a frame of beams, like a structure being built
        const q = (x: number) => (Math.floor(x * 4) / 3 - 0.5) * 1.15, run = (s.u - 0.5) * 1.15, axis = i % 3;
        return axis === 0 ? [run, q(s.v), q(s.w)] : axis === 1 ? [q(s.v), run, q(s.w)] : [q(s.v), q(s.w), run];
    }
    if (shape === 1) {                       // EPM Automation: a stream that never stops, running round a ring
        const a = s.u * TAU + t * 0.45, r = 0.26 * Math.sqrt(s.v), p = s.w * TAU, R = 0.8 + r * Math.cos(p);
        return [R * Math.cos(a), r * Math.sin(p), R * Math.sin(a)];
    }
    // AI on Oracle Cloud: a shell with a dense core kept inside it
    const core = i % 10 < 3, y = 1 - (2 * (i + 0.5)) / n, k = Math.sqrt(1 - y * y), a = i * 2.39996;
    const rad = core ? 0.32 * Math.cbrt(s.v) : 0.9;
    return [rad * k * Math.cos(a), rad * y, rad * k * Math.sin(a)];
}

/** One soft glowing dot, drawn once and then stamped for every particle of that colour. */
function glowDot(rgb: string) {
    const o = document.createElement("canvas");
    o.width = o.height = 32;
    const g = o.getContext("2d");
    if (!g) return o;
    const f = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    f.addColorStop(0, "rgba(" + rgb + ",1)");
    f.addColorStop(0.3, "rgba(" + rgb + ",0.45)");
    f.addColorStop(1, "rgba(" + rgb + ",0)");
    g.fillStyle = f;
    g.fillRect(0, 0, 32, 32);
    return o;
}

/**
 * The picture inside the services window, drawn live: a cloud of gold points that gathers into a
 * different form for each service and turns slowly, leaning a little toward the pointer. Runs on the
 * shared GSAP ticker, pauses off screen, caps pixel ratio; a still picture for reduced motion.
 */
export default function ParticleStage({ shape }: { shape: number }) {
    const ref = useRef<HTMLCanvasElement>(null);
    const want = useRef(shape);
    useEffect(() => { want.current = shape; }, [shape]);

    useEffect(() => {
        const cv = ref.current, c = cv?.getContext("2d"), host = cv?.parentElement;
        if (!cv || !c) return;
        const n = window.innerWidth < 760 ? 1400 : 2800;
        const seeds: Seed[] = Array.from({ length: n }, () => ({ u: Math.random(), v: Math.random(), w: Math.random(), blue: Math.random() < 0.14, size: 0.8 + Math.random() * 1.6 }));
        const pos = new Float32Array(n * 3).map(() => (Math.random() - 0.5) * 3);
        const goldDot = glowDot("232,196,96"), blueDot = glowDot("120,160,255");
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let W = 0, H = 0, live = true, tiltX = 0, tiltY = 0, aimX = 0, aimY = 0;

        const size = () => {
            const d = Math.min(window.devicePixelRatio || 1, 1.5);
            W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
        };
        const draw = (time: number) => {
            if (!live) return;
            tiltX += (aimX - tiltX) * 0.05; tiltY += (aimY - tiltY) * 0.05;
            const spin = time * 0.22 + tiltX, lean = 0.42 + tiltY, cs = Math.cos(spin), sn = Math.sin(spin), cl = Math.cos(lean), sl = Math.sin(lean);
            const scale = Math.min(W, H * 1.25) * 0.33, ease = calm ? 1 : 0.055;
            c.clearRect(0, 0, W, H);
            for (let i = 0; i < n; i++) {
                const s = seeds[i], [tx, ty, tz] = place(want.current, s, i, n, time), k = i * 3, e = Math.min(1, ease * (0.5 + s.u));
                pos[k] += (tx - pos[k]) * e; pos[k + 1] += (ty - pos[k + 1]) * e; pos[k + 2] += (tz - pos[k + 2]) * e;
                const x = pos[k] * cs - pos[k + 2] * sn, z0 = pos[k] * sn + pos[k + 2] * cs, y = pos[k + 1] * cl - z0 * sl, z = pos[k + 1] * sl + z0 * cl;
                const depth = 2.6 / (2.6 - z), px = W / 2 + x * scale * depth, py = H * 0.36 + y * scale * depth, r = s.size * depth * 3.4;
                c.globalAlpha = Math.max(0.12, Math.min(1, 0.2 + (depth - 0.7) * 0.9));
                c.drawImage(s.blue ? blueDot : goldDot, px - r / 2, py - r / 2, r, r);
            }
            c.globalAlpha = 1;
        };
        const move = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); aimX = ((e.clientX - b.left) / b.width - 0.5) * 0.9; aimY = ((e.clientY - b.top) / b.height - 0.5) * 0.5; };
        const rest = () => { aimX = 0; aimY = 0; };

        size();
        window.addEventListener("resize", size);
        const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; });
        io.observe(cv);
        if (!calm && window.matchMedia("(hover: hover) and (pointer: fine)").matches) { host?.addEventListener("pointermove", move); host?.addEventListener("pointerleave", rest); }
        let still = 0;
        if (calm) { draw(0); still = window.setInterval(() => draw(0), 400); } else gsap.ticker.add(draw);
        return () => {
            gsap.ticker.remove(draw); window.clearInterval(still); io.disconnect(); window.removeEventListener("resize", size);
            host?.removeEventListener("pointermove", move); host?.removeEventListener("pointerleave", rest);
        };
    }, []);

    return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}
