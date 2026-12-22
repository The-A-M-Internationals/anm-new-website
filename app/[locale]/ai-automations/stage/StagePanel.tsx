"use client";

import { useRef } from "react";
import BuildScene from "./BuildScene";
import CloudScene from "./CloudScene";
import NightScene from "./NightScene";
import { useSceneLoop } from "./useSceneLoop";
import type { AiService, StageDict } from "./types";
import "./aiStage.css";

type Props = { active: number; services: AiService[]; words: StageDict };

/**
 * The window beside the list: one working screen per service that acts out what the service does in
 * three steps. The line at its foot says each step in plain words, three marks show how far along it
 * is, and the story replays by itself.
 */
export default function StagePanel({ active, services, words }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const { step, again } = useSceneLoop(ref, active);
    const at = Math.min(step, 2);

    const scenes = [
        <BuildScene key="b" w={words.build} title={services[0].title} badge={services[0].badge} />,
        <NightScene key="n" w={words.night} title={services[1].title} />,
        <CloudScene key="c" w={words.cloud} title={services[2].title} />,
    ];

    return (
        <div ref={ref} className="ais-panel">
            <div className="ais-stage" aria-hidden>
                {scenes.map((scene, i) => (
                    <div key={i} data-scene className={`ais-scene ${i === active ? "is-on" : ""}`}>{scene}</div>
                ))}
            </div>
            <div className="ais-cap">
                <div className="ais-marks" aria-hidden>{[0, 1, 2].map((k) => <i key={k} className={k <= at ? "is-on" : ""} />)}</div>
                <p key={`${active}-${at}`} aria-live="polite">{services[active].says[at]}</p>
                <button type="button" onClick={again} className="cursor-pointer">{words.again.value}</button>
            </div>
        </div>
    );
}
