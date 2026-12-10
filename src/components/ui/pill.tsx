import clsx from "clsx";
import { ArrowRight } from "lucide-react";

type Tone = "paper" | "ink" | "chip";
type Size = "lg" | "md" | "sm" | "xs";

const tones: Record<Tone, string> = {
  /** Light on the teal panels, in both themes. */
  paper: "bg-paper text-night",
  ink: "bg-ink text-bg",
  chip: "bg-chip text-on-chip",
};

const sizes: Record<Size, string> = {
  lg: "gap-4 py-2 pl-7 pr-2 text-lg",
  md: "justify-between py-2 pl-6 pr-2",
  sm: "gap-3 py-1.5 pl-5 pr-1.5 text-sm",
  xs: "gap-2 py-1.5 pl-4 pr-1.5 text-sm",
};

/**
 * Classes for the pill-shaped call to action: a label with a round arrow chip at its end.
 * It is a class helper and not a component because the pill is a link, a Next link or plain text
 * depending on where it sits. Pass the display class (`inline-flex`, `flex`, ...) in `className`.
 */
export const pill = (tone: Tone, size: Size, className?: string) =>
  clsx("group items-center rounded-full font-semibold", tones[tone], sizes[size], className);

const chipSizes = {
  xl: "size-14 [&>svg]:size-6",
  lg: "size-11 [&>svg]:size-5",
  md: "size-10 [&>svg]:size-5",
  sm: "size-8 [&>svg]:size-4",
  xs: "size-7 [&>svg]:size-4",
};

/** The round arrow at the end of a pill. Inside a `group` it nudges right on hover. */
export function ArrowChip({
  size,
  tone = "chip",
  nudge = true,
}: {
  size: keyof typeof chipSizes;
  tone?: "chip" | "card";
  nudge?: boolean;
}) {
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        chipSizes[size],
        tone === "chip" ? "bg-chip text-on-chip" : "bg-card text-ink",
        nudge && "transition-transform",
        nudge && (size === "xs" ? "group-hover:translate-x-0.5" : "group-hover:translate-x-1"),
      )}
    >
      <ArrowRight aria-hidden />
    </span>
  );
}
