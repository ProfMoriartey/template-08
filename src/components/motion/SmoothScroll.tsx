"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { reducedMotion } from "~/lib/motion";
import { smooth } from "~/lib/scroll";

/**
 * Lenis smooth scrolling with the house curve. Off under reduced motion and on touch
 * screens, where native scrolling feels better. Anchor links (`/#contact`) glide too.
 */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    if (reducedMotion() || matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.classList.add("lenis-on");
    const l = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: { offset: -80 } });
    lenis.current = l;
    smooth.lenis = l;
    let raf = requestAnimationFrame(function loop(time) {
      l.raf(time);
      raf = requestAnimationFrame(loop);
    });
    // Hold the page still while the preloader is up.
    if (document.documentElement.classList.contains("preload")) {
      l.stop();
      addEventListener("preloader:done", () => l.start(), { once: true });
    }
    // Same-page links written as "/#id" (Lenis only catches "#id").
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="/#"]');
      if (!a || location.pathname !== "/") return;
      const target = document.getElementById(a.getAttribute("href")!.slice(2));
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", a.getAttribute("href"));
      l.scrollTo(target, { offset: -80 });
    };
    document.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick, true);
      document.documentElement.classList.remove("lenis-on");
      l.destroy();
      lenis.current = null;
      smooth.lenis = null;
    };
  }, []);

  // New page: start at the top, or at the hash if there is one.
  useEffect(() => {
    const l = lenis.current;
    if (!l) return;
    const id = location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) l.scrollTo(target, { offset: -80, immediate: true });
    else l.scrollTo(0, { immediate: true });
  }, [path]);

  return null;
}
