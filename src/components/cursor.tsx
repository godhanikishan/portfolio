"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { FINE_POINTER, MOTION_OK } from "@/lib/media";

/**
 * A small dot that trails the mouse. It grows over links and buttons, and turns
 * into a labelled circle over any element with a `data-cursor="Label"` attribute.
 * The real cursor stays visible; touch devices and reduced motion get nothing.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const label = el?.querySelector("span");
    if (!el || !label) return;
    if (!window.matchMedia(FINE_POINTER).matches) return;
    if (!window.matchMedia(MOTION_OK).matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      el.classList.add("on");
    };
    const onLeave = () => el.classList.remove("on");
    const onOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        label.textContent = labelled.dataset.cursor ?? "";
        el.classList.add("lab");
        el.classList.remove("link");
      } else {
        el.classList.remove("lab");
        // Only small controls grow the cursor: over a whole card it would cover the text being read.
        const control = target?.closest<HTMLElement>("a, button");
        el.classList.toggle("link", Boolean(control && control.offsetWidth < 260));
      }
    };
    const tick = () => {
      x += (targetX - x) * 0.28;
      y += (targetY - y) * 0.28;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden>
      <span />
    </div>
  );
}
