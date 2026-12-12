"use client";

import { useRef } from "react";
import { label as mono } from "@/components/ui/label";
import { profile } from "@/content/profile";
import { INTRO_DONE_EVENT } from "@/lib/intro";
import { gsap, useGSAP } from "@/lib/gsap";
import { twoDigits } from "@/lib/format";

/** The three beats of the statement further down the page: dream, obsess, build. */
const BEATS = ["Dream", "Obsess", "Build"];
const total = twoDigits(BEATS.length);

/** First-visit curtain: three words roll through a mask while a counter runs to 100, then it lifts. */
export function IntroLoader() {
  const root = useRef<HTMLDivElement>(null);
  // Counts effect runs. React runs effects twice in development, and the first run's font promise can settle
  // before it is replaced, so every step checks that its run is still the current one.
  const runs = useRef(0);

  useGSAP(
    () => {
      const html = document.documentElement;
      const overlay = root.current;
      if (!overlay || !html.classList.contains("intro")) return;

      const run = ++runs.current;
      window.scrollTo(0, 0);
      gsap.set(overlay, { display: "flex" });

      const words = gsap.utils.toArray<HTMLElement>(".intro-word");
      // Nothing behind the curtain can be tabbed to or read out while it is down.
      const main = document.querySelector("main");
      main?.setAttribute("inert", "");
      const count = overlay.querySelector(".intro-count");
      const index = overlay.querySelector(".intro-index");
      const bar = overlay.querySelector<HTMLElement>(".intro-bar");
      const state = { progress: 0 };
      let beat = -1;

      gsap.set(words, { yPercent: 110, visibility: "visible" });
      gsap.to(".intro-glow", { xPercent: 18, yPercent: -12, duration: 3, ease: "sine.inOut" });

      /** Rolls the current word and its line up out of the mask, and the next ones in from below. */
      const show = (next: number) => {
        const swap = { duration: 0.32, ease: "power3.inOut", overwrite: true };
        if (beat < 0) {
          // The first word is simply there, so it can be read from the first frame.
          gsap.set(words[next], { yPercent: 0 });
        } else {
          gsap.to(words[beat], { yPercent: -110, ...swap });
          gsap.fromTo(words[next], { yPercent: 110 }, { yPercent: 0, ...swap });
        }
        if (index) index.textContent = twoDigits(next + 1);
        beat = next;
      };

      const stale = () => run !== runs.current;

      const render = () => {
        if (stale()) return;
        const p = state.progress;
        if (count) count.textContent = String(Math.round(p * 100)).padStart(3, "0");
        if (bar) bar.style.transform = "scaleX(" + p + ")";
        const next = Math.min(BEATS.length - 1, Math.floor(p * BEATS.length));
        if (next !== beat) show(next);
      };
      render();

      let lifted = false;
      const skipEvents = ["pointerdown", "keydown", "wheel", "touchstart"] as const;

      const lift = () => {
        if (stale() || lifted) return;
        lifted = true;
        skipEvents.forEach((type) => window.removeEventListener(type, skip));
        gsap
          .timeline()
          .to(".intro-fade", { yPercent: -30, opacity: 0, duration: 0.45, ease: "power3.in", stagger: 0.03 })
          .to(overlay, { yPercent: -100, duration: 0.75, ease: "expo.inOut" }, 0.2)
          .add(() => {
            try {
              window.sessionStorage.setItem("intro", "1");
            } catch {
              // Storage can be blocked: the intro simply plays again next time.
            }
            html.classList.remove("intro");
            main?.removeAttribute("inert");
            window.dispatchEvent(new Event(INTRO_DONE_EVENT));
          }, 0.45)
          .set(overlay, { display: "none" });
      };

      /** Any click, key press or scroll ends the intro straight away. */
      function skip() {
        if (stale() || lifted) return;
        gsap.killTweensOf(state);
        state.progress = 1;
        render();
        lift();
      }
      skipEvents.forEach((type) => window.addEventListener(type, skip, { passive: true }));

      // Run most of the way on a timer, and finish once the fonts are in (or after 4 s, whichever is first).
      gsap.to(state, { progress: 0.82, duration: 1, ease: "none", onUpdate: render });
      const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
      const timeout = new Promise((resolve) => setTimeout(resolve, 4000));
      Promise.race([fonts, timeout]).then(() => {
        if (stale() || lifted) return;
        gsap.to(state, {
          progress: 1,
          duration: 0.45,
          delay: 1,
          ease: "power2.inOut",
          overwrite: "auto",
          onUpdate: render,
          onComplete: () => gsap.delayedCall(0.2, lift),
        });
      });

      return () => {
        skipEvents.forEach((type) => window.removeEventListener(type, skip));
        main?.removeAttribute("inert");
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden
      className="intro-overlay fixed inset-0 z-[200] flex-col justify-between overflow-hidden rounded-b-[3rem] bg-[linear-gradient(160deg,var(--panel-from),var(--panel-to))] p-6 text-footer-ink sm:p-10"
    >
      <div className="intro-glow pointer-events-none absolute -left-[20%] top-[10%] size-[70vmax] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent-glow)_45%,transparent),transparent)]" />

      <div className={"intro-fade relative flex items-center justify-between " + mono}>
        <p className="flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-aqua-bright" />
          Kishan Godhani
        </p>
        <p>
          <span className="intro-index">01</span> / {total}
        </p>
      </div>

      <div className="intro-fade relative">
        <p className="relative h-[0.8em] overflow-hidden font-display text-[min(27vw,44svh)] font-extrabold uppercase leading-[0.8]">
          {BEATS.map((word) => (
            <span key={word} className="intro-word absolute inset-x-0 top-0 whitespace-nowrap">
              {word}
              <span className="text-aqua-bright">.</span>
            </span>
          ))}
        </p>
        {/* One line that stays put, so there is time to read it while the words roll. */}
        <p className="mt-4 text-lg text-white/80 sm:text-2xl">Frontend Developer · React &amp; Next.js</p>
      </div>

      <div className="intro-fade relative">
        <div className="flex items-end justify-between">
          <p className={mono + " pb-2 text-white/70"}>{profile.location}</p>
          <p className="intro-count font-display text-[min(22vw,9rem)] font-extrabold leading-[0.8] tabular-nums">
            000
          </p>
        </div>
        <div className="mt-5 h-px w-full bg-white/20">
          <div className="intro-bar h-px origin-left scale-x-0 bg-aqua-bright" />
        </div>
      </div>
    </div>
  );
}
