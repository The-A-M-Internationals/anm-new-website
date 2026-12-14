'use client';

import { useRef } from "react";
import { LESSONS_MARKUP } from "./lessons";
import { useLessons } from "./useLessons";
import type { StageLabels } from "./types";

/** One object for good: React writes the drawing into the page again whenever it is handed a new one, which wipes the running lessons */
const DRAWING = { __html: LESSONS_MARKUP };

/**
 * The drawing side of the stage: the current service's small visual lesson on plain white, and under
 * it a playhead (a thin line with a gold marker) that shows how far through the lesson is. "Pause"
 * holds the lesson; a click on the line jumps to that moment. The drawing always reads left to right.
 */
export default function LessonFigure({ at, labels }: { at: number; labels: StageLabels }) {
    const svg = useRef<SVGSVGElement>(null);
    const bar = useRef<HTMLDivElement>(null);
    const { paused, toggle, seek } = useLessons(svg, bar, at);

    return (
        <div dir="ltr" className="w-full max-w-[640px] justify-self-center">
            <svg ref={svg} viewBox="40 80 440 440" aria-hidden className="mx-auto block max-h-[58svh] w-full overflow-visible"
                dangerouslySetInnerHTML={DRAWING} />
            <div className="mt-1 flex items-center gap-4 px-[10%] text-[13px] motion-reduce:hidden">
                <button type="button" onClick={toggle}
                    className="w-16 cursor-pointer text-start font-semibold text-[#050E30] transition-all duration-150 ease-in-out hover:text-[#ab8d2b]">
                    {paused ? labels.play : labels.pause}
                </button>
                <div ref={bar} onClick={seek} className="relative h-[22px] flex-1 cursor-pointer [--p:0]">
                    <span className="absolute inset-x-0 top-[10px] h-0.5 bg-[#050E30]/15" />
                    <span className="absolute inset-x-0 top-[10px] h-0.5 origin-left bg-[#050E30] [transform:scaleX(var(--p))]" />
                    <span className="absolute top-[5px] size-3 -translate-x-1/2 rounded-full bg-[#C9A13B] [left:calc(var(--p)*100%)]" />
                </div>
            </div>
        </div>
    );
}
