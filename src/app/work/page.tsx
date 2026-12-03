import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "~/content/projects";
import WorkCard from "~/components/WorkCard";
import Words from "~/components/motion/Words";
import { sections, site } from "~/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Websites and web apps designed and built by ${site.name}.`,
  alternates: { canonical: "/work" },
};

export default function WorkArchive() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-16 sm:px-6 lg:px-8">
      <div data-sheet className="sheet relative border-s border-line ps-5 pt-14 pb-24 sm:ps-8 md:pt-20 lg:ps-12">
        <span aria-hidden="true" className="sheet-ink" />
        <span aria-hidden="true" className="sheet-dot top-14 md:top-20" />
        <Link href="/#work" className="link-draw text-sm text-fg-3 hover:text-fg">
          <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span> Back to home
        </Link>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <h1 className="font-display-wide text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">
            <Words text="Work" />
          </h1>
          <p data-reveal="fade" className="text-sm text-fg-3 tabular-nums">
            <span className="text-redline" data-count={projects.length}>
              {projects.length}
            </span>{" "}
            projects in the set
          </p>
        </div>

        <p data-reveal="fade" className="mt-6 max-w-[62ch] text-lg text-fg-2">
          {sections.work.archiveIntro}
        </p>

        <ul data-reveal="stagger" className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.id}>
              <WorkCard project={p} headingLevel="h2" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
