"use client";

import { useEffect, useState } from "react";
import { onScrollFrame } from "~/lib/motion";
import { scrollToTop } from "~/lib/scroll";

/** Appears after one screen of scrolling. */
export default function BackToTop() {
  const [on, setOn] = useState(false);
  useEffect(() => onScrollFrame(() => setOn(scrollY > innerHeight)), []);
  return (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault();
        scrollToTop();
      }}
      className={`sheet-frame fixed end-4 bottom-4 z-40 flex size-12 items-center justify-center bg-ink-raised text-fg-2 transition-[opacity,translate] duration-500 hover:text-redline sm:end-6 sm:bottom-6 ${
        on ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      aria-label="Back to top"
      tabIndex={on ? 0 : -1}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" />
      </svg>
    </a>
  );
}
