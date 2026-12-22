import ScreenHead from "./ScreenHead";
import type { StageDict } from "./types";

const RECORDS = [48210, 36904, 12388, 9761, 107263];

/** EPM Automation: the night run. Each entity loads in turn, the tests pass one by one, the report goes out. */
export default function NightScene({ w, title }: { w: StageDict["night"]; title: string }) {
    const s = w.states.map((x) => x.value);
    return (
        <>
            <ScreenHead title={title} sub={w.sub.value} status={w.status}><span data-clock className="ais-clock">06:00</span></ScreenHead>
            <div className="ais-body ais-b1">
                <div className="ais-card ais-load">
                    <div className="ais-ent ais-lab">{w.cols.map((c) => <span key={c.value}>{c.value}</span>)}</div>
                    {w.ents.map((e, i) => (
                        <div key={e.value} data-ent className="ais-ent is-done" data-queued={s[0]} data-run={i === 4 ? s[3] : s[1]} data-end={i === 4 ? s[4] : s[2]}>
                            <span>{e.value}</span>
                            <div className="ais-bar"><i data-bar /></div>
                            <u data-count={RECORDS[i]}>{RECORDS[i].toLocaleString("en")}</u>
                            <span data-state className="ais-st">{i === 4 ? s[4] : s[2]}</span>
                        </div>
                    ))}
                </div>
                <div className="ais-right">
                    <div className="ais-card ais-tests">
                        <div className="ais-top"><span>{w.tests.value}</span><span><b data-count="48">48</b> / 48 {w.passed.value}</span></div>
                        <div className="ais-grid">{Array.from({ length: 48 }, (_, k) => <i key={k} data-cell />)}</div>
                    </div>
                    <div data-sent className="ais-card ais-sent"><span className="ais-tk" aria-hidden /><span>{w.sent.value}</span><span>06:00</span></div>
                </div>
            </div>
        </>
    );
}
