"use client";

import clsx from "clsx";
import { Monitor, Smartphone } from "lucide-react";
import { useState } from "react";

const clients = [
  { id: "gmail", label: "Gmail" },
  { id: "outlook", label: "Outlook" },
  { id: "dark", label: "Dark mode" },
] as const;

type Client = (typeof clients)[number]["id"];

const segment = "inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 transition-colors sm:py-1.5";

/**
 * One made-up email, shown the way three clients treat it. Outlook swaps the
 * web font for Arial; dark mode flips the colors. The layout and shapes hold.
 */
export function EmailPreview() {
  const [client, setClient] = useState<Client>("gmail");
  const [narrow, setNarrow] = useState(false);

  const outlook = client === "outlook";
  const dark = client === "dark";

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Email client"
          className="flex rounded-full bg-card-soft p-1 text-sm font-semibold"
        >
          {clients.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={client === option.id}
              onClick={() => setClient(option.id)}
              className={clsx(segment, client === option.id && "bg-card shadow-sm")}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Width" className="flex rounded-full bg-card-soft p-1 text-sm font-semibold">
          {[false, true].map((option) => (
            <button
              key={String(option)}
              type="button"
              aria-pressed={narrow === option}
              onClick={() => setNarrow(option)}
              className={clsx(segment, narrow === option && "bg-card shadow-sm")}
            >
              {option ? <Smartphone className="size-4" aria-hidden /> : <Monitor className="size-4" aria-hidden />}
              {option ? "Phone" : "Desktop"}
            </button>
          ))}
        </div>
      </div>

      <div
        className={clsx(
          "flex flex-1 justify-center rounded-2xl p-4 transition-colors",
          dark ? "bg-[#1b1b1b]" : "bg-[#e9edf0]",
        )}
      >
        <div
          className={clsx(
            "w-full p-6 transition-all duration-300",
            narrow ? "max-w-[15rem]" : "max-w-md",
            dark ? "bg-[#2a2a2a] text-[#f2f2f2]" : "bg-white text-[#10131f]",
            "rounded-2xl",
            outlook && "font-[Arial,sans-serif]",
          )}
        >
          <p className="text-xs font-semibold uppercase tracking-widest opacity-60">Acme Community</p>
          <p className="mt-4 text-xl font-bold leading-tight">You are in. See you on Friday.</p>
          <p className="mt-3 text-sm leading-relaxed opacity-75">
            Your seat for the Design Systems meetup is confirmed. Add it to your calendar so you do not miss it.
          </p>
          <span
            className={clsx(
              "mt-5 inline-block rounded-lg px-5 py-2.5 text-sm font-semibold",
              // Dark text on the lighter teal: white on it would fall under the contrast the caption promises.
              dark ? "bg-[#2aa3b5] text-[#10131f]" : "bg-[#116a7b] text-white",
            )}
          >
            Add to calendar
          </span>
          <p className="mt-6 border-t border-current/15 pt-4 text-xs opacity-75">
            You got this email because you registered for an event.
          </p>
        </div>
      </div>

      <p className="text-sm text-muted" aria-live="polite">
        {outlook
          ? "Outlook swaps the web font for Arial. The layout, the corners and the button stay the same."
          : dark
            ? "Dark mode flips the colors. The button and text keep their contrast."
            : "Gmail, the baseline: one column, one button, nothing mail apps strip."}
      </p>
    </div>
  );
}
