"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cta, navLinks, site } from "~/content/site";
import { onScrollFrame } from "~/lib/motion";

/**
 * Hides when scrolling down past the hero and comes back on the way up.
 * Links underline with a drawn hairline; the current page keeps its line.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const path = usePathname();

  useEffect(() => {
    let last = scrollY;
    return onScrollFrame(() => {
      const y = scrollY;
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const [first, ...rest] = site.name.split(" ");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-sm transition-transform duration-500 ease-[var(--ease-out-expo)] ${
        hidden && !open ? "-translate-y-full" : ""
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-display-wide flex items-center gap-2.5 text-lg tracking-tight" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="logo-mark" />
          {first} <span className="font-medium text-fg-3">{rest.join(" ")}</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={path === l.href ? "page" : undefined}
                className="link-draw text-[15px] text-fg-2 transition-colors hover:text-fg aria-[current=page]:text-fg"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/#contact" className="btn btn-primary min-h-10 px-4 text-[15px]">
              {cta}
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="-me-2 flex size-11 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="burger" data-open={open || undefined}>
            <path d="M3 7h16" />
            <path d="M3 15h16" />
          </svg>
        </button>
      </nav>

      <div id="mobile-menu" data-open={open || undefined} inert={!open} className="mobile-menu border-line bg-ink md:hidden">
        <ul className="mx-auto flex max-w-[1200px] flex-col px-4 py-4 sm:px-6">
          {navLinks.map((l, i) => (
            <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
              <Link href={l.href} className="font-display-wide flex min-h-14 items-center border-b border-line text-2xl text-fg-2 hover:text-fg" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-5" style={{ "--i": navLinks.length } as React.CSSProperties}>
            <Link href="/#contact" className="btn btn-primary w-full" onClick={() => setOpen(false)}>
              {cta}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
