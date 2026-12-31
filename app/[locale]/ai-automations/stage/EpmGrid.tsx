import { fmt, GRID, HOT } from "./epmData";
import type { EpmWords } from "./types";

/** The forecast grid: accounts down the side, six months across, and the gap to plan at the end. */
export default function EpmGrid({ w }: { w: EpmWords }) {
    return (
        <div data-grid className="ais-e-grid">
            <div className="ais-e-r is-h">
                <span>{w.account.value}</span>
                {w.months.map((m) => <span key={m.value}>{m.value}</span>)}
                <span>{w.toPlan.value}</span>
            </div>
            {GRID.map((row, i) => (
                <div key={i} data-row {...(row.kind === "cc" ? { "data-cc": "" } : {})} className={`ais-e-r ${row.kind === "b" ? "is-b" : ""} ${row.kind === "cc" ? "is-cc" : ""}`}>
                    <span>{w.rows[i].value}</span>
                    {row.values.map((v, m) => <span key={m} data-v={v} {...(i === HOT.row && m === HOT.month ? { "data-hot": "" } : {})}>{fmt(v)}</span>)}
                    <span><u data-var data-pct={row.pct}>{row.pct > 0 ? "+" : ""}{row.pct}%</u></span>
                </div>
            ))}
            <i data-col className="ais-e-col" />
            <i data-scan className="ais-e-scan" />
        </div>
    );
}
