/**
 * PREVIEW ONLY, switched from the address bar: ?skip=few
 * Only the first services hold the screen (one wheel turn each); the rest pass with ordinary scrolling.
 * Without it, the stage behaves as it does today. Remove this file once the choice is made.
 */
export type SkipMode = "few" | null;

/** The last service that still takes a full wheel turn (the 4th) */
export const LAST_HELD = 3;
/** Scroll distance given to each service after that */
const SHORT = 150;

export const readSkipMode = (): SkipMode => (new URLSearchParams(window.location.search).get("skip") === "few" ? "few" : null);

/** How far into the section service `i` sits */
export const offsetOf = (i: number, step: number, mode: SkipMode) =>
  mode === "few" && i > LAST_HELD ? LAST_HELD * step + (i - LAST_HELD) * SHORT : i * step;

/** The service shown when the section has been scrolled `y` past its top */
export function indexAt(y: number, step: number, mode: SkipMode, count: number) {
  const held = LAST_HELD * step;
  const i = mode === "few" && y > held ? LAST_HELD + (y - held) / SHORT : y / step;
  return Math.max(0, Math.min(count - 1, Math.round(i)));
}
