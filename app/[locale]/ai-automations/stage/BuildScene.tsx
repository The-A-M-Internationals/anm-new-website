import ScreenHead from "./ScreenHead";
import type { StageDict } from "./types";

/** EPM Build Agent: the app's dimensions on one side, the agent building a new one on the other. */
export default function BuildScene({ w, title, badge }: { w: StageDict["build"]; title: string; badge: string | null }) {
    return (
        <>
            <ScreenHead title={title} sub={w.sub.value} badge={badge} status={w.status} />
            <div className="ais-body ais-b0">
                <div className="ais-tree">
                    <span className="ais-lab">{w.dimsLabel.value}</span>
                    {w.dims.map((d) => <div key={d.value}>{d.value}</div>)}
                    <div data-new className="ais-new">{w.added.value}<i>{w.fresh.value}</i></div>
                    <p><span>{w.forms.value} <b data-count="6">6</b></span><span>{w.rules.value} <b data-count="12">12</b></span></p>
                </div>
                <div className="ais-work">
                    <div className="ais-bubble"><span data-type data-text={w.ask.value}>{w.ask.value}</span></div>
                    <div data-card className="ais-card ais-build">
                        <div className="ais-top"><span>{w.building.value}</span><span><b data-count="214">214</b> {w.members.value}</span></div>
                        <div className="ais-meter"><i data-meter /></div>
                        <div className="ais-members">
                            {w.list.map((m) => <span key={m.value} data-member className={m.value.startsWith("-") ? "is-sub" : ""}>{m.value.replace(/^-/, "")}</span>)}
                        </div>
                    </div>
                    <div className="ais-chips">{w.chips.map((c) => <div key={c.value} data-chip><span className="ais-tk" aria-hidden />{c.value}</div>)}</div>
                </div>
            </div>
        </>
    );
}
