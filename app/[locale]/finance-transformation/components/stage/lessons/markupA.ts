import { LS, TICK } from "./kit";

/** Figures the first three lessons are drawn from (illustrative) */
export const PL = { X: [120, 170, 220, 270, 320, 370], B: [120, 140, 150, 170, 185, 200], A: [130, 112, 168], END: [232, 264, 220], NUM: [4.2, 3.8, 4.5], mo: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] };
export const CO: [string, number, number][] = [["UAE", 120, 178], ["India", 80, 300], ["USA", 150, 422]];
export const RC = { rows: [["4,200", "4,200"], ["1,150", "1,150"], ["980", "890"], ["3,300", "3,300"]], ys: [196, 254, 312, 370] };

/** Planning and Budgeting: the budget is set, actuals arrive month by month, and the forecast for the year keeps re-aiming */
const planning = LS(0,
  PL.X.map((x, k) => `<rect class="bud" x="${x}" y="${440 - PL.B[k]}" width="30" height="${PL.B[k]}" fill="none" stroke="#050e30" stroke-width="1.6" opacity=".45"/><text x="${x + 15}" y="460" text-anchor="middle" font-size="12" fill="#64748b">${PL.mo[k]}</text>`).join("") +
  PL.A.map((_, k) => `<rect class="act" x="${PL.X[k] + 5}" y="440" width="20" height="0" fill="#050e30"/>`).join("") +
  '<g class="fcg" opacity="0"><line class="fc" stroke="#c9a13b" stroke-width="3.4" stroke-dasharray="7 6" stroke-linecap="round"/><circle class="fcdot" r="6" fill="#fff" stroke="#c9a13b" stroke-width="3"/><text class="fclab" font-size="12" fill="#64748b" text-anchor="end">Year-end</text><text class="fcnum" font-size="21" font-weight="700" fill="#ab8d2b" text-anchor="end"></text></g>',
  '<g font-size="13" fill="#64748b"><rect x="104" y="112" width="14" height="14" fill="none" stroke="#050e30" stroke-width="1.6"/><text x="124" y="124">Budget</text><rect x="196" y="112" width="14" height="14" fill="#050e30"/><text x="216" y="124">Actual</text><line x1="282" y1="119" x2="304" y2="119" stroke="#c9a13b" stroke-width="3" stroke-dasharray="5 4"/><text x="310" y="124">Forecast</text></g>' +
  '<line x1="100" y1="440" x2="420" y2="440" stroke="#050e30" stroke-width="2.4" stroke-linecap="round"/>');

/** Financial Consolidation and Close: every entity's numbers flow into one group figure, and what the entities owe each other cancels out */
const consolidation = LS(2,
  CO.map(([n, v, cy]) => `<path class="flow" d="M200 ${cy} C 262 ${cy}, 258 300, 320 300" fill="none" stroke="#050e30" stroke-width="2" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><g class="ent"><rect x="90" y="${cy - 28}" width="110" height="56" rx="10" fill="#fff" stroke="#050e30" stroke-width="2"/><text x="104" y="${cy + 5}" font-size="13" fill="#64748b">${n}</text><text x="188" y="${cy + 6}" text-anchor="end" font-size="17" font-weight="700" fill="#050e30">${v}</text></g><circle class="pk" r="5.5" fill="#c9a13b" opacity="0"/>`).join("") +
  '<rect x="320" y="252" width="110" height="96" rx="12" fill="#050e30"/><text x="375" y="284" text-anchor="middle" font-size="13" fill="#e3c973">Group</text><text class="tot" x="375" y="324" text-anchor="middle" font-size="27" font-weight="700" fill="#fff">0</text>' +
  '<g class="chip a"><rect x="-23" y="-13" width="46" height="26" rx="13" fill="#c9a13b"/><text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="#050e30">+20</text></g><g class="chip b"><rect x="-23" y="-13" width="46" height="26" rx="13" fill="#c9a13b"/><text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="#050e30">−20</text></g>' +
  `<text class="ic" x="174" y="243" font-size="12" fill="#64748b" opacity="0">Intercompany</text><g class="done" transform="translate(430 252)"><circle r="14" fill="#c9a13b"/>${TICK}</g>`);

/** Account Reconciliation: two records of the same money are matched row by row; only the one that differs is left for a person */
const reconciliation = LS(3,
  RC.rows.map(([a, b], k) => {
    const y = RC.ys[k], bad = a !== b;
    const pill = (x: number, s: string) => `<g class="pill"><rect x="${x}" y="${y - 20}" width="100" height="40" rx="20" fill="#fff" stroke="#050e30" stroke-width="1.8"/><text x="${x + 50}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="500" fill="#050e30">${s}</text></g>`;
    const badge = bad ? '<circle r="14" fill="#fff" stroke="#c9a13b" stroke-width="3"/><text y="6" text-anchor="middle" font-size="17" font-weight="700" fill="#ab8d2b">!</text>' : `<circle r="13" fill="#c9a13b"/>${TICK}`;
    return `<g class="row"><line class="lk" x1="190" y1="${y}" x2="330" y2="${y}" stroke="#c9a13b" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>${pill(90, a)}${pill(330, b)}<g class="bd" transform="translate(260 ${y})">${badge}</g></g>`;
  }).join("") + '<text class="sum" x="260" y="432" text-anchor="middle" font-size="14" fill="#050e30"></text>',
  '<text x="140" y="152" text-anchor="middle" font-size="13" fill="#64748b">Bank</text><text x="380" y="152" text-anchor="middle" font-size="13" fill="#64748b">Ledger</text>');

export const MARKUP_A = planning + consolidation + reconciliation;
