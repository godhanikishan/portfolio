import clsx from "clsx";
import type { ReactNode } from "react";
import { label } from "@/components/ui/label";

/** The small line and caption above a section's heading. */
export function Eyebrow({ id, onPanel = false, children }: { id?: string; onPanel?: boolean; children: ReactNode }) {
  return (
    <p id={id} className={clsx(label, "rv flex items-center gap-3", onPanel ? "opacity-80" : "text-muted")}>
      <span className={clsx("h-px w-7", onPanel ? "bg-on-accent" : "bg-accent")} aria-hidden />
      {children}
    </p>
  );
}
