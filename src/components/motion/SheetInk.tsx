"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { onScrollFrame, reducedMotion } from "~/lib/motion";

/**
 * The redline that draws down the continuous start-side line as you read.
 * Each `[data-sheet]` gets `--ink` (0 to 1): how far a pen line at 60% of the screen
 * has travelled through it. Its dot turns on (`is-reached`) as the pen passes it.
 */
export default function SheetInk() {
  const path = usePathname();
  useEffect(() => {
    const sheets = Array.from(document.querySelectorAll<HTMLElement>("[data-sheet]"));
    if (reducedMotion()) {
      sheets.forEach((s) => (s.style.setProperty("--ink", "1"), s.classList.add("is-reached")));
      return;
    }
    return onScrollFrame(() => {
      const pen = innerHeight * 0.6;
      for (const s of sheets) {
        const r = s.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (pen - r.top) / r.height));
        s.style.setProperty("--ink", p.toFixed(4));
        s.classList.toggle("is-reached", r.top < pen);
      }
    });
  }, [path]);
  return null;
}
