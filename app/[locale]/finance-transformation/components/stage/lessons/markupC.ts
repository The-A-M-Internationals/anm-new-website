import { BD, GR, LN, LS, MID, NV, R, SOFT, TICK, WB, X } from "./kit";

export const DI = { ys: [240, 295, 350], codes: ["4000", "4010", "5100"], names: ["Revenue", "Revenue", "Travel"] };
export const ES: [string, string, number][] = [["Fuel", "12,000 L", 32], ["Electricity", "80 MWh", 34], ["Flights", "40 trips", 9]];
const ESY = [160, 212, 264];
export const CS = { p: [[105, 430], [205, 402], [215, 335], [305, 305], [312, 238], [388, 212], [393, 168], [420, 140]] };
const LABELS: [number, number, string, string][] = [[223, 412, "start", "Roadmap"], [323, 316, "start", "Design review"], [430, 250, "end", "Second opinion"]];

/** Data Integration: figures travel from the ERP into Oracle EPM by themselves, and their codes are translated on the way */
const integration = LS(7,
  `<g class="box">${R("", 88, 175, 104, 220, WB)}${X("", 140, 200, "ERP", `${GR} ${MID}`)}${DI.codes.map((c, k) => X("", 140, DI.ys[k] + 5, c, `font-size="13" fill="#64748b" opacity=".45" ${MID}`)).join("")}</g>` +
  `<g class="box">${R("", 328, 175, 104, 220, 'fill="#050e30" rx="10"')}${X("", 380, 200, "Oracle EPM", `font-size="12" fill="#e3c973" ${MID}`)}</g>` +
  `<g class="box"><line x1="260" y1="168" x2="260" y2="402" stroke="#050e30" stroke-width="1.6" stroke-dasharray="3 7" opacity=".5"/>${X("", 260, 160, "Mapping", `font-size="12" fill="#64748b" ${MID}`)}<circle cx="260" cy="128" r="14" fill="#fff" stroke="#050e30" stroke-width="2"/>${X("", 282, 133, "Every night", 'font-size="12" fill="#64748b"')}</g>` +
  '<line class="hand" x1="260" y1="128" x2="260" y2="118" stroke="#c9a13b" stroke-width="2.6" stroke-linecap="round"/>' +
  DI.ys.map(() => `<g class="mv" opacity="0">${R("", -40, -15, 80, 30, 'rx="15" fill="#fff" stroke="#c9a13b" stroke-width="2"')}<text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="#050e30"></text></g>`).join("") +
  X("sum", 260, 438, "", `font-size="14" ${NV} ${MID}`));

/** ESG & Sustainability Reporting: what was used, times a factor, becomes emissions, and sits in the same report as the money */
const esg = LS(8,
  ES.map(([n, v], k) => `<g class="row">${X("", 90, ESY[k], n, `font-size="15" font-weight="500" ${NV}`)}${X("", 90, ESY[k] + 17, v, 'font-size="12" fill="#64748b"')}</g>` +
    `<g class="fx" transform="translate(218 ${ESY[k] + 4})"><circle r="11" fill="#fff" stroke="#c9a13b" stroke-width="2"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#ab8d2b">×</text></g>` +
    R("ebar", 245, ESY[k] - 6, 0, 18, 'rx="4" fill="#c9a13b"') + X("nv", 253, ESY[k] + 8, "", `font-size="13" ${BD}`)).join("") +
  `<g class="bx">${R("", 90, 345, 160, 78, WB)}${X("", 104, 368, "Financials", GR)}${X("", 104, 402, "4.2M", `font-size="22" ${BD}`)}</g>` +
  `<g class="bx">${R("", 270, 345, 160, 78, 'fill="#fffbed" stroke="#c9a13b" stroke-width="2.4" rx="10"')}${X("", 284, 368, "Emissions", GR)}${X("tot", 284, 402, "0 t", 'font-size="22" font-weight="700" fill="#ab8d2b"')}</g>` +
  LN("br", "M90 338 V328 H430 V338", 'stroke="#050e30" stroke-width="1.6"') + X("onerep", 260, 320, "One report", `font-size="12" fill="#64748b" opacity="0" ${MID}`),
  X("", 218, 132, "factor", `font-size="11" fill="#64748b" ${MID}`) + X("", 245, 132, "tonnes CO₂e", 'font-size="11" fill="#64748b"'));

/** Consulting-as-a-Service: the project drifts off its line, and a senior adviser puts it back at each checkpoint */
const consulting = LS(9,
  '<line class="ideal" x1="105" y1="430" x2="420" y2="140" stroke="#050e30" stroke-width="1.6" stroke-dasharray="3 8" opacity="0"/>' +
  `<g class="st"><circle cx="105" cy="430" r="6" fill="#050e30"/>${X("", 105, 455, "Today", `${GR} ${MID}`)}</g>` + X("st", 420, 112, "Go-live", `${GR} text-anchor="end"`) +
  CS.p.slice(1).map((b, k) => LN("sg", `M${CS.p[k].join(" ")} L${b.join(" ")}`, k % 2 ? 'stroke="#c9a13b" stroke-width="4" stroke-linecap="round"' : 'stroke="#050e30" stroke-width="3.2" stroke-linecap="round"')).join("") +
  [1, 3, 5].map((n) => `<g class="rg" transform="translate(${CS.p[n].join(" ")})"><circle r="12" fill="#fff" stroke="#c9a13b" stroke-width="3"/><circle r="4" fill="#c9a13b"/></g>`).join("") +
  LABELS.map(([x, y, a, s]) => X("lb", x, y, s, `font-size="13" font-weight="500" opacity="0" ${NV} text-anchor="${a}"`)).join("") +
  `<g class="goal" transform="translate(420 140)"><circle r="15" fill="#c9a13b"/>${TICK}</g><circle class="pj" r="7" fill="#050e30" opacity="0"/>`);

/** EPM Solution Management: the live application keeps running while a new module and new pieces are added to it */
const solution = LS(10,
  `<g class="fr">${R("", 95, 150, 330, 278, 'fill="#fff" stroke="#050e30" stroke-width="2" rx="14"')}<line x1="95" y1="190" x2="425" y2="190" stroke="#050e30" stroke-width="1.4" opacity=".3"/>${X("", 113, 175, "Live application", `font-size="13" font-weight="500" ${NV}`)}${X("", 388, 175, "Live", 'font-size="12" fill="#64748b" text-anchor="end"')}<circle class="lv" cx="403" cy="171" r="6" fill="none" stroke="#c9a13b" stroke-width="2"/><circle cx="403" cy="171" r="6" fill="#c9a13b"/></g>` +
  ([[113, 205, "Planning"], [265, 205, "Close"], [113, 312, "Reports"]] as [number, number, string][]).map(([x, y, n]) =>
    `<g class="tile">${R("", x, y, 142, 95, 'rx="10" fill="#fffbed" stroke="#050e30" stroke-width="1.4"')}${X("", x + 14, y + 27, n, `font-size="13" font-weight="500" ${NV}`)}<line x1="${x + 14}" y1="${y + 50}" x2="${x + 70}" y2="${y + 50}" ${SOFT}/><line x1="${x + 14}" y1="${y + 68}" x2="${x + 54}" y2="${y + 68}" ${SOFT}/></g>`).join("") +
  R("slot", 265, 312, 142, 95, 'rx="10" fill="none" stroke="#050e30" stroke-width="1.6" stroke-dasharray="5 6" opacity="0"') +
  `<g class="new" opacity="0">${R("", 0, 0, 142, 95, 'rx="10" fill="#c9a13b"')}${X("", 14, 27, "Tax", `font-size="14" ${BD}`)}${X("", 14, 46, "New module", `font-size="12" ${NV}`)}</g>` +
  ([[191, 262, 58, "+ rule"], [183, 369, 66, "+ report"]] as [number, number, number, string][]).map(([x, y, w, s]) =>
    `<g class="add" transform="translate(${x} ${y})">${R("", 0, 0, w, 24, 'rx="12" fill="#050e30"')}<text x="${w / 2}" y="16" text-anchor="middle" font-size="12" fill="#fff">${s}</text></g>`).join("") +
  X("cap", 260, 452, "Added while it keeps running", `font-size="14" opacity="0" ${NV} ${MID}`));

export const MARKUP_C = integration + esg + consulting + solution;
