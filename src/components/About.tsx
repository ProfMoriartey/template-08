import Sheet from "./Sheet";
import { sections } from "~/content/site";

export default function About() {
  const s = sections.about;
  return (
    <Sheet id="about" number={5} title={s.title}>
      <div className="grid gap-12 md:grid-cols-12">
        <div data-reveal="stagger" className="space-y-5 text-lg text-fg-2 md:col-span-7">
          {s.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {/* Facts as dimension figures: a measured line, the figure counting up, its unit. */}
        <dl className="flex flex-col gap-8 md:col-span-4 md:col-start-9">
          {s.facts.map((f) => (
            <div key={f.label} data-reveal="line" className="dim">
              <div className="relative h-px bg-line-strong" aria-hidden="true">
                <span className="dim-fill" />
                <span className="dim-tick start-0" />
                <span className="dim-tick end-0" />
              </div>
              <dt className="sr-only">{f.label}</dt>
              <dd className="mt-4 flex items-baseline gap-3">
                <span className="font-display-wide text-5xl leading-none text-redline tabular-nums" data-count={f.value}>
                  {f.value}
                </span>
                <span>
                  <span className="block font-medium">{f.unit}</span>
                  <span className="block text-sm text-fg-3" aria-hidden="true">
                    {f.label}
                  </span>
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Sheet>
  );
}
