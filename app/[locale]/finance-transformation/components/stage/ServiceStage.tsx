'use client';

import { useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import FillLine from "./FillLine";
import LessonFigure from "./LessonFigure";
import TickList from "./TickList";
import { offsetOf, readSkipMode } from "./skipPreview";
import { STEP, useServiceStage } from "./useServiceStage";
import type { Service, StageLabels } from "./types";

const arrow = "absolute top-1/2 z-10 grid size-[54px] -translate-y-1/2 cursor-pointer place-items-center text-[#050E30] transition-all duration-150 ease-in-out hover:scale-110 hover:text-[#ab8d2b] disabled:cursor-default disabled:opacity-20 disabled:hover:scale-100 disabled:hover:text-[#050E30]";

/**
 * The Finance services, one at a time (large screens). The stage holds the screen while the visitor
 * scrolls: the service name swaps inside a mask, its description fills in, its list ticks itself off,
 * and a small visual lesson plays beside it. Every service waits in a row along the bottom with the
 * current one large in the middle; the arrows, the arrow keys or a click on a name move to it.
 */
export default function ServiceStage({ services, labels }: { services: Service[]; labels: StageLabels }) {
    const ref = useRef<HTMLElement>(null);
    const groupOf = useMemo(() => services.map((s) => s.groupIndex), [services]);
    const groups = useMemo(() => [...new Set(services.map((s) => s.group))], [services]);
    const [mode] = useState(readSkipMode);   // preview only: ?skip=few
    const { at, jump } = useServiceStage(ref, groupOf, mode);
    const current = services[at];
    const firstManaged = services.findIndex((s) => s.groupIndex === 1);

    return (
        <section ref={ref} className="no-global-reveal relative bg-white text-[#050E30]" style={{ height: `calc(100svh + ${offsetOf(services.length - 1, STEP, mode)}px)` }}
            onKeyDown={(e) => { if (e.key === "ArrowRight") jump(at + 1); if (e.key === "ArrowLeft") jump(at - 1); }}>
            {/* in-page links (#planning-budgeting …) land on the matching service */}
            {services.map((s, k) => <span key={s.id} id={s.id} className="absolute start-0" style={{ top: offsetOf(k, STEP, mode) }} />)}
            {firstManaged > 0 && <span id="managed-services" className="absolute start-0" style={{ top: offsetOf(firstManaged, STEP, mode) }} />}

            <div className="sticky top-0 mx-auto grid h-[100svh] min-h-[640px] max-w-[1500px] grid-rows-[auto_1fr_auto] px-[5vw] pb-[2vh] pt-24">
                <div className="relative h-[1.3em] overflow-hidden text-[clamp(16px,1.5vw,22px)] font-semibold text-[#ab8d2b]">
                    {groups.map((g) => <span key={g} data-group className="absolute start-0 top-0 whitespace-nowrap will-change-transform">{g}</span>)}
                </div>

                <div className="grid min-h-0 grid-cols-2 items-center gap-[5vw]">
                    <div className="min-w-0">
                        <h3 className="relative h-[2.08em] text-[clamp(28px,3.9vw,66px)] font-bold leading-[1.04] tracking-[-0.035em] [clip-path:inset(0_-100vw)] rtl:h-[2.6em] rtl:leading-[1.3] rtl:tracking-normal">
                            {services.map((s, k) => (
                                <span key={s.id} data-name aria-hidden={k !== at} className="absolute bottom-0 start-0 max-w-full will-change-transform">{s.title}</span>
                            ))}
                        </h3>
                        <FillLine text={current.description} at={at} />
                        <TickList items={current.tags} at={at} />
                    </div>
                    <LessonFigure at={at} labels={labels} />
                </div>

                <div data-rail className="relative -mx-[5vw] h-[78px] overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent)]">
                    <button type="button" aria-label={labels.previous} disabled={at === 0} onClick={() => jump(at - 1)} className={`${arrow} start-[5vw]`}>
                        <ArrowLeft className="size-7 rtl:-scale-x-100" strokeWidth={1.6} />
                    </button>
                    <div data-track className="absolute left-0 top-0 flex h-full items-center gap-[46px] whitespace-nowrap will-change-transform">
                        {services.map((s, k) => (
                            <button key={s.id} type="button" onClick={() => jump(k)} aria-current={k === at}
                                className={`relative py-2 transition-colors duration-150 ease-in-out ${k === at
                                    ? "mx-[26px] cursor-default text-[30px] font-bold tracking-[-0.02em] text-[#050E30] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-[#C9A13B] rtl:tracking-normal"
                                    : "cursor-pointer text-[19px] font-medium text-[#050E30]/30 hover:text-[#ab8d2b]"}`}>
                                {s.title}
                            </button>
                        ))}
                    </div>
                    <button type="button" aria-label={labels.next} disabled={at === services.length - 1} onClick={() => jump(at + 1)} className={`${arrow} end-[5vw]`}>
                        <ArrowRight className="size-7 rtl:-scale-x-100" strokeWidth={1.6} />
                    </button>
                </div>
            </div>
        </section>
    );
}
