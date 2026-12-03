import Sheet from "./Sheet";
import TemplateGrid from "./Templates";
import { Process } from "./Process";
import { sections } from "~/content/site";

/** How a project runs, then the templates it can start from. */
export default function ProcessSection() {
  return (
    <Sheet id="process" number={3} title={sections.process.title} intro={sections.process.intro}>
      <div className="flex flex-col gap-20">
        <Process />
        <TemplateGrid />
      </div>
    </Sheet>
  );
}
