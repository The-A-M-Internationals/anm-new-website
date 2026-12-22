import ScreenHead from "./ScreenHead";
import type { StageDict } from "./types";

// plan and actual per month, as a share of the chart's height; the fifth month is the one that broke plan
const BARS = [[52, 50], [58, 55], [55, 57], [60, 58], [62, 84], [64, 66]];

/** AI on Oracle Cloud: everything happens inside the box, and the count of what leaves it stays at zero. */
export default function CloudScene({ w, title }: { w: StageDict["cloud"]; title: string }) {
    return (
        <>
            <ScreenHead title={title} sub={w.sub.value} status={w.status} />
            <div className="ais-body ais-b2">
                <div className="ais-cloud">
                    <b>{w.label.value}</b>
                    <div className="ais-srcs">{w.data.map((d) => <div key={d.value} data-src className="ais-card is-in">{d.value}<span>{w.connected.value}</span></div>)}</div>
                    <div className="ais-models">
                        <span className="ais-lab">{w.model.value}</span>
                        <div className="ais-seg"><i data-pick />{w.models.map((m) => <span key={m.value} data-model>{m.value}</span>)}</div>
                    </div>
                    <div className="ais-qa">
                        <div className="ais-talk">
                            <div className="ais-bubble"><span data-type data-text={w.ask.value}>{w.ask.value}</span></div>
                            <div data-answer data-text={w.answer.value} className="ais-card ais-ans">{w.answer.value}</div>
                        </div>
                        <div className="ais-card ais-chart">
                            <span className="ais-lab">{w.chart.value}</span>
                            <div className="ais-bars">{BARS.map(([a, b], i) => <div key={i} className={i === 4 ? "is-hot" : ""}><i data-bar style={{ height: `${a}%` }} /><i data-bar style={{ height: `${b}%` }} /></div>)}</div>
                            <div className="ais-months">{w.months.map((m) => <span key={m.value}>{m.value}</span>)}</div>
                        </div>
                    </div>
                </div>
                <div className="ais-out"><b>0</b><span>{w.none.value}</span></div>
                <svg data-ptr className="ais-ptr" viewBox="0 0 20 20" aria-hidden><path d="M3 2l13 6.5-5.6 1.7L8.6 16z" fill="#0b1433" stroke="#fff" strokeWidth="1.4" /></svg>
            </div>
        </>
    );
}
