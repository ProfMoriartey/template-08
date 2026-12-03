import Link from "next/link";
import Sheet from "./Sheet";
import WorkCard from "./WorkCard";
import { projects } from "~/content/projects";
import { sections } from "~/content/site";

export default function WorkGrid() {
  const featured = projects.filter((p) => p.featured);
  const s = sections.work;

  return (
    <Sheet id="work" number={2} title={s.title} intro={s.intro}>
      <ul data-reveal="stagger" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((p) => (
          <li key={p.id}>
            <WorkCard project={p} />
          </li>
        ))}
      </ul>
      <div className="mt-10" data-reveal="fade">
        <Link href="/work" className="btn btn-secondary">
          {s.more} <span aria-hidden="true" className="btn-arrow rtl:-scale-x-100">→</span>
        </Link>
      </div>
    </Sheet>
  );
}
