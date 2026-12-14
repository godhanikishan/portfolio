"use client";

import Image from "next/image";
import { useRef } from "react";
import { HEAD_TURN_ASPECT, HeadTurn } from "@/components/head-turn";
import { LocalTime } from "@/components/local-time";
import { ThemeToggle } from "@/components/theme-toggle";
import { label } from "@/components/ui/label";
import { ArrowChip, pill } from "@/components/ui/pill";
import { nav } from "@/content/nav";
import { cvRequestHref, profile } from "@/content/profile";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/media";
import { afterIntro } from "@/lib/intro";

const promises = ["Close to the design, pixel by pixel", "Accessible by default", "Fast on every screen"];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set(".js-reveal", { visibility: "visible" });

        // aria "none": the heading keeps its own label (the full name) once the letters are split.
        const name = SplitText.create(".hero-name", { type: "chars", mask: "chars", aria: "none" });
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
        // Behind the intro curtain the portrait and the card are already painted, and only slide into place:
        // fading them in from nothing would make the browser count the page's main content as arriving late.
        const fade = document.documentElement.classList.contains("intro") ? {} : { opacity: 0 };
        tl.from(name.chars, { yPercent: 105, duration: 1.1, stagger: 0.06 })
          .from(".hero-portrait", { yPercent: 12, duration: 1.2, ...fade }, 0.25)
          .from(".hero-card", { x: 40, duration: 1, ...fade }, 0.35)
          .from(".hero-fade", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.6);

        // The portrait and the name drift a little with the pointer, in opposite directions.
        const portraitX = gsap.quickTo(".hero-portrait-drift", "x", { duration: 0.8, ease: "power3.out" });
        const nameX = gsap.quickTo(".hero-name", "x", { duration: 0.8, ease: "power3.out" });
        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const offset = event.clientX / window.innerWidth - 0.5;
          portraitX(offset * 22);
          nameX(offset * -14);
        };
        window.addEventListener("pointermove", onMove);

        // On a first visit the hero waits for the intro curtain to lift.
        const stopWaiting = afterIntro(() => tl.play());
        return () => {
          stopWaiting();
          window.removeEventListener("pointermove", onMove);
        };
      });
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} aria-labelledby="hero-title" className="p-2 sm:p-3">
      <div className="hero-panel grid overflow-hidden rounded-[1.75rem] lg:min-h-[min(calc(100svh-1.5rem),max(60rem,62vw))] lg:grid-cols-[minmax(0,1fr)_minmax(21rem,27%)]">
        {/* Left: the name, with the portrait standing in front of it. */}
        <div
          data-head-zone
          className="@container relative flex min-h-[27rem] touch-pan-y flex-col p-6 text-on-accent sm:min-h-[34rem] sm:p-10 lg:min-h-0"
        >
          <div className="flex items-center justify-between gap-4">
            <a href="#top" className="hero-fade js-reveal inline-flex items-center gap-3">
              <span className="relative block size-11 overflow-hidden rounded-full border-2 border-on-accent bg-[var(--panel-to)]">
                <Image src="/avatar.webp" alt="" fill sizes="44px" className="object-cover object-top" />
              </span>
              <span className="text-xl font-semibold tracking-tight">Kishan</span>
            </a>
            {/* Phones and tablets: role and availability on the first screen. On desktop they are in the card. */}
            <p className={`${label} hero-fade js-reveal flex min-w-0 flex-col items-end gap-1 text-right lg:hidden`}>
              <span>{profile.role}</span>
              <span className="text-aqua">Remote or on-site</span>
            </p>
          </div>

          <div className="relative mt-6 lg:mt-8">
            <h1
              id="hero-title"
              aria-label={profile.name}
              className="hero-name js-reveal font-display whitespace-nowrap text-[36cqw] font-extrabold uppercase leading-[0.8] lg:text-[min(33cqw,58svh)]"
            >
              Kishan
            </h1>
          </div>

          {/* Set slightly below the panel edge, so no gap opens under the shoulders when the figure leans. */}
          <div className="hero-portrait js-reveal pointer-events-none absolute inset-x-0 -bottom-5 flex h-[58%] justify-center lg:left-[28%] lg:h-[min(80%,78cqw)]">
            <div className="hero-portrait-drift relative h-full shrink-0" style={{ aspectRatio: HEAD_TURN_ASPECT }}>
              <HeadTurn alt="Portrait of Kishan Godhani" />
            </div>
          </div>

          <div className="relative mt-auto hidden pt-10 short:pt-6 lg:block">
            <p className={`${label} hero-fade js-reveal flex items-center gap-3`}>
              <span className="h-px w-7 bg-on-accent" aria-hidden />
              {profile.role}
            </p>
            <div className="hero-fade js-reveal mt-5 flex items-center gap-8">
              <a href="#work" className={pill("paper", "lg", "inline-flex")}>
                View my work
                <ArrowChip size="lg" />
              </a>
              <a
                href="#contact"
                className="border-b-2 border-on-accent pb-0.5 text-lg font-semibold transition-opacity hover:opacity-80"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>

        {/* Right: who I am, and the résumé. */}
        <aside className="hero-card js-reveal m-2 flex flex-col rounded-[1.4rem] bg-card p-6 text-ink sm:m-3 sm:p-8">
          <nav aria-label="Sections" className="flex items-center justify-end gap-1">
            {/* Narrow cards drop one link (Experience); it is still in the header that appears on scroll. */}
            <ul className="flex items-center justify-end gap-x-4 text-[0.9rem] font-medium max-sm:[&>li:nth-child(3)]:hidden lg:max-[1599px]:[&>li:nth-child(3)]:hidden">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="inline-block py-2.5 underline-offset-4 hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <ThemeToggle />
          </nav>

          <p className="mt-10 text-[clamp(1.75rem,2.5vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] short:mt-6! short:text-[clamp(1.4rem,3.6svh,2rem)]! lg:mt-16">
            Hi, I&rsquo;m <span className="text-accent">Kishan</span>. I build{" "}
            <span className="text-accent">fast, accessible</span> product UI with React and Next.js.
          </p>

          <ul className={`${label} mt-8 space-y-3 text-muted short:mt-5 short:space-y-2 shorter:hidden`}>
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-3">
                <span className="h-px w-5 shrink-0 bg-accent" aria-hidden />
                {promise}
              </li>
            ))}
          </ul>

          <a href="#work" className={pill("chip", "md", "mt-8 inline-flex lg:hidden")}>
            View my work
            <ArrowChip size="md" tone="card" nudge={false} />
          </a>

          <div className="mt-10 short:pt-5! lg:mt-auto lg:pt-10">
            <p className={`${label} text-muted`}>CV</p>
            <div className="mt-4 rounded-2xl bg-card-soft p-5 short:mt-3 short:p-4">
              <p className="text-xl font-semibold tracking-tight">{profile.name}</p>
              <p className="mt-1 text-sm text-muted">{profile.role} · 5 years on the web, React since 2023</p>
              <a href={cvRequestHref} className={pill("ink", "md", "mt-5 flex short:mt-4")}>
                Request my CV
                <ArrowChip size="md" />
              </a>
            </div>
            <p className={`${label} mt-6 text-accent short:mt-4`}>{profile.availability}</p>
            <p className="mt-2 text-sm text-muted">
              {profile.based} <LocalTime />
            </p>
            <p className="mt-1 flex gap-5 text-sm font-medium shorter:hidden">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 underline underline-offset-4 lg:py-1"
              >
                LinkedIn
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 underline underline-offset-4 lg:py-1"
              >
                GitHub
              </a>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
