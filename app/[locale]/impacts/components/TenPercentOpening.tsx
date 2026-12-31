"use client";

import { useRef } from "react";
import { useIntlayer } from "next-intlayer";
import { useTenPercentOpening } from "./useTenPercentOpening";

const RING = "M158 14C124 2 60 4 30 22 4 38 6 68 34 82c38 18 112 16 142-6 24-18 18-48-8-60C140 4 84 6 52 18 26 28 16 48 24 62";

/** The sentence with the figure wrapped, so a ring can be drawn round it */
function Sentence({ text }: { text: string }) {
    const [before, figure, after] = text.split(/(10%)/);
    if (!figure) return <>{text}</>;
    return (
        <>
            {before}
            <span className="relative inline-block whitespace-nowrap">
                {figure}
                <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden className="absolute -left-[16%] -top-[24%] w-[132%] h-[150%] overflow-visible pointer-events-none">
                    <path data-ring d={RING} fill="none" stroke="#C9A13B" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </span>
            {after}
        </>
    );
}

/** Impact page, in place of the old graph: the 10% sentence alone in the centre; scrolling draws the ring, scrolling back undoes it */
export default function TenPercentOpening() {
    const content = useIntlayer("impactsChildWelfare");
    const ref = useRef<HTMLElement>(null);
    useTenPercentOpening(ref);

    return (
        <section ref={ref} className="flex min-h-[70vh] flex-col items-center justify-center gap-10 bg-[#FFFBED] px-6 py-20 text-center text-[#050E30] md:gap-16 md:px-12 lg:min-h-screen">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">{content.headerTitle.value}</h2>
            <p className="max-w-[13.5em] text-[clamp(38px,7.6vw,128px)] font-medium leading-[1.04] tracking-[-0.035em]">
                <Sentence text={content.headerDescription.value} />
            </p>
        </section>
    );
}
