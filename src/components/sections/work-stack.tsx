"use client";

import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Renders nothing. On wide screens with motion allowed it makes the case study cards stack:
 * as the next card slides over, the one below shrinks and dims. Kept apart from the section
 * so the section itself, and all its text, can stay a server component.
 */
export function WorkStack() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("#work .work-card");
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) return;
        const scrollTrigger = { trigger: next, start: "top 60%", end: "top 96px", scrub: true };
        gsap.to(card.querySelector(".work-card-inner"), { scale: 0.93, ease: "none", scrollTrigger });
        gsap.to(card.querySelector(".work-card-dim"), { opacity: 0.55, ease: "none", scrollTrigger: { ...scrollTrigger } });
      });
    });
  });
  return null;
}
