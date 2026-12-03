"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { dur, outExpo, reducedMotion } from "~/lib/motion";

/**
 * One observer for every reveal on the page. Elements marked `data-reveal`
 * ("words", "fade", "stagger", "draw" or "line") get `is-in` as they reach 85% of the
 * screen height; globals.css does the moving. Elements with `data-count` count up
 * from 0 to their number at the same moment. Waits for the preloader to lift.
 */
export default function Reveal() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const all = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    // Children of a stagger group each get their index.
    all.forEach((el) => {
      if (el.dataset.reveal === "stagger" || el.dataset.reveal === "draw") {
        Array.from(el.querySelectorAll<HTMLElement | SVGElement>(el.dataset.reveal === "draw" ? "[pathLength]" : ":scope > *")).forEach(
          (c, i) => c.style.setProperty("--i", String(i)),
        );
      }
    });

    if (reducedMotion() || !root.classList.contains("motion")) {
      all.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const show = (el: HTMLElement) => {
      el.classList.add("is-in");
      el.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
      if (el.dataset.count) count(el);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          show(e.target as HTMLElement);
        }),
      { rootMargin: "0px 0px -15% 0px" },
    );

    const start = () => all.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));
    if (root.classList.contains("preload")) addEventListener("preloader:done", start, { once: true });
    else start();

    return () => {
      io.disconnect();
      removeEventListener("preloader:done", start);
    };
  }, [path]);

  return null;
}

/** Counts an element's text from 0 to its `data-count`. */
function count(el: HTMLElement) {
  const to = Number(el.dataset.count);
  if (!Number.isFinite(to) || el.dataset.counted) return;
  el.dataset.counted = "1";
  const t0 = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - t0) / dur.count);
    el.textContent = String(Math.round(outExpo(t) * to));
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = "0";
  requestAnimationFrame(tick);
}
