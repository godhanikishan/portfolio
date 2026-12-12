"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { BELOW_DESKTOP, DESKTOP, MOTION_OK } from "@/lib/media";
import { stickOffset } from "@/lib/motion-math";

type Look = { scale: number; rotate?: number; dim: number };

/** Shrinks and dims a card while the next one slides over it. */
function recede(card: HTMLElement, { scale, rotate = 0, dim }: Look, scrollTrigger: ScrollTrigger.Vars) {
  gsap.to(card.querySelector(".work-card-inner"), { scale, rotate, ease: "none", scrollTrigger });
  gsap.to(card.querySelector(".work-card-dim"), { opacity: dim, ease: "none", scrollTrigger: { ...scrollTrigger } });
}

function desktopStack(cards: HTMLElement[]) {
  cards.slice(0, -1).forEach((card, index) => {
    recede(
      card,
      { scale: 0.93, dim: 0.55 },
      { trigger: cards[index + 1], start: "top 60%", end: "top 96px", scrub: true },
    );
  });
}

function phoneStack(cards: HTMLElement[]) {
  const stickAt = (card: HTMLElement) => stickOffset(card.offsetHeight, window.innerHeight);
  const place = () => cards.forEach((card) => card.style.setProperty("--stick", `${stickAt(card)}px`));
  place();
  // Card heights change with the screen: place them again before every re-measure.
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
    recede(
      card,
      { scale: 0.88, rotate: index % 2 ? 2 : -2, dim: 0.6 },
      { trigger: next, start: "top 85%", end: () => `top ${stickAt(next)}px`, scrub: 0.3, invalidateOnRefresh: true },
    );
  });

  return () => {
    ScrollTrigger.removeEventListener("refreshInit", place);
    cards.forEach((card) => card.style.removeProperty("--stick"));
  };
}

/**
 * Renders nothing. With motion allowed it makes the case study cards stack: as the next card slides
 * over, the one below shrinks and dims. Kept apart from the section so the section itself, and all
 * its text, can stay a server component.
 */
export function WorkStack() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    const cards = gsap.utils.toArray<HTMLElement>("#work .work-card");
    mm.add(`${DESKTOP} and ${MOTION_OK}`, () => desktopStack(cards));
    mm.add(`${BELOW_DESKTOP} and ${MOTION_OK}`, () => phoneStack(cards));
  });
  return null;
}
