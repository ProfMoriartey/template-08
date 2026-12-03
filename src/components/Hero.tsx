import Link from "next/link";
import ExplodedView from "./ExplodedView";
import Words from "./motion/Words";
import { projects } from "~/content/projects";
import { hero, steps, timelines } from "~/content/site";

export default function Hero() {
  const lead = projects.find((p) => p.featured) ?? projects[0]!;
  const template = timelines[0];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip pt-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div data-sheet className="sheet border-line relative grid items-center gap-10 border-s ps-5 pt-14 pb-12 sm:ps-8 md:pt-20 lg:grid-cols-12 lg:ps-12">
          <span aria-hidden="true" className="sheet-ink" />
          <span aria-hidden="true" className="sheet-dot top-14 md:top-20" />
          <p aria-hidden="true" className="sheet-no top-14 md:top-20">
            01 / 07
          </p>
          <div className="lg:col-span-7">
            <h1
              id="hero-title"
              className="font-display-wide text-[clamp(2.375rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em]"
            >
              <Words text={hero.headline} delay={100} />
            </h1>
            <p data-reveal="fade" style={{ "--d": "450ms" } as React.CSSProperties} className="text-fg-2 mt-6 max-w-[52ch] text-lg md:text-xl">
              {hero.lead}
            </p>
            <div data-reveal="stagger" style={{ "--d": "600ms" } as React.CSSProperties} className="mt-9 flex flex-wrap items-center gap-3">
              <Link href={hero.primary.href} className="btn btn-primary">
                {hero.primary.label}
              </Link>
              <Link href={hero.secondary.href} className="btn btn-secondary">
                {hero.secondary.label}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <ExplodedView image={lead.desktopImages[0]!} label={lead.title} caption={hero.figure} />
          </div>
        </div>

        {/* Dimension line: brief to launch. Draws from the start tick to the end tick. */}
        <div className="border-line border-s ps-5 pb-6 sm:ps-8 lg:ps-12">
          <div className="dim relative pt-8" data-reveal="line" style={{ "--d": "700ms" } as React.CSSProperties}>
            <p className="dim-label bg-ink text-redline absolute start-1/2 top-0 -translate-x-1/2 px-3 text-sm whitespace-nowrap rtl:translate-x-1/2">
              {template.label}: {template.prefix} <span data-count={template.value}>{template.value}</span> {template.unit}
            </p>
            <div className="bg-line-strong relative h-px" aria-hidden="true">
              <span className="dim-fill" />
              <span className="dim-tick start-0" />
              <span className="dim-tick end-0" />
            </div>
            <ol className="text-fg-3 mt-3 grid grid-cols-2 gap-y-2 text-sm sm:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className={`dim-step ${i === 3 ? "sm:text-end" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                  <span className="text-fg font-medium">{s.title}</span> · {s.duration}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
