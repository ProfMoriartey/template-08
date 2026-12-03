"use client";

import { useEffect, useRef } from "react";
import { onScrollFrame } from "~/lib/motion";

/** A hairline under the navbar that fills in the project's own colour as you read. */
export default function ReadingProgress({ color }: { color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      onScrollFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        ref.current?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`);
      }),
    [],
  );
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-x-0 top-16 z-40 h-0.5 origin-left scale-x-0 rtl:origin-right"
      style={{ background: color }}
    />
  );
}
