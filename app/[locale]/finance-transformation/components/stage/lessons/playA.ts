import { setAttrs, type Ctx } from "./kit";
import { CO, PL, RC } from "./markupA";

/** Planning and Budgeting: budget outlines, actuals month by month, the year-end forecast re-aiming each time */
export function playPlanning({ tl, $, one, fin }: Ctx) {
  const fc = { x: 135, y: 440, e: 440, n: 4.2 };
  const line = one(".fc"), dot = one(".fcdot"), lab = one(".fclab"), fig = one(".fcnum"), acts = $(".act");
  const drawFc = () => {
    setAttrs(line, { x1: fc.x, y1: fc.y, x2: 385, y2: fc.e }); setAttrs(dot, { cx: 385, cy: fc.e });
    setAttrs(lab, { x: 432, y: fc.e - 36 }); setAttrs(fig, { x: 432, y: fc.e - 14 }); fig.textContent = `${fc.n.toFixed(1)}M`;
  };
  tl.from($(".bud"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.6, ease: "power3.out", stagger: 0.07 })
    .set(acts, { attr: { y: 440, height: 0 } }, 0).set($(".fcg"), { opacity: 0 }, 0);
  PL.A.forEach((h, k) => {
    tl.to(acts[k], { attr: { y: 440 - h, height: h }, duration: 0.7, ease: "power3.out" }, k ? ">0.5" : ">0.2");
    if (!k) tl.set(fc, { x: PL.X[0] + 15, y: 440 - h, e: 440 - h, n: PL.NUM[0], onComplete: drawFc }, "<0.3").to($(".fcg"), { opacity: 1, duration: 0.3 }, "<");
    tl.to(fc, { x: PL.X[k] + 15, y: 440 - h, e: PL.END[k], n: PL.NUM[k], duration: 0.9, ease: "power2.inOut", onUpdate: drawFc }, "<0.1");
  });
  fin();
}

/** Financial Consolidation and Close: three entities flow into the group figure, then the intercompany pair cancels out */
export function playConsolidation({ tl, $, one, fin }: Ctx) {
  const tot = one(".tot"), c = { v: 0 }, pk = $(".pk"), a = one(".chip.a"), b = one(".chip.b"), done = one(".done");
  const say = () => { tot.textContent = String(Math.round(c.v)); };
  tl.set(c, { v: 0, onComplete: say }, 0).set($(".flow"), { strokeDashoffset: 1 }, 0)
    .set([a, b, done], { scale: 0, transformOrigin: "50% 50%" }, 0).set(a, { x: 145, y: 206 }, 0).set(b, { x: 145, y: 272 }, 0).set($(".ic"), { opacity: 0 }, 0)
    .from($(".ent"), { x: -30, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.1 }, 0)
    .to($(".flow"), { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut", stagger: 0.1 }, 0.3);
  let sum = 0;
  CO.forEach(([, v, cy], k) => {
    sum += v; const total = sum;
    tl.fromTo(pk[k], { attr: { cx: 200, cy }, opacity: 1 }, { attr: { cx: 320 }, duration: 0.7, ease: "none" }, k ? ">-0.25" : ">0.1")
      .to(pk[k], { attr: { cy: 300 }, duration: 0.7, ease: "sine.inOut" }, "<").set(pk[k], { opacity: 0 })
      .to(c, { v: total, duration: 0.45, ease: "power2.out", onUpdate: say }, "<");
  });
  tl.to([a, b], { scale: 1, duration: 0.45, ease: "back.out(2)", stagger: 0.08 }, ">0.5").to($(".ic"), { opacity: 1, duration: 0.3 }, "<")
    .to(a, { y: 232, duration: 0.6, ease: "power2.in" }, ">0.5").to(b, { y: 246, duration: 0.6, ease: "power2.in" }, "<")
    .to([a, b], { scale: 0, duration: 0.3, ease: "back.in(2)" }).to($(".ic"), { opacity: 0, duration: 0.3 }, "<")
    .to(c, { v: sum - 20, duration: 0.6, ease: "power2.out", onUpdate: say }, "<")
    .to(done, { scale: 1, duration: 0.5, ease: "back.out(2.4)" }, ">0.1");
  fin(2.4);
}

/** Account Reconciliation: each pair of rows is matched in turn; the pair that differs is flagged and counted for review */
export function playReconciliation({ tl, $, one, fin }: Ctx) {
  const rows = $(".row"), sum = one(".sum");
  let matched = 0, review = 0;
  const say = () => { sum.textContent = `${matched} matched · ${review} to review`; };
  tl.call(() => { matched = 0; review = 0; say(); }, undefined, 0).set($(".lk"), { strokeDashoffset: 1, x: 0 }, 0)
    .set($(".bd"), { scale: 0, transformOrigin: "50% 50%" }, 0).set($(".pill"), { opacity: 1 }, 0)
    .set($(".pill rect"), { attr: { stroke: "#050e30", "stroke-width": 1.8 } }, 0)
    .from(rows, { y: 18, opacity: 0, duration: 0.5, ease: "power3.out", stagger: 0.08 }, 0);
  rows.forEach((row, k) => {
    const bad = RC.rows[k][0] !== RC.rows[k][1], lk = row.querySelector(".lk"), bd = row.querySelector(".bd");
    tl.to(lk, { strokeDashoffset: 0, duration: 0.45, ease: "power2.inOut" }, k ? ">0.35" : ">0.3");
    if (bad) {
      tl.to(lk, { x: 5, duration: 0.07, repeat: 5, yoyo: true, ease: "none" }).to(bd, { scale: 1, duration: 0.45, ease: "back.out(2.6)" })
        .to(row.querySelectorAll(".pill rect"), { attr: { stroke: "#c9a13b", "stroke-width": 3 }, duration: 0.3 }, "<").call(() => { review++; say(); }, undefined, "<");
    } else {
      tl.to(bd, { scale: 1, duration: 0.4, ease: "back.out(2.6)" }).to(row.querySelectorAll(".pill"), { opacity: 0.35, duration: 0.4 }, "<").call(() => { matched++; say(); }, undefined, "<");
    }
  });
  fin();
}
