import gsap from "gsap";
import { makeCtx, type Ctx } from "./kit";
import { MARKUP_A } from "./markupA";
import { MARKUP_B } from "./markupB";
import { MARKUP_C } from "./markupC";
import { MARKUP_D } from "./markupD";
import { playConsolidation, playPlanning, playReconciliation } from "./playA";
import { playMasterData, playNarrative, playProfitability, playTax } from "./playB";
import { playConsulting, playEsg, playIntegration, playSolution } from "./playC";
import { playMaintenance, playStaffing, playUpdates } from "./playD";

/** Every lesson's drawing, in one string, for the stage's SVG (the order here is not the service order; `data-lesson` is) */
export const LESSONS_MARKUP = MARKUP_A + MARKUP_B + MARKUP_C + MARKUP_D;

/** Service index -> the story its lesson plays */
const PLAYS: Record<number, (c: Ctx) => void> = {
  0: playPlanning, 1: playProfitability, 2: playConsolidation, 3: playReconciliation, 4: playMasterData, 5: playNarrative, 6: playTax,
  7: playIntegration, 8: playEsg, 9: playConsulting, 10: playSolution, 11: playUpdates, 12: playMaintenance, 13: playStaffing,
};

const FIT = 0.9;        // every lesson is drawn a little inside the square, so no label touches its edge
const TEXT_UP = 1.15;   // lettering is drawn larger than first set
const MIN_TEXT = 12.6;  // and never smaller than this (before the increase)

/** One-off sizing of the lettering and the lessons. Safe to call twice (React runs effects twice in development). */
export function prepareLessons(svg: SVGSVGElement) {
  if (svg.dataset.ready) return;
  svg.dataset.ready = "1";
  svg.querySelectorAll("[data-lesson]").forEach((el) => el.setAttribute("transform", `translate(260 290) scale(${FIT}) translate(-260 -290)`));
  svg.querySelectorAll("[data-lesson] [font-size]").forEach((t) => {
    const size = Number(t.getAttribute("font-size"));
    // single letters inside a small badge keep their size
    const badge = size <= 11 && t.textContent?.length === 1 && !!t.parentElement?.querySelector("circle");
    t.setAttribute("font-size", ((badge ? size : Math.max(MIN_TEXT, size)) * TEXT_UP).toFixed(1));
  });
  svg.querySelectorAll('[data-lesson] [fill="#64748b"]').forEach((t) => t.setAttribute("fill", "#3b4658"));
}

/** A paused, looping timeline for one lesson group */
export function buildLesson(index: number, el: Element): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.3 });
  const ctx = makeCtx(el, tl);
  tl.set(ctx.inner, { opacity: 1 });
  PLAYS[index]?.(ctx);
  return tl;
}
