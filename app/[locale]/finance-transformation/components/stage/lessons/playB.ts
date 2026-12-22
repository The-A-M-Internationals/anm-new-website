import { num, type Ctx } from "./kit";
import { PF } from "./markupB";

/** Profitability and Cost Management: shared costs drop into each product; what is left turns gold as profit */
export function playProfitability({ tl, $, one, pop, draw, count, fin }: Ctx) {
  const cost = $(".cost"), pl = $(".pl"), chips = $(".pk");
  tl.call(() => pl.forEach((t) => { t.textContent = ""; }), undefined, 0)
    .from($(".sale"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.6, ease: "power3.out", stagger: 0.1 }, 0);
  pop(one(".shared"), 0.5); draw($(".dr"), 0.8, 0.5, 0.1);
  PF.forEach((p, k) => tl.fromTo(chips[k], { attr: { cx: 260, cy: 182 }, opacity: 1 }, { attr: { cx: p.x, cy: 410 }, duration: 0.7, ease: "power2.in" }, 1.4 + k * 0.25)
    .set(chips[k], { opacity: 0 }).to(cost[k], { attr: { y: 420 - p.c, height: p.c }, duration: 0.7, ease: "power3.out" }, "<"));
  tl.to($(".prof"), { opacity: 1, duration: 0.4, stagger: 0.15 }, ">0.2");
  PF.forEach((p, k) => count(pl[k], 0, p.s - p.c, k ? "<0.15" : "<", (v) => (v > 0.5 ? "+" : v < -0.5 ? "−" : "") + Math.abs(Math.round(v))));
  fin();
}

/** Enterprise Data Management: the name changes once in the master record and a pulse carries it to each system */
export function playMasterData({ tl, $, one, rise, draw, swap, pop, show, fin }: Ctx) {
  const mn = one(".mname"), sn = $(".sname"), pu = $(".pk"), tk = $(".tk");
  tl.call(() => { mn.textContent = "Sales East"; sn.forEach((s) => { s.textContent = "Sales East"; }); }, undefined, 0);
  rise($(".box"), 0, 0.05); draw($(".dr"), 0.4, 0.5, 0.06); swap(mn, "Sales North", 1.6);
  tl.to(one(".mbox"), { attr: { stroke: "#c9a13b", "stroke-width": 3 }, duration: 0.3 }, 1.6);
  [130, 260, 390].forEach((x, k) => {
    tl.fromTo(pu[k], { attr: { cx: 260, cy: 182 }, opacity: 1 }, { attr: { cy: 240 }, duration: 0.25, ease: "none" }, k ? ">0.1" : 2.4)
      .to(pu[k], { attr: { cx: x }, duration: 0.3, ease: "none" }).to(pu[k], { attr: { cy: 290 }, duration: 0.25, ease: "none" }).set(pu[k], { opacity: 0 });
    swap(sn[k], "Sales North", ">"); pop(tk[k], "<0.1");
  });
  show(one(".cap"), ">0.2"); fin();
}

/** Narrative Reporting: two people write, a figure arrives from the live data and later updates itself, then the report is published */
export function playNarrative({ tl, $, one, rise, pop, draw, show, count, fin }: Ctx) {
  const n = one(".num"), fly = one(".fly"), data = one(".data");
  tl.call(() => { n.textContent = ""; }, undefined, 0);
  rise($(".pg"), 0); pop(one(".au1"), 0.5); draw($(".l1"), 0.7, 0.5, 0.15); show(one(".sent"), 1.5); pop(data, 1.6);
  tl.fromTo(fly, { x: 95, y: 226, opacity: 1 }, { x: 315, y: 222, duration: 0.7, ease: "power2.inOut" }, 2.2).set(fly, { opacity: 0 }).call(() => { n.textContent = "12%"; });
  draw($(".l2"), ">0.1", 0.5, 0.15); pop(one(".au2"), ">0.1"); draw($(".cm"), ">", 0.5);
  tl.to(data, { scale: 1.15, duration: 0.2, yoyo: true, repeat: 1, transformOrigin: "50% 50%" }, ">0.4");
  count(n, 12, 14, "<0.2", (v) => `${Math.round(v)}%`, 0.7);
  tl.fromTo(one(".slot"), { attr: { "stroke-width": 2 } }, { attr: { "stroke-width": 5 }, duration: 0.25, yoyo: true, repeat: 1 }, "<")
    .fromTo(one(".stamp"), { scale: 0, rotation: -18, transformOrigin: "50% 50%" }, { scale: 1, rotation: -6, duration: 0.5, ease: "back.out(2.2)" }, ">0.5");
  fin();
}

/** Tax Reporting: profit, an add-back, an allowance, the taxable figure, and the slice of it that is tax */
export function playTax({ tl, $, one, draw, pop, show, count, fin }: Ctx) {
  const v1 = one(".v1"), v4 = one(".v4"), tx = one(".taxn");
  tl.call(() => { v1.textContent = ""; v4.textContent = ""; tx.textContent = ""; }, undefined, 0)
    .fromTo(one(".c1"), { attr: { y: 420, height: 0 } }, { attr: { y: 200, height: 220 }, duration: 0.8, ease: "power3.out" }, 0.2);
  count(v1, 0, 1000, "<", num, 0.8);
  draw($(".k1"), ">", 0.25); pop(one(".g2"), ">"); draw($(".k2"), ">0.1", 0.25); pop(one(".g3"), ">"); draw($(".k3"), ">0.1", 0.25);
  tl.fromTo(one(".c4"), { attr: { y: 420, height: 0 } }, { attr: { y: 211, height: 209 }, duration: 0.8, ease: "power3.out" }, ">");
  count(v4, 0, 950, "<", num, 0.8);
  tl.fromTo(one(".slice"), { attr: { height: 0 } }, { attr: { height: 41.8 }, duration: 0.6, ease: "power2.inOut" }, ">0.3");
  draw($(".k4"), "<", 0.3); show($(".taxl"), "<0.1"); count(tx, 0, 190, "<", num, 0.7);
  fin();
}
