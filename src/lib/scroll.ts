import type Lenis from "lenis";

/** The running Lenis instance, if smooth scrolling is on. Set by SmoothScroll. */
export const smooth: { lenis: Lenis | null } = { lenis: null };

/** Scrolls to the top, smoothly when motion is allowed. */
export function scrollToTop() {
  if (smooth.lenis) return smooth.lenis.scrollTo(0);
  scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
