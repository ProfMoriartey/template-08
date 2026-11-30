import Sheet from "./Sheet";
import { site } from "~/data/site";

export default function About() {
  return (
    <Sheet id="about" title="About the studio">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="space-y-5 text-lg text-fg-2 md:col-span-8">
          <p>
            {site.name} designs and builds websites and web apps for businesses and organisations. (Placeholder:
            one sentence on what the studio does.)
          </p>
          <p>
            Placeholder: what the work above shows, with one or two real facts (countries, clients, numbers).
          </p>
          <p>
            Placeholder: where the studio is based, which languages it works in, and how sites are looked after once
            they’re live.
          </p>
        </div>
      </div>
    </Sheet>
  );
}
