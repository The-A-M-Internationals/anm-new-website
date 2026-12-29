"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const SIZE = 38;
/** The six faces of one block: how each is turned, and its colour (top lightest, sides darker, for depth) */
const FACES = [
  { turn: "rotateY(0deg)", shade: 0 }, { turn: "rotateY(90deg)", shade: 1 }, { turn: "rotateY(180deg)", shade: 2 },
  { turn: "rotateY(-90deg)", shade: 1 }, { turn: "rotateX(90deg)", shade: 3 }, { turn: "rotateX(-90deg)", shade: 2 },
];
const NAVY = ["#1b2b55", "#131f3c", "#0c1221", "#27397a"], GOLD = ["#c9a84c", "#a98a36", "#8a6f27", "#e3c973"];

function Block({ level, gold = false }: { level: number; gold?: boolean }) {
  return (
    <div data-block={level} className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]" style={{ width: SIZE, height: SIZE, margin: -SIZE / 2, transform: `translateY(${-level * SIZE}px)` }}>
      {FACES.map((f, i) => (
        <span key={i} className="absolute inset-0 border border-white/10" style={{ transform: `${f.turn} translateZ(${SIZE / 2}px)`, background: (gold ? GOLD : NAVY)[f.shade] }} />
      ))}
    </div>
  );
}

/**
 * Shown at the top of the chat while the assistant is still being set up: a small tower of blocks
 * that turns slowly while the gold top block is set down, lifted and set down again.
 * Transform and opacity only; with reduced motion the tower simply stands still.
 */
export default function ChatSetupNotice() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tower = el.querySelector("[data-tower]"), top = el.querySelector('[data-block="2"]');
      gsap.fromTo(tower, { rotateY: -35 }, { rotateY: 325, duration: 14, ease: "none", repeat: -1 });
      gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(top, { y: -2 * SIZE - 46, opacity: 0 }, { y: -2 * SIZE, opacity: 1, duration: 0.9, ease: "bounce.out" })
        .to(top, { y: -2 * SIZE - 46, opacity: 0, duration: 0.6, ease: "power2.in" }, "+=2.2");
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="flex items-center gap-3 rounded-2xl border border-[#e3e7ef] bg-[#f6f8fc] p-3">
      <div aria-hidden className="relative h-[124px] w-[104px] flex-none [perspective:520px]">
        <div className="absolute inset-0 top-[30px] [transform-style:preserve-3d] [transform:rotateX(-24deg)]">
          <div data-tower className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateY(-35deg)]">
            <Block level={0} />
            <Block level={1} />
            <Block level={2} gold />
          </div>
        </div>
      </div>
      <div className="min-w-0 text-[13px] leading-snug text-[#2b3245]">
        <strong className="block text-[15px] text-[#131f3c]">Still under construction</strong>
        Our AI assistant is being set up. For now it answers common questions about us and Oracle EPM. Full answers are coming soon.
      </div>
    </div>
  );
}
