"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { FINE_POINTER, MOTION_OK } from "@/lib/media";
import { letterWeights, REST_WEIGHT } from "@/lib/motion-math";

const LETTERS = "Kishan".split("");

/**
 * The name, as wide as the footer. Letters rise in on scroll; with a mouse, the letters under the
 * pointer grow bold while the others thin out. On touch screens a slow wave does the same by itself
 * while the word is on screen, and a finger takes it over.
 */
export function FooterWord() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const box = root.current;
      const inner = box?.querySelector<HTMLElement>(".fw-inner");
      if (!box || !inner) return;
      const letters = gsap.utils.toArray<HTMLElement>(".fw-letter");
      let centers: number[] = [];

      // Size the word so it spans the footer, and note where each letter sits (0 to 1).
      const fit = () => {
        letters.forEach((letter) => (letter.style.fontWeight = String(REST_WEIGHT)));
        inner.style.fontSize = "100px";
        const natural = inner.getBoundingClientRect().width;
        if (!natural) return;
        inner.style.fontSize = `${(100 * box.clientWidth * 0.97) / natural}px`;
        const rect = inner.getBoundingClientRect();
        centers = letters.map((letter) => {
          const r = letter.getBoundingClientRect();
          return (r.left + r.width / 2 - rect.left) / rect.width;
        });
      };
      fit();
      document.fonts?.ready.then(fit);
      const resizeObserver = new ResizeObserver(fit);
      resizeObserver.observe(box);

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".fw-rise", {
          yPercent: 108,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: box, start: "top 95%", toggleActions: "play none none reverse" },
        });

        const touch = !window.matchMedia(FINE_POINTER).matches;
        let onScreen = false;
        const view = new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
        });
        view.observe(box);
        const weights = letters.map(() => REST_WEIGHT);
        let pointer = 0.5;
        let pull = 0;
        let inside = false;

        const onMove = (event: PointerEvent) => {
          const rect = inner.getBoundingClientRect();
          inside = event.clientY >= rect.top && event.clientY <= rect.bottom;
          pointer = gsap.utils.clamp(0, 1, (event.clientX - rect.left) / rect.width);
        };
        const onLeave = () => {
          inside = false;
        };
        const tick = (time: number) => {
          if (!onScreen) return;
          if (touch && !inside) pointer = 0.5 - 0.55 * Math.cos(time * 1.1);
          pull += ((inside || touch ? 1 : 0) - pull) * 0.09;
          if (pull < 0.002 && !inside && !touch) return;
          const targets = letterWeights(centers, pointer, pull);
          letters.forEach((letter, index) => {
            weights[index] += (targets[index] - weights[index]) * 0.14;
            letter.style.fontWeight = weights[index].toFixed(0);
          });
        };

        box.addEventListener("pointermove", onMove);
        box.addEventListener("pointerleave", onLeave);
        box.addEventListener("pointercancel", onLeave);
        gsap.ticker.add(tick);
        return () => {
          box.removeEventListener("pointermove", onMove);
          box.removeEventListener("pointerleave", onLeave);
          box.removeEventListener("pointercancel", onLeave);
          view.disconnect();
          gsap.ticker.remove(tick);
        };
      });

      return () => resizeObserver.disconnect();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="overflow-hidden whitespace-nowrap leading-[0.82] tracking-[-0.06em]">
      <span className="fw-inner inline-block">
        {LETTERS.map((letter, index) => (
          <span key={index} className="inline-block overflow-hidden pb-[0.06em]">
            <span className="fw-rise inline-block">
              <span className="fw-letter font-medium">{letter}</span>
            </span>
          </span>
        ))}
      </span>
    </div>
  );
}
