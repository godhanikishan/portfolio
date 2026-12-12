"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { BELOW_DESKTOP, MOTION_OK } from "@/lib/media";

/** The name and the portrait drift apart as the hero scrolls away. */
function heroScene() {
  const scrollTrigger = { trigger: "#top", start: "top top", end: "+=460", scrub: 0.3 };
  gsap.to(".hero-name", { yPercent: 46, scale: 1.12, transformOrigin: "50% 0%", ease: "none", scrollTrigger });
  gsap.to(".hero-portrait-drift", {
    yPercent: 14,
    scale: 1.08,
    transformOrigin: "50% 100%",
    ease: "none",
    scrollTrigger: { ...scrollTrigger },
  });
}

/** Each demo card tilts up into place, from alternating sides. */
function demoScene() {
  gsap.utils.toArray<HTMLElement>(".scene-tilt").forEach((card, index) => {
    gsap.from(card, {
      y: 90,
      scale: 0.9,
      rotate: index % 2 ? 4 : -4,
      transformOrigin: "50% 0%",
      ease: "none",
      // The wrapper around the card does not move, so it gives a steady position to measure.
      scrollTrigger: { trigger: card.parentElement, start: "top 100%", end: "top 55%", scrub: 0.5 },
    });
  });
}

/** The closing panel grows to full size. */
function contactScene() {
  gsap.from("#contact .hero-panel", {
    scale: 0.8,
    y: 80,
    borderRadius: "4rem",
    ease: "none",
    scrollTrigger: { trigger: "#contact", start: "top 100%", end: "top 35%", scrub: 0.5 },
  });
}

/**
 * Renders nothing. Phones and tablets have no pointer to play with, so there the scroll itself drives
 * the home page. The case study cards have their own effect in `sections/work-stack.tsx`.
 */
export function ScrollScenes() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`${BELOW_DESKTOP} and ${MOTION_OK}`, () => {
      heroScene();
      demoScene();
      contactScene();
    });
  });
  return null;
}
