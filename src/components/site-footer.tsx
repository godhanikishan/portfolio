import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FooterWord } from "@/components/footer-word";
import { LocalTime } from "@/components/local-time";
import { label } from "@/components/ui/label";
import { ArrowChip, pill } from "@/components/ui/pill";
import { Words, words } from "@/components/words";
import { profile } from "@/content/profile";

const closing = [...words("Hiring a frontend developer? It starts with"), ...words("one short email.", true)];

const columns = [
  {
    title: "Site",
    links: [
      { label: "Work", href: "/#work" },
      { label: "Playground", href: "/#playground" },
      { label: "Experience", href: "/#experience" },
    ],
  },
  {
    title: "Profiles",
    links: [
      { label: "LinkedIn", href: profile.links.linkedin, external: true },
      { label: "GitHub", href: profile.links.github, external: true },
    ],
  },
];

export function SiteFooter() {
  return (
    <div id="end">
      {/* Closing call to action */}
      <section id="contact" aria-labelledby="contact-title" className="p-2 sm:p-3">
        <div className="hero-panel rounded-[1.75rem] px-6 py-16 text-on-accent sm:px-10 sm:py-24">
          <p className={`${label} rv flex items-center gap-3 opacity-80`}>
            <span className="h-px w-7 bg-on-accent" aria-hidden />
            Get in touch
          </p>
          <h2
            id="contact-title"
            className="rw mt-8 max-w-[16ch] text-[clamp(2.5rem,7vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] [&_.text-accent]:text-aqua"
          >
            <Words tokens={closing} />
          </h2>
          <div className="rv mt-12 flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${profile.email}`}
              data-cursor="Say hello"
              className={pill("paper", "lg", "inline-flex")}
            >
              Email me
              <ArrowChip size="lg" />
            </a>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Your CV, please")}`}
              className="border-b-2 border-on-accent py-1 text-lg font-semibold transition-opacity hover:opacity-80"
            >
              Request my CV
            </a>
          </div>
        </div>
      </section>

      {/* Footer: always dark, in both themes */}
      <footer className="mx-2 mb-2 overflow-hidden rounded-[1.75rem] bg-footer px-6 pb-6 pt-14 text-footer-ink sm:mx-3 sm:mb-3 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className={`${label} text-white/55`}>Say hello</p>
            <a
              href={`mailto:${profile.email}`}
              data-cursor="Write"
              className="group mt-2 inline-flex max-w-full items-center gap-3 py-2 text-[clamp(1rem,4.6vw,4rem)] font-semibold sm:gap-4 leading-tight tracking-[-0.04em] transition-colors hover:text-aqua-bright"
            >
              <span className="whitespace-nowrap underline decoration-transparent decoration-2 underline-offset-[0.18em] transition-colors group-hover:decoration-current">
                {profile.email}
              </span>
              <span className="inline-flex size-[0.85em] shrink-0 items-center justify-center rounded-full bg-chip text-on-chip transition-transform group-hover:translate-x-1 max-sm:hidden">
                <ArrowRight className="size-[0.42em]" aria-hidden />
              </span>
            </a>
            <p className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 font-medium">
              <span className="inline-flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-live-bright" aria-hidden />
                {profile.availability}
              </span>
              <span className="text-white/55">
                {profile.based} <LocalTime />
              </span>
            </p>
          </div>

          <div className="flex gap-16">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className={`${label} text-white/55`}>{column.title}</p>
                <ul className="mt-2 font-medium">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {"external" in link ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 py-2 underline-offset-4 hover:underline"
                        >
                          {link.label}
                          <ArrowUpRight className="size-4" aria-hidden />
                        </a>
                      ) : (
                        <Link href={link.href} className="inline-block py-2 underline-offset-4 hover:underline">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 font-sans">
          <FooterWord />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm text-white/55">
          <p>
            Designed and built by {profile.name}. {profile.role}.
          </p>
          <a href="#top" className="inline-flex items-center gap-1 py-2.5 underline-offset-4 hover:underline">
            Back to top
            <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
      </footer>
    </div>
  );
}
