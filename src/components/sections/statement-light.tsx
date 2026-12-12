"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/media";

/**
 * Renders nothing. With motion allowed, the statement lights up word by word as it scrolls through
 * the screen. The dim state still meets 3:1 contrast for large text in both themes; the teal words
 * need a little more to get there.
 */
export function StatementLight() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        "#about .st-token",
        { opacity: (_index: number, token: Element) => (token.classList.contains("text-accent") ? 0.7 : 0.5) },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.5,
          scrollTrigger: { trigger: "#about .statement-text", start: "top 80%", end: "bottom 70%", scrub: 0.6 },
        },
      );
    });
  });
  return null;
}
