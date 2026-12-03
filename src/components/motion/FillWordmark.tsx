"use client";

import { useEffect, useRef } from "react";
import { clamp, onScrollFrame, reducedMotion } from "~/lib/motion";

/**
 * The studio name drawn as outlined lettering that fills with ink from the start side
 * as it rises into view, like a drawing being inked over its pencil lines. The fill always
 * completes by the bottom of the page.
 */
export default function FillWordmark({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) return el.style.setProperty("--fill", "100%");
    return onScrollFrame(() => {
      const r = el.getBoundingClientRect();
      // Where its top will sit when the page can't scroll any further: the fill must finish by then.
      const left = document.documentElement.scrollHeight - innerHeight - scrollY;
      const travel = Math.min(innerHeight * 0.7, innerHeight - (r.top - left));
      const p = clamp((innerHeight - r.top) / Math.max(1, travel));
      el.style.setProperty("--fill", `${(p * 100).toFixed(2)}%`);
    });
  }, []);
  return (
    <p ref={ref} aria-hidden="true" className="fill-wordmark font-display-wide">
      {text}
    </p>
  );
}
