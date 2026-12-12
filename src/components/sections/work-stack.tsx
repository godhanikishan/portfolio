"use client";

import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Room kept above a stacked card on phones, so the fixed header does not cover its top edge. */
const PHONE_TOP = 76;

/**
 * Renders nothing. With motion allowed it makes the case study cards stack: as the next card slides
 * over, the one below shrinks and dims. Kept apart from the section so the section itself, and all
 * its text, can stay a server component.
 */
export function WorkStack() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    const cards = gsap.utils.toArray<HTMLElement>("#work .work-card");

    mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) return;
        const scrollTrigger = { trigger: next, start: "top 60%", end: "top 96px", scrub: true };
        gsap.to(card.querySelector(".work-card-inner"), { scale: 0.93, ease: "none", scrollTrigger });
        gsap.to(card.querySelector(".work-card-dim"), {
          opacity: 0.55,
          ease: "none",
          scrollTrigger: { ...scrollTrigger },
        });
      });
    });

    mm.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
      // On a phone a card can be taller than the screen. A negative sticky offset lets it scroll until
      // its last line is visible before it sticks, so nothing is covered before it can be read.
      const stickAt = (card: HTMLElement) => Math.min(PHONE_TOP, window.innerHeight - card.offsetHeight - 12);
      const place = () => cards.forEach((card) => card.style.setProperty("--stick", `${stickAt(card)}px`));
      place();
      ScrollTrigger.addEventListener("refreshInit", place);

      cards.forEach((card, index) => {
        // The picture opens up as its card comes in.
        gsap.from(card.querySelector(".work-visual > *"), {
          scale: 0.72,
          y: 70,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top 95%", end: "top 25%", scrub: 0.5 },
        });

        const next = cards[index + 1];
        if (!next) return;
        const scrollTrigger = {
          trigger: next,
          start: "top 85%",
          end: () => `top ${stickAt(next)}px`,
          scrub: 0.3,
          invalidateOnRefresh: true,
        };
        gsap.to(card.querySelector(".work-card-inner"), {
          scale: 0.88,
          rotate: index % 2 ? 2 : -2,
          transformOrigin: "50% 60%",
          ease: "none",
          scrollTrigger,
        });
        gsap.to(card.querySelector(".work-card-dim"), {
          opacity: 0.6,
          ease: "none",
          scrollTrigger: { ...scrollTrigger },
        });
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", place);
        cards.forEach((card) => card.style.removeProperty("--stick"));
      };
    });
  });
  return null;
}
