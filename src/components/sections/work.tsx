import Link from "next/link";
import { WorkStack } from "@/components/sections/work-stack";
import { label } from "@/components/ui/label";
import { ArrowChip, pill } from "@/components/ui/pill";
import { Words, words } from "@/components/words";
import { WorkVisual } from "@/components/work-visual";
import { caseStudies } from "@/content/profile";

const total = String(caseStudies.length).padStart(2, "0");

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="px-2 pb-24 sm:px-3 sm:pb-40">
      <WorkStack />
      <div className="flex flex-wrap items-end justify-between gap-6 px-3 pb-10 sm:px-7">
        <h2
          id="work-title"
          className="rw text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-none tracking-[-0.045em]"
        >
          <Words tokens={words("Selected work")} />
          <sup className={`${label} ml-2 align-super text-muted`}>({total})</sup>
        </h2>
        <p className="rv max-w-xs text-muted xl:text-right">
          Three things I built at Key AI. The pictures are mock-ups with made-up data.
        </p>
      </div>

      <ol className="space-y-3 lg:space-y-0">
        {caseStudies.map((study, index) => (
          <li
            key={study.slug}
            className="work-card max-lg:motion-safe:sticky max-lg:motion-safe:top-[var(--stick,auto)] lg:sticky lg:top-24 lg:pb-3"
          >
            <Link
              href={`/work/${study.slug}`}
              className="work-card-inner relative grid origin-top overflow-hidden rounded-[1.75rem] border border-line bg-card lg:min-h-[34rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              <div className="flex flex-col p-6 sm:p-10">
                <p className={`${label} flex items-center justify-between text-muted`}>
                  <span>
                    {String(index + 1).padStart(2, "0")} / {total}
                  </span>
                  <span>{study.kind}</span>
                </p>
                <h3 className="mt-10 text-[clamp(2rem,4vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.045em] lg:mt-auto">
                  {study.title}
                </h3>
                <p className={`${label} mt-3 text-muted max-sm:hidden`}>{study.tagline}</p>
                <p className="mt-6 max-w-md text-muted">{study.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech used">
                  {study.stack.map((tech) => (
                    <li key={tech} className="rounded-full border border-line px-3 py-1 text-xs font-medium">
                      {tech}
                    </li>
                  ))}
                </ul>
                <p className={pill("ink", "sm", "mt-8 inline-flex self-start")}>
                  Read the case study
                  <ArrowChip size="sm" nudge={false} />
                </p>
              </div>
              <WorkVisual
                slug={study.slug}
                cursorLabel="View case"
                className="order-first min-h-72 lg:order-none lg:m-3 lg:rounded-[1.25rem]"
              />
              <span className="work-card-dim pointer-events-none absolute inset-0 bg-bg opacity-0" aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
