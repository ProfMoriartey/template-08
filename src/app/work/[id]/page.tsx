import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "~/content/projects";
import ProjectGallery from "~/components/ProjectGallery";
import ReadingProgress from "~/components/motion/ReadingProgress";
import Words from "~/components/motion/Words";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.id}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!;

  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-16 sm:px-6 lg:px-8">
      <ReadingProgress color={project.accent} />
      <div data-sheet className="sheet relative border-s border-line ps-5 pt-14 pb-24 sm:ps-8 md:pt-20 lg:ps-12">
        <span aria-hidden="true" className="sheet-ink" />
        <span aria-hidden="true" className="sheet-dot top-14 md:top-20" />
        <nav aria-label="Back" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-fg-3">
          <Link href="/work" className="inline-flex min-h-11 items-center gap-1.5 hover:text-fg">
            <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span> All projects
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center hover:text-fg">
            Home
          </Link>
        </nav>

        <div className="mt-6 grid items-start gap-12 lg:grid-cols-12">
          <div data-reveal="fade" className="min-w-0 lg:col-span-7">
            <ProjectGallery title={project.title} desktopImages={project.desktopImages} mobileImages={project.mobileImages} />
          </div>

          <div className="flex flex-col gap-10 lg:sticky lg:top-24 lg:col-span-5">
            <div>
              <p className="text-sm text-fg-3">
                {project.sector} · {project.place} · {project.year}
              </p>
              <h1 className="font-display-wide mt-2 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] tracking-[-0.02em]">
                <Words text={project.title} />
              </h1>
              <div data-reveal="stagger" style={{ "--d": "250ms" } as React.CSSProperties} className="mt-6 space-y-4 text-lg text-fg-2">
                {project.content.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div data-reveal="fade" className="border-t border-line pt-6">
              <h2 className="text-sm text-fg-3">Built with</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t} className="border border-line px-3 py-1 text-sm text-fg-2">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary self-start">
              Visit the live site
              <span className="sr-only"> (opens in a new tab)</span>
              <span aria-hidden="true" className="rtl:-scale-x-100">↗</span>
            </a>
          </div>
        </div>
        <Link
          href={`/work/${next.id}`}
          data-reveal="fade"
          className="next-project group mt-24 flex items-end justify-between gap-6 border-t border-line pt-8"
          style={{ "--accent": next.accent } as React.CSSProperties}
        >
          <span>
            <span className="block text-sm text-fg-3">Next project</span>
            <span className="font-display-wide mt-2 block text-[clamp(2rem,5vw,4rem)] leading-none transition-colors duration-500 group-hover:text-[var(--accent)]">
              {next.title}
            </span>
          </span>
          <span aria-hidden="true" className="btn-arrow text-3xl text-fg-3 transition-colors group-hover:text-fg rtl:-scale-x-100">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
