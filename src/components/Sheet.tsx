import Words from "./motion/Words";

/** Sheets in the set, in page order: numbers the start-side marks ("02 / 07"). */
export const SHEET_TOTAL = 7;

/**
 * One section of the drawing set. The continuous start-side line links every sheet;
 * a redline inks down it as you read (SheetInk) and lights each sheet's dot as it passes.
 */
export default function Sheet({
  id,
  number,
  title,
  intro,
  children,
}: {
  id: string;
  number: number;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="relative">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div data-sheet className="sheet relative border-s border-line py-16 ps-5 sm:ps-8 md:py-24 lg:ps-12">
          <span aria-hidden="true" className="sheet-ink" />
          <span aria-hidden="true" className="sheet-dot top-16 md:top-24" />
          <p aria-hidden="true" className="sheet-no top-16 md:top-24">
            {String(number).padStart(2, "0")} / {String(SHEET_TOTAL).padStart(2, "0")}
          </p>
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 id={headingId} className="font-display-wide text-[clamp(1.875rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.015em]">
              <Words text={title} />
            </h2>
            {intro && (
              <div data-reveal="fade" className="mt-4 max-w-[62ch] text-lg text-fg-2" style={{ "--d": "200ms" } as React.CSSProperties}>
                {intro}
              </div>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
