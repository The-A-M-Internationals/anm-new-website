"use client";

import { useRef } from "react";
import StageCopy from "./StageCopy";
import VideoLayer from "./VideoLayer";
import { useStageMotion } from "./useStageMotion";
import type { ShowcaseService } from "./types";

/* The film box has a notch on the side that faces the copy (mirrored for Arabic). It is a small
   page-coloured shape laid over the box edge, not a cut-out of the box: cutting a playing video
   with clip-path makes the browser redraw it through a mask on every frame, which made scrolling stutter. */
const NOTCH_SHAPE = [
  /* box on the end side: notch on its start edge */
  "start-0 ltr:[clip-path:polygon(0_0,100%_12%,100%_88%,0_100%)] rtl:[clip-path:polygon(100%_0,0_12%,0_88%,100%_100%)]",
  /* box on the start side: notch on its end edge */
  "end-0 ltr:[clip-path:polygon(100%_0,0_12%,0_88%,100%_100%)] rtl:[clip-path:polygon(0_0,100%_12%,100%_88%,0_100%)]",
];

/**
 * One row per service, each with its own film box:
 * - Desktop: the first service has its copy on the start side and its film on the end side; the next row
 *   underneath is mirrored (film on the start side), and so on.
 * - Phones / tablets: film box, then its copy, one service after the other.
 * The films are the centred cuts, so the animation sits in the middle of the box.
 */
export default function ShowcaseStage({ services, byWord }: { services: ShowcaseService[]; byWord: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { playing, motion } = useStageMotion(stageRef);

  return (
    <div ref={stageRef} className="no-global-reveal">
      {services.map((service, i) => {
        const boxAtEnd = i % 2 === 0;
        return (
          /* Desktop hold, done by the browser itself (sticky): the wrapper is taller than the row by the
             hold distance, and the row stays centred on screen while that extra height scrolls by. */
          <div key={service.id} data-hold className={`lg:motion-safe:h-[calc(min(84svh,680px)+70svh)] ${i ? "lg:mt-[clamp(64px,12vh,140px)]" : ""}`}>
          <div
            data-row
            className={`lg:motion-safe:sticky lg:motion-safe:top-[calc(50svh-min(42svh,340px))] lg:grid lg:items-center lg:gap-x-[clamp(20px,5vw,80px)] ${
              boxAtEnd ? "lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)]"
            }`}
          >
            <div
              data-film
              aria-hidden
              className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#08090c] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(84svh,680px)] ${
                boxAtEnd ? "lg:order-2" : ""
              }`}
            >
              <VideoLayer scene={service.id} active={!!playing[i]} flip={false} motion={motion} centred />
              <span className={`pointer-events-none absolute top-[28%] h-[42%] w-[5%] bg-[#F4F6F9] ${NOTCH_SHAPE[boxAtEnd ? 0 : 1]}`} />
            </div>
            <StageCopy service={service} index={i} byWord={byWord} />
          </div>
          </div>
        );
      })}
    </div>
  );
}
