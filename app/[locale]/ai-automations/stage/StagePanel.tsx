"use client";

import { useRef } from "react";
import EpmScreen from "./EpmScreen";
import { useSceneLoop } from "./useSceneLoop";
import type { AiService, StageDict } from "./types";
import "./aiStage.css";
import "./epmScreen.css";

type Props = { active: number; services: AiService[]; words: StageDict };

/**
 * The window beside the list: one EPM Planning style screen that acts out the service in focus in
 * three steps. The line at its foot says each step in plain words, three marks show how far along it
 * is, and the story replays by itself.
 */
export default function StagePanel({ active, services, words }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const { step, again } = useSceneLoop(ref, active);
    const at = Math.min(step, 2);

    return (
        <div ref={ref} className="ais-panel">
            <div className="ais-stage" aria-hidden><EpmScreen w={words.epm} /></div>
            <div className="ais-cap">
                <div className="ais-marks" aria-hidden>{[0, 1, 2].map((k) => <i key={k} className={k <= at ? "is-on" : ""} />)}</div>
                <p key={`${active}-${at}`} aria-live="polite">{services[active].says[at]}</p>
                <button type="button" onClick={again} className="cursor-pointer">{words.again.value}</button>
            </div>
        </div>
    );
}
