import { BD, GR, LS, MID, NV, R, TK, WB, X } from "./kit";

const person = (a: string, b: string) => `<circle r="30" fill="${a}"/><circle cy="-8" r="9" fill="${b}"/><path d="M-16 21 Q0 -3 16 21" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`;

/** Monthly Update Testing: Oracle's monthly update stops at Test, is checked there, and only then goes on to Production */
const updates = LS(11,
  `<g class="stn">${R("", 90, 185, 100, 70, 'fill="#050e30" rx="10"')}${X("", 140, 216, "Oracle", `font-size="14" font-weight="700" fill="#e3c973" ${MID}`)}${X("", 140, 234, "monthly update", `font-size="11" fill="#fff" ${MID}`)}</g>` +
  `<g class="stn">${R("", 210, 185, 100, 70, WB)}${X("", 260, 225, "Test", `font-size="15" ${BD} ${MID}`)}</g>` +
  `<g class="stn">${R("", 330, 185, 100, 70, WB)}${X("", 380, 225, "Production", `font-size="14" ${BD} ${MID}`)}</g>` +
  '<g class="stn"><line x1="190" y1="220" x2="210" y2="220" stroke="#050e30" stroke-width="2"/><line x1="310" y1="220" x2="330" y2="220" stroke="#050e30" stroke-width="2"/></g>' +
  ["Forms", "Rules", "Reports"].map((s, k) => `<g class="stn"><circle cx="222" cy="${292 + k * 30}" r="9" fill="#fff" stroke="#050e30" stroke-width="1.8"/>${X("", 240, 297 + k * 30, s, `font-size="13" ${NV}`)}</g>` + TK("ct", 222, 292 + k * 30, 9)).join("") +
  R("gate", 317, 170, 6, 100, 'rx="3" fill="#050e30"') + TK("ok", 430, 185, 13) +
  `<g class="pkg" opacity="0">${R("", -34, -14, 68, 28, 'rx="14" fill="#c9a13b"')}<text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="#050e30">July</text></g>` +
  X("cap", 260, 425, "Checked in Test before it reaches Production", `font-size="14" opacity="0" ${NV} ${MID}`));

/** Monthly Maintenance & Administration: the same round of jobs is done for you, month after month */
const maintenance = LS(12,
  '<g class="st"><circle cx="260" cy="290" r="100" fill="none" stroke="#050e30" stroke-width="2" opacity=".25"/></g>' +
  '<circle class="arc" cx="260" cy="290" r="100" fill="none" stroke="#c9a13b" stroke-width="5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 260 290)"/>' +
  '<line class="hand" x1="260" y1="245" x2="260" y2="197" stroke="#c9a13b" stroke-width="3.4" stroke-linecap="round" opacity="0"/>' +
  [[260, 190], [360, 290], [260, 390], [160, 290]].map(([x, y]) => `<circle class="st" cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#050e30" stroke-width="1.8"/>` + TK("tb", x, y, 11)).join("") +
  X("st", 260, 166, "Data loads", `font-size="13" ${NV} ${MID}`) + X("st", 376, 295, "Close support", `font-size="13" ${NV}`) + X("st", 260, 421, "Reports out", `font-size="13" ${NV} ${MID}`) + X("st", 144, 295, "User requests", `font-size="13" text-anchor="end" ${NV}`) +
  X("mon", 260, 290, "Jan", `font-size="30" ${BD} ${MID}`) + X("st", 260, 311, "every month", `font-size="12" fill="#64748b" ${MID}`));

/** EPM Staffing: the team has more work than it can carry until an experienced consultant takes the empty seat */
const staffing = LS(13,
  X("pp", 100, 150, "Workload", GR) + X("state", 420, 150, "", `font-size="13" font-weight="700" text-anchor="end" ${NV}`) + R("pp", 100, 162, 320, 16, 'rx="8" fill="#050e30" opacity=".1"') + R("load", 100, 162, 0, 16, 'rx="8" fill="#050e30"') +
  `<g class="capg"><line x1="300" y1="152" x2="300" y2="190" stroke="#c9a13b" stroke-width="3.4" stroke-linecap="round"/>${X("", 300, 208, "Capacity", `font-size="12" fill="#64748b" ${MID}`)}</g>` +
  [112, 186, 260, 408].map((x) => `<g transform="translate(${x} 315)"><g class="pp">${person("#050e30", "#fff")}</g></g>`).join("") + X("pp", 186, 374, "Your team", `${GR} ${MID}`) +
  '<circle class="seat" cx="334" cy="315" r="30" fill="none" stroke="#050e30" stroke-width="1.8" stroke-dasharray="5 6" opacity="0"/>' +
  X("tk2", 334, 268, "Consultant", `font-size="13" font-weight="700" fill="#ab8d2b" ${MID}`) +
  `<g class="tk2">${R("", 292, 358, 84, 26, 'rx="13" fill="#fff" stroke="#050e30" stroke-width="1.6"')}${X("mode", 334, 375, "Full time", `font-size="12" ${NV} ${MID}`)}</g>` +
  TK("ok", 436, 146, 9) + `<g class="tok" opacity="0">${person("#c9a13b", "#050e30")}</g>`);

export const MARKUP_D = updates + maintenance + staffing;
