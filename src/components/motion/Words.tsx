import { Fragment } from "react";

/**
 * Splits a heading into words, each in its own mask, so they can rise in one after another.
 * Screen readers get the sentence once, from the hidden copy. Server component.
 */
export default function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" data-reveal="words" style={{ "--d": `${delay}ms` } as React.CSSProperties}>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="w" style={{ "--i": i } as React.CSSProperties}>
              <span>{w}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}
