/**
 * One place for motion: eases, durations, the shared scroll scheduler and the checks
 * every effect makes before it moves anything. Written by Chrollo.
 */

/** Curves, as CSS strings (the same values are in globals.css as --ease-*). */
export const ease = {
  /** The house curve: fast start, long settle. Reveals, lines, panels. */
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  /** Panels that cover and uncover the page. */
  wipe: "cubic-bezier(0.76, 0, 0.24, 1)",
} as const;

/** Durations in ms. */
export const dur = {
  reveal: 900,
  draw: 1200,
  count: 1400,
  wipe: 700,
} as const;

export const reducedMotion = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export const canHover = () =>
  typeof matchMedia !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;

export const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

/** easeOutExpo for JS-driven numbers. */
export const outExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

type Job = () => void;
const jobs = new Set<Job>();
let queued = false;
const run = () => {
  queued = false;
  jobs.forEach((j) => j());
};
const request = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(run);
};

/** Runs `job` now and once per frame on scroll or resize. Returns an unsubscribe. */
export function onScrollFrame(job: Job): () => void {
  if (jobs.size === 0) {
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
  }
  jobs.add(job);
  job();
  return () => {
    jobs.delete(job);
    if (jobs.size === 0) {
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
    }
  };
}
