import { useCallback, useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import gsap from "gsap";
import { buildLesson, prepareLessons } from "./lessons";

/**
 * Runs the visual lessons inside the stage's SVG: builds one looping timeline per lesson, plays the
 * current service's lesson and hides the rest, and drives the playhead under the drawing (pause,
 * play, click to jump). Lessons stop while the stage is off screen. With reduced motion each lesson
 * is shown finished and still.
 */
export function useLessons(svgRef: RefObject<SVGSVGElement | null>, barRef: RefObject<HTMLDivElement | null>, at: number) {
  const lessons = useRef<Record<number, { el: Element; tl: gsap.core.Timeline }>>({});
  const current = useRef(at);
  const held = useRef(false);      // paused by the visitor
  const visible = useRef(true);
  const [pausedAt, setPausedAt] = useState(-1);

  // build every lesson once, keep the playhead in step, stop when off screen
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    prepareLessons(svg);
    const ctx = gsap.context(() => {
      svg.querySelectorAll<SVGGElement>("[data-lesson]").forEach((el) => {
        const i = Number(el.dataset.lesson);
        lessons.current[i] = { el, tl: buildLesson(i, el) };
      });
    }, svg);
    const tick = () => {
      const bar = barRef.current, lesson = lessons.current[current.current];
      if (!bar || !lesson) return;
      const p = lesson.tl.progress();
      bar.style.setProperty("--p", String(p));
    };
    gsap.ticker.add(tick);
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      const lesson = lessons.current[current.current];
      if (!lesson) return;
      if (!e.isIntersecting) lesson.tl.pause();
      else if (!held.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) lesson.tl.play();
    });
    io.observe(svg);
    return () => { io.disconnect(); gsap.ticker.remove(tick); ctx.revert(); lessons.current = {}; };
  }, [svgRef, barRef]);

  // show the current service's lesson
  useEffect(() => {
    current.current = at;
    held.current = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    Object.entries(lessons.current).forEach(([k, lesson]) => {
      if (Number(k) === at) return;
      lesson.tl.pause();
      gsap.to(lesson.el, { opacity: 0, duration: calm ? 0 : 0.3, overwrite: true });
    });
    const lesson = lessons.current[at];
    if (!lesson) return;
    gsap.to(lesson.el, { opacity: 1, duration: calm ? 0 : 0.4, delay: calm ? 0 : 0.45, overwrite: true });
    const start = gsap.delayedCall(calm ? 0 : 0.45, () => {
      if (calm) lesson.tl.pause(Math.max(0, lesson.tl.duration() - 1.2));   // the finished picture, still
      else if (visible.current) lesson.tl.restart();
    });
    return () => { start.kill(); };
  }, [at]);

  const toggle = useCallback(() => {
    const lesson = lessons.current[current.current];
    if (!lesson) return;
    held.current = !lesson.tl.paused();
    lesson.tl.paused(held.current);
    setPausedAt(held.current ? current.current : -1);
  }, []);

  const seek = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const lesson = lessons.current[current.current];
    if (!lesson) return;
    const r = e.currentTarget.getBoundingClientRect();
    lesson.tl.progress(Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width)));
  }, []);

  return { paused: pausedAt === at, toggle, seek };
}
