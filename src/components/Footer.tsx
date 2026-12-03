import Link from "next/link";
import FillWordmark from "./motion/FillWordmark";
import Words from "./motion/Words";
import { SHEET_TOTAL } from "./Sheet";
import { cta, footer, navLinks, site } from "~/content/site";

/** The last sheet: a closing call to action, the inked wordmark and the set's title block. */
export default function Footer() {
  return (
    <footer className="overflow-x-clip border-t border-line">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div data-sheet className="sheet relative border-s border-line ps-5 pt-16 sm:ps-8 md:pt-24 lg:ps-12">
          <span aria-hidden="true" className="sheet-ink" />
          <span aria-hidden="true" className="sheet-dot top-16 md:top-24" />
          <p aria-hidden="true" className="sheet-no top-16 md:top-24">
            {String(SHEET_TOTAL).padStart(2, "0")} / {String(SHEET_TOTAL).padStart(2, "0")}
          </p>
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <p className="font-display-wide max-w-[14ch] text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] tracking-[-0.02em]">
              <Words text={footer.headline} />
            </p>
            <Link href="/#contact" data-reveal="fade" className="btn btn-primary">
              {cta} <span aria-hidden="true" className="btn-arrow rtl:-scale-x-100">→</span>
            </Link>
          </div>

          <FillWordmark text={site.name} />

          {/* Title block: the corner of a drawing sheet. */}
          <dl data-reveal="stagger" className="grid grid-cols-2 gap-px border border-line bg-line text-sm md:grid-cols-5">
            {footer.block.map((b) => (
              <div key={b.label} className="bg-ink p-4">
                <dt className="text-fg-3">{b.label}</dt>
                <dd className="mt-1">{b.value}</dd>
              </div>
            ))}
            <div className="bg-ink p-4">
              <dt className="text-fg-3">Sheet</dt>
              <dd className="mt-1 tabular-nums">
                <span className="text-redline">{String(SHEET_TOTAL).padStart(2, "0")}</span> / {String(SHEET_TOTAL).padStart(2, "0")}
              </dd>
            </div>
          </dl>

          <div className="flex flex-col gap-4 py-8 text-sm text-fg-3 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name} · {site.city}
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-draw hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#contact" className="link-draw hover:text-fg">
                  Contact
                </Link>
              </li>
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="link-draw hover:text-fg" rel="me noopener" target="_blank">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
