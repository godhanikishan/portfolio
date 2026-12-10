import type { CSSProperties } from "react";

export type Token = { text: string; accent?: boolean };

/** Splits a sentence into word tokens for <Words>. */
export function words(text: string, accent = false): Token[] {
  return text.split(" ").map((word) => ({ text: word, accent }));
}

type DelayStyle = CSSProperties & Record<"--d", number>;

/**
 * Words that rise out of a mask, one after another. Put this inside an element
 * with the `rw` class; the animation starts when that element scrolls into view.
 */
export function Words({ tokens }: { tokens: Token[] }) {
  return tokens.map((token, index) => {
    const style: DelayStyle = { "--d": index };
    return (
      <span key={index}>
        <span className="wm">
          <span className={token.accent ? "wd text-accent" : "wd"} style={style}>
            {token.text}
          </span>
        </span>{" "}
      </span>
    );
  });
}
