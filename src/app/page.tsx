import Hero from "~/components/Hero";
import WorkGrid from "~/components/WorkGrid";
import ProcessSection from "~/components/ProcessSection";
import { Included } from "~/components/Process";
import About from "~/components/About";
import Contact from "~/components/Contact";
import Marquee from "~/components/motion/Marquee";
import { marquee } from "~/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <WorkGrid />
      <ProcessSection />
      <Included />
      <About />
      <Contact />
    </>
  );
}
