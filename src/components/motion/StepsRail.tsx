"use client";

import { useEffect, useRef } from "react";
import { clamp, onScrollFrame, reducedMotion } from "~/lib/motion";

/**
 * Scroll-driven dimension line over the process steps. As the steps cross the screen,
 * `--p` runs from 0 to 1: the redline fills the dimension line and each step lights up
 * (`data-on`) as the line reaches it.
 */
export default function StepsRail({ count, children }: { count: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    if (reducedMotion()) {
      el.style.setProperty("--p", "1");
      items.forEach((i) => (i.dataset.on = ""));
      return;
    }
    return onScrollFrame(() => {
      const r = el.getBoundingClientRect();
      // 0 when the top reaches 85% of the screen, 1 when it reaches 30%.
      const p = clamp((innerHeight * 0.85 - r.top) / (innerHeight * 0.55));
      el.style.setProperty("--p", p.toFixed(4));
      items.forEach((item, i) => {
        if (p >= i / count + 0.02) item.dataset.on = "";
        else delete item.dataset.on;
      });
    });
  }, [count]);
  return (
    <div ref={ref} className="steps-rail">
      {children}
    </div>
  );
}
