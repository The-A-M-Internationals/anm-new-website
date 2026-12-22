import gsap from "gsap";
import type { Ctx } from "./kit";
import { CS, DI, ES } from "./markupC";

/** Data Integration: the nightly clock turns, then each code crosses the mapping line, becomes a name and lands in Oracle EPM */
export function playIntegration({ tl, $, one, rise, fin }: Ctx) {
  const mv = $(".mv"), sum = one(".sum");
  let loaded = 0;
  const label = (m: Element, text: string, fill: string) => { const t = m.querySelector("text"); if (t) t.textContent = text; m.querySelector("rect")?.setAttribute("fill", fill); };
  tl.call(() => { loaded = 0; sum.textContent = ""; mv.forEach((m, k) => label(m, DI.codes[k], "#fff")); }, undefined, 0);
  rise($(".box"), 0);
  tl.fromTo(one(".hand"), { rotation: 0, svgOrigin: "260 128" }, { rotation: 360, duration: 1, ease: "power2.inOut" }, 0.5);
  mv.forEach((m, k) => tl.fromTo(m, { x: 140, y: DI.ys[k], opacity: 0 }, { opacity: 1, duration: 0.2 }, k ? ">0.15" : 1.5)
    .to(m, { x: 260, duration: 0.5, ease: "power2.in" }).call(() => label(m, DI.names[k], "#c9a13b"))
    .to(m, { x: 380, duration: 0.5, ease: "power2.out" }).call(() => { loaded++; sum.textContent = `${loaded} loaded · 0 errors`; }));
  fin();
}

/** ESG & Sustainability Reporting: each activity becomes tonnes, the tonnes add up, and the total joins the financial figure */
export function playEsg({ tl, $, one, rise, pop, draw, show, count, fin }: Ctx) {
  const bars = $(".ebar"), nv = $(".nv"), tot = one(".tot");
  tl.call(() => { nv.forEach((t) => { t.textContent = ""; }); tot.textContent = "0 t"; }, undefined, 0);
  rise($(".row"), 0, 0.12); pop($(".fx"), 0.6, 0.12);
  ES.forEach((e, k) => {
    const w = e[2] * 4.2;
    tl.fromTo(bars[k], { attr: { width: 0 } }, { attr: { width: w }, duration: 0.7, ease: "power3.out" }, 1.1 + k * 0.3)
      .fromTo(nv[k], { attr: { x: 253 } }, { attr: { x: 253 + w }, duration: 0.7, ease: "power3.out" }, "<");
    count(nv[k], 0, e[2], "<", (v) => `${Math.round(v)} t`, 0.7);
  });
  rise($(".bx"), ">0.2", 0.12); count(tot, 0, 75, ">-0.2", (v) => `${Math.round(v)} t`, 0.8);
  draw($(".br"), ">0.1", 0.5); show(one(".onerep"), "<0.2"); fin();
}

/** Consulting-as-a-Service: the project line drifts, a checkpoint pulls it back, three times, until go-live */
export function playConsulting({ tl, $, one, rise, pop, show, fin }: Ctx) {
  const sg = $(".sg"), dot = one(".pj"), rg = $(".rg"), lb = $(".lb");
  tl.fromTo(one(".ideal"), { opacity: 0 }, { opacity: 0.45, duration: 0.4 }, 0);
  rise($(".st"), 0.1);
  tl.set(dot, { attr: { cx: CS.p[0][0], cy: CS.p[0][1] }, opacity: 1 }, 0.5);
  sg.forEach((s, k) => {
    const [x, y] = CS.p[k + 1], fix = k % 2 === 1, d = fix ? 0.45 : 0.75, e = fix ? "power3.out" : "power1.in";
    tl.to(s, { strokeDashoffset: 0, duration: d, ease: e }, k ? ">0.08" : 0.6).to(dot, { attr: { cx: x, cy: y }, duration: d, ease: e }, "<");
    if (!fix && k < 6) { pop(rg[k / 2], ">"); show(lb[k / 2], "<"); }
  });
  pop(one(".goal"), ">"); tl.to(dot, { opacity: 0, duration: 0.2 }, "<");
  fin();
}

/** EPM Solution Management: the live light keeps pulsing while a new module slides into place and new pieces appear */
export function playSolution({ tl, $, one, rise, pop, show, fin }: Ctx) {
  gsap.to(one(".lv"), { attr: { r: 16 }, opacity: 0, duration: 1.3, repeat: -1, ease: "power1.out" });
  rise($(".fr"), 0); pop($(".tile"), 0.4, 0.1); show(one(".slot"), 0.9);
  tl.fromTo(one(".new"), { x: 480, y: 312, opacity: 0 }, { x: 265, opacity: 1, duration: 0.8, ease: "back.out(1.4)" }, 1.5).to(one(".slot"), { opacity: 0, duration: 0.2 }, "<0.5");
  pop($(".add"), ">0.3", 0.5); show(one(".cap"), ">0.2");
  fin();
}
