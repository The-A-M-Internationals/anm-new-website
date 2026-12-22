import type { Ctx } from "./kit";

/** Monthly Update Testing: the update reaches Test, is stopped by the gate, passes three checks, and only then moves to Production */
export function playUpdates({ tl, $, one, rise, pop, show, fin }: Ctx) {
  const pkg = one(".pkg"), gate = one(".gate");
  rise($(".stn"), 0, 0.06);
  tl.fromTo(pkg, { x: 140, y: 160, scale: 0, opacity: 1, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, ease: "back.out(2.4)" }, 0.8)
    .to(pkg, { x: 260, duration: 0.7, ease: "power2.inOut" }, ">0.2")
    .to(pkg, { x: 276, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.out" }, ">0.1").to(gate, { x: 3, duration: 0.06, yoyo: true, repeat: 3 }, "<0.06");
  pop($(".ct"), ">0.2", 0.4);
  tl.to(gate, { y: -70, opacity: 0, duration: 0.5, ease: "power2.in" }, ">0.3").to(pkg, { x: 380, duration: 0.7, ease: "power2.inOut" }, ">");
  pop(one(".ok"), ">"); show(one(".cap"), "<");
  fin();
}

/** Monthly Maintenance & Administration: the hand sweeps the month, ticking each job; the month turns and it goes round again */
export function playMaintenance({ tl, $, one, rise, show, swap, fin }: Ctx) {
  const mon = one(".mon"), tb = $(".tb"), arc = one(".arc"), hand = one(".hand");
  tl.call(() => { mon.textContent = "Jan"; }, undefined, 0);
  rise($(".st"), 0, 0.04); show(hand, 0.3);
  [0, 1].forEach((j) => {
    const t0 = 0.8 + j * 3.9;
    tl.fromTo(hand, { rotation: 0, svgOrigin: "260 290" }, { rotation: 360, duration: 3, ease: "none" }, t0)
      .fromTo(arc, { strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, duration: 3, ease: "none" }, t0);
    tb.forEach((b, k) => tl.fromTo(b, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, ease: "back.out(2.6)" }, t0 + 0.12 + k * 0.75));
    if (!j) { tl.to(tb, { scale: 0, duration: 0.25 }, t0 + 3.25).to(arc, { opacity: 0, duration: 0.2 }, "<"); swap(mon, "Feb", t0 + 3.25); }
  });
  fin(1.6);
}

/** EPM Staffing: the workload runs past capacity, a consultant takes the empty seat, capacity moves out; full time, then part time */
export function playStaffing({ tl, $, one, rise, show, pop, fin }: Ctx) {
  const tok = one(".tok"), cap = one(".capg"), state = one(".state"), mode = one(".mode"), seat = one(".seat");
  tl.call(() => { state.textContent = ""; mode.textContent = "Full time"; }, undefined, 0);
  rise($(".pp"), 0, 0.06); show(seat, 0.4);
  tl.set($(".tk2"), { opacity: 0 }, 0)
    .fromTo(one(".load"), { attr: { width: 0 } }, { attr: { width: 250 }, duration: 0.9, ease: "power2.out" }, 0.6)
    .call(() => { state.textContent = "Stretched"; }).to(cap, { x: 4, duration: 0.07, yoyo: true, repeat: 5 }, "<")
    .fromTo(tok, { x: 480, y: 315, opacity: 0 }, { x: 334, opacity: 1, duration: 0.8, ease: "back.out(1.5)" }, ">0.5")
    .to(seat, { opacity: 0, duration: 0.2 }, "<0.5").to($(".tk2"), { opacity: 1, duration: 0.35 }, "<0.2")
    .to(cap, { x: 90, duration: 0.7, ease: "power2.inOut" }, ">0.1").call(() => { state.textContent = "Covered"; });
  pop(one(".ok"), "<0.1");
  tl.to({}, { duration: 1.2 }).call(() => { mode.textContent = "Part time"; }).to(tok, { opacity: 0.55, duration: 0.3 }, "<").to(cap, { x: 50, duration: 0.5, ease: "power2.inOut" }, "<")
    .to({}, { duration: 1.2 }).call(() => { mode.textContent = "Full time"; }).to(tok, { opacity: 1, duration: 0.3 }, "<").to(cap, { x: 90, duration: 0.5, ease: "power2.inOut" }, "<");
  fin(1.8);
}
