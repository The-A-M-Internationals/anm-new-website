import { BD, GR, LN, LS, MID, NV, R, SOFT, THIN, TK, WB, X } from "./kit";

export const PF = [{ x: 150, s: 150, c: 60, n: "A" }, { x: 260, s: 150, c: 100, n: "B" }, { x: 370, s: 110, c: 125, n: "C" }];

/** Profitability and Cost Management: shared costs are spread over the products, which shows what each one really earns */
const profitability = LS(1,
  `<g class="shared">${R("", 195, 138, 130, 42, WB)}${X("", 260, 164, "Shared costs", `font-size="13" font-weight="500" ${NV} ${MID}`)}</g>` +
  PF.map((p) => {
    const top = 420 - Math.max(p.s, p.c);
    return LN("dr", `M260 180 L${p.x} ${top - 34}`, 'stroke="#050e30" stroke-width="1.6" opacity=".45"') + '<circle class="pk" r="5.5" fill="#c9a13b" opacity="0"/>' +
      R("cost", p.x - 28, 420, 56, 0, 'fill="#050e30" opacity=".3"') + (p.s > p.c ? R("prof", p.x - 28, 420 - p.s, 56, p.s - p.c, 'fill="#c9a13b" opacity="0"') : "") +
      R("sale", p.x - 28, 420 - p.s, 56, p.s, 'fill="none" stroke="#050e30" stroke-width="2"') + X("pl", p.x, top - 12, "", `font-size="16" ${BD} ${MID}`) + X("", p.x, 442, `Product ${p.n}`, `${GR} ${MID}`);
  }).join("") + '<line x1="100" y1="420" x2="420" y2="420" stroke="#050e30" stroke-width="2.4" stroke-linecap="round"/>',
  '<g font-size="13" fill="#64748b"><rect x="104" y="108" width="14" height="14" fill="none" stroke="#050e30" stroke-width="1.6"/><text x="124" y="120">Sales</text><rect x="186" y="108" width="14" height="14" fill="#050e30" opacity=".3"/><text x="206" y="120">Cost</text><rect x="262" y="108" width="14" height="14" fill="#c9a13b"/><text x="282" y="120">Profit</text></g>');

/** Enterprise Data Management: a name is changed once, in one place, and every system follows */
const masterData = LS(4,
  R("mbox box", 128, 120, 264, 62, WB) + X("box", 142, 142, "Master data", 'font-size="12" fill="#64748b"') + X("box", 142, 166, "Cost centre 410", GR) + X("mname", 378, 166, "Sales East", `font-size="15" ${BD} text-anchor="end"`) +
  LN("dr", "M260 182 V240") + LN("dr", "M130 240 H390") + [130, 260, 390].map((x) => LN("dr", `M${x} 240 V290`)).join("") +
  ([[130, "Planning"], [260, "Close"], [390, "Reporting"]] as [number, string][]).map(([x, n]) =>
    `<g class="box">${R("", x - 52, 290, 104, 70, WB)}${X("", x, 312, n, `font-size="12" fill="#64748b" ${MID}`)}</g>` + X("sname", x, 342, "Sales East", `font-size="14" ${BD} ${MID}`) + TK("tk", x + 52, 290, 11) + '<circle class="pk" r="5.5" fill="#c9a13b" opacity="0"/>').join("") +
  X("cap", 260, 410, "1 change · 3 systems updated", `font-size="14" opacity="0" ${NV} ${MID}`));

/** Narrative Reporting: people write the report together; the figures in it come straight from the data and update themselves */
const narrative = LS(5,
  `<g class="pg">${R("", 165, 112, 205, 340, 'fill="#fff" stroke="#050e30" stroke-width="2" rx="8"')}${X("", 185, 146, "Q2 report", `font-size="16" ${BD}`)}</g>` +
  '<g class="au1" transform="translate(143 172)"><circle r="10" fill="#050e30"/><text y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">A</text></g>' + LN("l1", "M185 172 H350", SOFT) + LN("l1", "M185 190 H320", SOFT) +
  `<g class="sent">${X("", 185, 227, "Revenue grew", `font-size="14" ${NV}`)}${R("slot", 288, 210, 54, 24, 'rx="12" fill="#fffbed" stroke="#c9a13b" stroke-width="2"')}${X("num", 315, 227, "", `font-size="13" font-weight="700" fill="#ab8d2b" ${MID}`)}</g>` +
  `<g class="data">${R("", 58, 212, 74, 28, 'rx="14" fill="#050e30"')}${X("", 95, 231, "Live data", `font-size="12" fill="#fff" ${MID}`)}</g>` +
  LN("l2", "M185 258 H350", SOFT) + LN("l2", "M185 276 H300", SOFT) + '<g class="au2" transform="translate(143 306)"><circle r="10" fill="#c9a13b"/><text y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#050e30">R</text></g>' + LN("cm", "M185 306 H340", 'stroke="#c9a13b" stroke-width="3" stroke-linecap="round"') +
  `<g class="stamp" transform="translate(268 402)">${R("", -62, -17, 124, 34, 'rx="17" fill="#c9a13b"')}<text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#050e30">Published</text></g>` +
  `<g class="fly" opacity="0">${R("", -24, -12, 48, 24, 'rx="12" fill="#c9a13b"')}<text y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#050e30">12%</text></g>`);

/** Tax Reporting: the tax figure is worked out step by step from the same profit the books show */
const tax = LS(6,
  '<line x1="95" y1="420" x2="425" y2="420" stroke="#050e30" stroke-width="2.4" stroke-linecap="round"/>' +
  [[132, "Profit"], [212, "Add back"], [292, "Allowance"], [372, "Taxable"]].map(([x, n]) => X("", x, 440, n, `font-size="12" fill="#64748b" ${MID}`)).join("") +
  R("c1", 105, 420, 54, 0, NV) + X("v1", 132, 192, "", `font-size="14" ${BD} ${MID}`) + LN("k1", "M159 200 H185", THIN) +
  `<g class="g2">${R("", 185, 182.4, 54, 17.6, 'fill="#c9a13b"')}${X("", 212, 174, "+80", `font-size="14" ${BD} ${MID}`)}</g>` + LN("k2", "M239 182.4 H265", THIN) +
  `<g class="g3">${R("", 265, 182.4, 54, 28.6, 'fill="#fffbed" stroke="#050e30" stroke-width="1.6" stroke-dasharray="4 4"')}${X("", 292, 174, "−130", `font-size="14" ${BD} ${MID}`)}</g>` + LN("k3", "M319 211 H345", THIN) +
  R("c4", 345, 420, 54, 0, NV) + R("slice", 345, 211, 54, 0, 'fill="#c9a13b"') + X("v4", 372, 300, "", `font-size="14" font-weight="700" fill="#fff" ${MID}`) + LN("k4", "M372 211 V180", 'stroke="#c9a13b" stroke-width="2"') +
  X("taxl", 372, 150, "Tax at 20%", `font-size="12" fill="#64748b" opacity="0" ${MID}`) + X("taxn taxl", 372, 172, "", `font-size="20" font-weight="700" fill="#ab8d2b" opacity="0" ${MID}`));

export const MARKUP_B = profitability + masterData + narrative + tax;
