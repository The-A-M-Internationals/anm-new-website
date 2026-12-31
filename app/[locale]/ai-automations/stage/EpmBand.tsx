import { NIGHT } from "./epmData";
import type { EpmWords } from "./types";

/**
 * The agent's strip under the grid: one place for the plan, the night log and the answer.
 * Every line is in the page from the start; the story shows one at a time.
 */
export default function EpmBand({ w }: { w: EpmWords }) {
    const tag = (n: number) => w.tags[n].value;
    const night = NIGHT.map((e, i) => `${e.time} · ${w.ents[i].value} · ${e.records} ${i === 4 ? w.consolidated.value : w.loaded.value}`);
    const lines: [string, string, string][] = [
        ["ready", tag(0), w.ready.value], ["plan", tag(1), w.plan.value], ["building", tag(2), w.building.value], ["built", tag(3), w.built.value],
        ["started", tag(4), w.started.value], ...night.map((text, i): [string, string, string] => [`ent${i}`, tag(4), text]), ["morning", tag(5), w.morning.value],
        ["connected", tag(6), w.connected.value], ["reading", tag(7), w.reading.value], ["answer", tag(8), w.answer.value],
    ];
    return (
        <div className="ais-e-band">
            <div className="ais-e-msgs">
                {lines.map(([key, label, text]) => <div key={key} data-msg={key}><small>{label}</small><p>{text}</p></div>)}
            </div>
            <span data-go className="ais-e-go">{w.approve.value}</span>
            <div className="ais-e-chips">
                <span data-chip="members">{w.members.value} <b data-count="214">214</b> {w.of.value} 214</span>
                <span data-chip="forms">{w.forms.value} <b data-count="6">6</b> · {w.rules.value} <b data-count="12">12</b></span>
                <span data-chip="tests">{w.tests.value} <b data-count="48">48</b> {w.of.value} 48</span>
                <span data-chip="login" className="is-set">{w.beforeLogin.value}</span>
                <span data-chip="sources" className="is-set">{w.sources.value}</span>
                <span data-chip="none" className="is-set">{w.none.value}</span>
            </div>
        </div>
    );
}
