"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { projects } from "~/content/projects";
import { dur, ease, reducedMotion } from "~/lib/motion";

// The last page shown. A remount on the same page (first load, React's dev double mount) never wipes.
let lastPath: string | null = null;

function sheetName(path: string) {
  if (path === "/") return "Home";
  if (path === "/work") return "Work";
  const p = projects.find((x) => path === `/work/${x.id}`);
  return p ? p.title : "Sheet";
}

/**
 * Page change: the new page arrives under a drawing sheet with its name in the title block,
 * and the sheet lifts away. Next.js remounts this template on every navigation.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const first = lastPath === null || lastPath === path;
    lastPath = path;
    if (!el || first || reducedMotion()) return;
    el.style.display = "flex";
    const label = el.querySelector("p");
    const a = el.animate(
      [
        { transform: "translateY(0)", offset: 0 },
        { transform: "translateY(0)", offset: 0.35 },
        { transform: "translateY(-100%)", offset: 1 },
      ],
      { duration: dur.wipe + 400, easing: ease.wipe, fill: "forwards" },
    );
    label?.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], {
      duration: 400,
      easing: ease.out,
    });
    a.onfinish = () => (el.style.display = "none");
    return () => a.cancel();
  }, [path]);

  return (
    <>
      <div ref={ref} className="page-wipe" aria-hidden="true">
        <div className="flex items-center gap-4">
          <span className="size-[9px] rounded-full bg-redline" />
          <p className="font-display-wide text-3xl sm:text-5xl">{sheetName(path)}</p>
        </div>
      </div>
      {children}
    </>
  );
}
