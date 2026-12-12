"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { label } from "@/components/ui/label";
import { Words, words } from "@/components/words";
import { education, experience, skills } from "@/content/profile";

// The name and the line under it glide right together on the active row.
const glide = "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const shifted = "translate-x-3 sm:translate-x-5";

const marqueeRows = [
  [...skills.core, ...skills.state],
  [...skills.craft, ...skills.tools],
];

function Marquee({ items, reverse }: { items: string[]; reverse?: boolean }) {
  // The list is rendered twice so the loop has no seam; the copy is hidden from screen readers.
  return (
    <div className="marquee overflow-hidden">
      <div className={clsx("marquee-track", reverse && "reverse")}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy} className="flex shrink-0 gap-3 pr-3">
            {items.map((item) => (
              <li
                key={item}
                className="whitespace-nowrap rounded-full border border-line bg-card px-5 py-2.5 text-lg font-medium sm:text-xl"
              >
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Highlights({ items, dash }: { items: string[]; dash: string }) {
  return (
    <>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className={clsx("h-px w-4 shrink-0 bg-accent", dash)} aria-hidden />
          {item}
        </li>
      ))}
    </>
  );
}

/**
 * Each job is a button that shows its details: under the row on small screens, in the side card on
 * wide ones. Pointing at a row, focusing it or pressing it selects it, and one job is always open.
 */
export function Experience() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const highlight = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // One dark panel sits behind the active row and slides to the next one. It is placed by measuring
  // the row, so it follows when rows change height (the details open under a row on small screens).
  useEffect(() => {
    const place = () => {
      const tab = tabs.current[active];
      if (!tab || !highlight.current || !list.current) return;
      highlight.current.style.transform = `translateY(${tab.offsetTop}px)`;
      highlight.current.style.height = `${tab.offsetHeight}px`;
      list.current.dataset.ready = "true";
    };
    place();
    const observer = new ResizeObserver(place);
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, [active]);

  return (
    <section id="experience" aria-labelledby="experience-title" className="pb-24 sm:pb-40">
      <div className="px-5 sm:px-10">
        <p className={`${label} rv flex items-center gap-3 text-muted`}>
          <span className="h-px w-7 bg-accent" aria-hidden />
          Experience
        </p>
        <h2
          id="experience-title"
          className="rw mt-6 max-w-[16ch] text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-none tracking-[-0.045em]"
        >
          <Words tokens={[...words("Five years,"), ...words("three teams.", true)]} />
        </h2>
      </div>

      <div className="mt-12 grid gap-3 px-2 sm:px-3 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div ref={list} data-ready="false" className="rv group/list relative">
          <div
            ref={highlight}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 rounded-2xl bg-ink opacity-0 transition-[transform,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[ready=true]/list:opacity-100 motion-reduce:transition-none"
          />
          {experience.map((item, index) => {
            const isActive = index === active;
            return (
              <div key={item.company}>
                <button
                  ref={(element) => {
                    tabs.current[index] = element;
                  }}
                  type="button"
                  id={`job-${index}`}
                  aria-expanded={isActive}
                  // The details under a row only exist while it is open.
                  aria-controls={isActive ? `job-details-${index} job-panel-${index}` : `job-panel-${index}`}
                  onClick={() => setActive(index)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setActive(index);
                  }}
                  onFocus={() => setActive(index)}
                  className={clsx(
                    "relative grid w-full grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-2 rounded-2xl px-3 py-6 text-left transition-colors duration-500 ease-out motion-reduce:transition-none sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-x-7 sm:px-7",
                    // Until the sliding panel has been placed, the active row carries the dark background itself.
                    isActive && "text-bg group-data-[ready=false]/list:bg-ink",
                  )}
                >
                  <span className={`${label} opacity-60`}>{String(index + 1).padStart(2, "0")}</span>
                  <span
                    className={clsx(
                      "text-[clamp(1.75rem,4vw,2.9rem)] lg:text-[clamp(1.75rem,3.1vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.045em]",
                      glide,
                      isActive && shifted,
                    )}
                  >
                    {item.company}
                  </span>
                  <span className={`${label} col-start-2 opacity-60 sm:col-start-3 sm:text-right`}>{item.period}</span>
                  <span className={clsx("col-start-2 opacity-75", glide, isActive && shifted)}>
                    {item.role} · {item.summary}
                  </span>
                </button>
                {/* Small screens: the details open right under the chosen row. */}
                {isActive ? (
                  <ul
                    id={`job-details-${index}`}
                    aria-labelledby={`job-${index}`}
                    className="space-y-2 px-3 pb-6 pt-4 text-muted lg:hidden"
                  >
                    <Highlights items={item.highlights} dash="mt-2.5" />
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* All three panels share one grid cell, so the card keeps the height of the tallest and the page does not jump. */}
        <div className="rv hidden rounded-[1.75rem] bg-card p-8 lg:grid">
          {experience.map((job, index) => (
            <div
              key={job.company}
              role="group"
              id={`job-panel-${index}`}
              aria-labelledby={`job-${index}`}
              className={clsx(
                "col-start-1 row-start-1 transition-[opacity,transform,visibility] duration-500 ease-out motion-reduce:transition-none",
                // The outgoing panel fades and sinks; the incoming one waits a beat, then rises into place.
                index === active ? "translate-y-0 opacity-100 delay-150" : "invisible translate-y-4 opacity-0",
              )}
            >
              <p className={`${label} text-muted`}>
                {job.role} · {job.location}
              </p>
              <ul className="mt-6 space-y-3">
                <Highlights items={job.highlights} dash="mt-3" />
              </ul>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tech used">
                {job.stack.map((tech) => (
                  <li key={tech} className="rounded-full border border-line px-3 py-1 text-xs font-medium">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Same columns as the job rows, so the degree and its years line up with the jobs above. */}
      <div className="mt-12 px-2 sm:px-3">
        <div className="rv grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-2 border-t border-line px-3 pt-8 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-x-7 sm:px-7">
          <h3 className={`${label} col-span-2 text-muted sm:col-span-3`}>Education</h3>
          <p className="col-start-2 text-xl font-semibold tracking-[-0.03em] sm:text-2xl">{education.degree}</p>
          <p className={`${label} col-start-2 text-muted sm:col-start-3 sm:text-right`}>{education.period}</p>
          <p className="col-start-2 text-muted">{education.school}</p>
        </div>
      </div>

      <div role="group" aria-label="Skills" className="rv mt-16 space-y-3">
        <Marquee items={marqueeRows[0]} />
        <Marquee items={marqueeRows[1]} reverse />
      </div>
    </section>
  );
}
