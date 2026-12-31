import EpmBand from "./EpmBand";
import EpmGrid from "./EpmGrid";
import type { EpmWords } from "./types";

/**
 * One EPM Planning style screen, drawn in code (no Oracle marks): a rolling forecast grid with our agent's
 * command bar on top and its strip underneath. The three services are acted out on this same screen.
 */
export default function EpmScreen({ w }: { w: EpmWords }) {
    return (
        <div data-screen className="ais-epm">
            <div className="ais-e-top">
                <span className="ais-e-burger" />
                <b>{w.app.value} <span>Vision</span></b>
                <span data-clock className="ais-e-clock">01:00</span>
                <span>{w.admin.value} ▾</span>
            </div>
            <div className="ais-e-tabs">{w.tabs.map((t, i) => <span key={t.value} className={i === 0 ? "is-on" : ""}>{t.value}</span>)}</div>
            <div className="ais-e-work">
                <div className="ais-e-head">
                    <h3>{w.title.value}</h3>
                    <span data-env data-e0={w.env[0].value} data-e1={w.env[1].value} data-e2={w.env[2].value} className="ais-e-env">{w.env[0].value}</span>
                    <div className="ais-e-cmd">
                        <div><span className="ais-e-a">A</span><p data-cmd data-hint={w.placeholder.value} data-night={w.nightCmd.value} /></div>
                        <div data-menu className="ais-e-menu">{w.commands.map((c) => <span key={c.value} data-item>{c.value}</span>)}</div>
                    </div>
                </div>
                <div className="ais-e-pov">
                    <span>{w.pov[0].value}<b data-entname data-group={w.ents[4].value}>{w.ents[4].value}</b></span>
                    <span>{w.pov[1].value}<b>{w.povVals[0].value}</b></span>
                    <span>{w.pov[2].value}<b>{w.povVals[1].value}</b></span>
                    <div data-ents className="ais-e-ents">{w.ents.map((e) => <span key={e.value} data-pe={e.value}>{e.value}</span>)}</div>
                </div>
                <EpmGrid w={w} />
                <EpmBand w={w} />
            </div>
            <svg data-ptr className="ais-e-ptr" viewBox="0 0 20 20"><path d="M3 2l13 6.5-5.6 1.7L8.6 16z" fill="#0b1433" stroke="#fff" strokeWidth="1.4" /></svg>
        </div>
    );
}
