"use client";

import clsx from "clsx";
import { useRef } from "react";
import { skills } from "@/content/profile";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/media";
import { marqueeRate } from "@/lib/motion-math";

const rows = [
  [...skills.core, ...skills.state],
  [...skills.craft, ...skills.tools],
];

function Row({ items, reverse }: { items: string[]; reverse: boolean }) {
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

/** Two rows of skills running in opposite directions. CSS moves them; scrolling fast speeds them up. */
export function SkillsMarquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tracks = gsap.utils.toArray<HTMLElement>(".marquee-track");
        const speed = { rate: 1 };
        const easeTo = gsap.quickTo(speed, "rate", { duration: 0.5, ease: "power2.out" });
        const apply = () => {
          for (const track of tracks) {
            for (const animation of track.getAnimations()) animation.updatePlaybackRate(speed.rate);
          }
        };
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => easeTo(marqueeRate(self.getVelocity())),
          onToggle: (self) => (self.isActive ? gsap.ticker.add(apply) : gsap.ticker.remove(apply)),
        });
        // Velocity is only reported while scrolling: ease back to normal speed when it stops.
        const rest = () => easeTo(1);
        ScrollTrigger.addEventListener("scrollEnd", rest);
        return () => {
          ScrollTrigger.removeEventListener("scrollEnd", rest);
          gsap.ticker.remove(apply);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} role="group" aria-label="Skills" className="rv mt-16 space-y-3">
      {rows.map((items, index) => (
        <Row key={index} items={items} reverse={index % 2 === 1} />
      ))}
    </div>
  );
}
