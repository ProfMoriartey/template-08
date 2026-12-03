"use client";

import { useEffect, useRef } from "react";
import { canHover, reducedMotion } from "~/lib/motion";

/**
 * A drafting crosshair that follows the mouse and reads out its coordinates, like the
 * cursor in a drawing program. Over links and buttons it opens into corner brackets
 * around the pointer. Mouse only; the native cursor stays on text fields.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover() || reducedMotion()) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    const label = el.querySelector<HTMLElement>("[data-xy]")!;
    let x = -100,
      y = -100,
      cx = x,
      cy = y,
      raf = 0,
      shown = false;

    const loop = () => {
      // Ease 35% of the way each frame: close enough to feel direct, loose enough to glide.
      cx += (x - cx) * 0.35;
      cy += (y - cy) * 0.35;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        cx = x;
        cy = y;
        shown = true;
        el.classList.add("is-on");
      }
      label.textContent = `${String(Math.round(x)).padStart(4, "0")} · ${String(Math.round(y)).padStart(4, "0")}`;
      const t = e.target as Element;
      el.classList.toggle("is-link", !!t.closest("a, button, [role=button], label, summary"));
      el.classList.toggle("is-text", !!t.closest("input, textarea, select"));
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      el.classList.remove("is-on");
      shown = false;
    };
    const onDown = () => el.classList.add("is-down");
    const onUp = () => el.classList.remove("is-down");

    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className="cursor-x" />
      <span className="cursor-y" />
      <span className="cursor-box" />
      <span data-xy className="cursor-xy" />
    </div>
  );
}
