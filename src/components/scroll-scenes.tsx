"use client";

import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Renders nothing. Scroll effects for the home page that no single section owns.
 * Phones have no pointer to play with, so there the scroll itself drives the page: the hero comes
 * apart, the demos tilt up into place and the closing panel grows to full size. The skills rows speed
 * up with the scroll on every screen.
 */
export function ScrollScenes() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
      const hero = { trigger: "#top", start: "top top", end: "+=460", scrub: 0.3 };
      gsap.to(".hero-name", {
        yPercent: 46,
        scale: 1.12,
        transformOrigin: "50% 0%",
        ease: "none",
        scrollTrigger: hero,
      });
      gsap.to(".hero-portrait-drift", {
        yPercent: 14,
        scale: 1.08,
        transformOrigin: "50% 100%",
        ease: "none",
        scrollTrigger: { ...hero },
      });

      gsap.utils.toArray<HTMLElement>(".scene-tilt").forEach((card, index) => {
        gsap.from(card, {
          y: 90,
          scale: 0.9,
          rotate: index % 2 ? 4 : -4,
          transformOrigin: "50% 0%",
          ease: "none",
          scrollTrigger: { trigger: card.parentElement, start: "top 100%", end: "top 55%", scrub: 0.5 },
        });
      });

      gsap.from("#contact .hero-panel", {
        scale: 0.8,
        y: 80,
        borderRadius: "4rem",
        ease: "none",
        scrollTrigger: { trigger: "#contact", start: "top 100%", end: "top 35%", scrub: 0.5 },
      });
    });

    mm.add(MOTION_OK, () => {
      const tracks = gsap.utils.toArray<HTMLElement>(".marquee-track");
      const speed = { value: 1 };
      const settle = gsap.quickTo(speed, "value", { duration: 0.5, ease: "power2.out" });
      const apply = () =>
        tracks.forEach((track) => track.getAnimations().forEach((run) => run.updatePlaybackRate(speed.value)));
      const trigger = ScrollTrigger.create({
        trigger: ".marquee",
        start: "top bottom",
        end: "bottom+=80 top",
        onUpdate: (self) => settle(1 + Math.min(9, Math.abs(self.getVelocity()) / 260)),
        onToggle: (self) => (self.isActive ? gsap.ticker.add(apply) : gsap.ticker.remove(apply)),
      });
      // The velocity is only reported while scrolling: ease back to normal speed when it stops.
      const rest = () => settle(1);
      ScrollTrigger.addEventListener("scrollEnd", rest);
      return () => {
        ScrollTrigger.removeEventListener("scrollEnd", rest);
        gsap.ticker.remove(apply);
        trigger.kill();
      };
    });
  });
  return null;
}
