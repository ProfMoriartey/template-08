"use client";

import { useEffect, useRef } from "react";
import { preloader, site } from "~/content/site";
import { dur, ease } from "~/lib/motion";

/** Runs in <head> before first paint: turns motion on and decides whether the preloader plays. */
export const motionScript = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');try{if(!sessionStorage.getItem('vk-preloaded'))d.classList.add('preload')}catch(e){}})();`;

const SHEETS = 7;

/**
 * Once per visit: a drawing sheet's frame draws itself, the title block fills in while the
 * sheet number counts to the last sheet, then the sheet lifts off the hero.
 * Hidden by CSS unless <html> has `preload`. A 4.5 s failsafe always releases the page.
 */
export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!el || !root.classList.contains("preload")) return;

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      root.classList.remove("preload");
      try {
        sessionStorage.setItem("vk-preloaded", "1");
      } catch {}
      dispatchEvent(new Event("preloader:done"));
    };
    const failsafe = setTimeout(finish, 4500);

    const frame = el.querySelector<SVGRectElement>("rect");
    const rows = el.querySelectorAll<HTMLElement>("[data-row]");
    const num = el.querySelector<HTMLElement>("[data-num]");
    const anims: Animation[] = [];

    anims.push(
      frame!.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, easing: ease.out, fill: "both" }),
    );
    rows.forEach((r, i) =>
      anims.push(
        r.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], {
          duration: 500,
          delay: 350 + i * 110,
          easing: ease.out,
          fill: "both",
        }),
      ),
    );
    // Sheet counter 01 → 07.
    const t0 = performance.now() + 300;
    let raf = requestAnimationFrame(function tick(now) {
      const t = Math.max(0, Math.min(1, (now - t0) / 1100));
      if (num) num.textContent = String(Math.max(1, Math.round(t * SHEETS))).padStart(2, "0");
      if (t < 1) raf = requestAnimationFrame(tick);
    });

    const lift = setTimeout(() => {
      const a = el.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], {
        duration: dur.wipe + 150,
        easing: ease.wipe,
        fill: "forwards",
      });
      // Let the hero start revealing as the sheet clears it.
      setTimeout(finish, dur.wipe * 0.45);
      anims.push(a);
    }, 1700);

    return () => {
      clearTimeout(failsafe);
      clearTimeout(lift);
      cancelAnimationFrame(raf);
      // No finish() here: React's dev double mount runs this cleanup, then the effect again.
      anims.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <div ref={ref} className="preloader" aria-hidden="true">
      <div className="relative w-[min(88vw,560px)] p-8 sm:p-10">
        <svg className="absolute inset-0 size-full overflow-visible" preserveAspectRatio="none">
          <rect x="0" y="0" width="100%" height="100%" pathLength="1" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1" className="text-line-strong" />
        </svg>
        <span className="reg reg-tl" />
        <span className="reg reg-br" />
        <p data-row className="text-sm text-fg-3">{preloader.title}</p>
        <p data-row className="font-display-wide mt-2 text-3xl sm:text-4xl">{site.name}</p>
        <dl className="mt-8 grid grid-cols-3 gap-px border border-line bg-line text-sm">
          <div data-row className="bg-ink p-3">
            <dt className="text-fg-3">Project</dt>
            <dd className="mt-1">{preloader.project}</dd>
          </div>
          <div data-row className="bg-ink p-3">
            <dt className="text-fg-3">Revision</dt>
            <dd className="mt-1">{preloader.rev}</dd>
          </div>
          <div data-row className="bg-ink p-3">
            <dt className="text-fg-3">Sheet</dt>
            <dd className="mt-1 tabular-nums">
              <span data-num className="text-redline">01</span> / {String(SHEETS).padStart(2, "0")}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
