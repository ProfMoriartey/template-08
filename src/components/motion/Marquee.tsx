"use client";

import { useEffect, useRef } from "react";
import { reducedMotion } from "~/lib/motion";

/**
 * A row of words that slides sideways forever at 40 px/s. The group repeats until it
 * covers the screen twice, then the track moves by exactly one group, so the loop has
 * no seam. Pauses on hover and while off screen. Under reduced motion the words just wrap.
 */
export default function Marquee({ items }: { items: readonly string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || reducedMotion()) return;
    const group = el.firstElementChild as HTMLElement;
    let anim: Animation | null = null;

    const build = () => {
      anim?.cancel();
      while (el.children.length > 1) el.lastElementChild!.remove();
      const w = group.offsetWidth;
      if (!w) return;
      const copies = Math.ceil((innerWidth * 2) / w);
      for (let i = 0; i < copies; i++) {
        const c = group.cloneNode(true) as HTMLElement;
        c.setAttribute("aria-hidden", "true");
        c.inert = true;
        el.appendChild(c);
      }
      const dir = document.documentElement.dir === "rtl" ? 1 : -1;
      anim = el.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dir * w}px)` }], {
        duration: (w / 40) * 1000,
        iterations: Infinity,
      });
    };
    build();
    el.parentElement!.classList.add("is-moving");

    const io = new IntersectionObserver(([e]) => (e?.isIntersecting ? anim?.play() : anim?.pause()));
    io.observe(el);
    const pause = () => anim?.pause();
    const play = () => anim?.play();
    el.addEventListener("pointerenter", pause);
    el.addEventListener("pointerleave", play);
    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(build, 200);
    };
    addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      anim?.cancel();
      clearTimeout(t);
      removeEventListener("resize", onResize);
      el.removeEventListener("pointerenter", pause);
      el.removeEventListener("pointerleave", play);
    };
  }, []);

  return (
    <div className="marquee overflow-hidden border-y border-line py-5">
      <div ref={track} className="flex w-max">
        <ul className="flex shrink-0 items-center">
          {items.map((w) => (
            <li key={w} className="font-display-wide flex items-center text-2xl whitespace-nowrap text-fg-2 md:text-3xl">
              <span className="px-6 transition-colors hover:text-fg md:px-8">{w}</span>
              <span aria-hidden="true" className="text-redline">
                +
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
