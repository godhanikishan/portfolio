"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { MOTION_OK } from "@/lib/gsap";
import { createFrames, FRAME_COUNT, FRAME_HEIGHT, FRAME_WIDTH, frameSrc, REST, REST_FRAME } from "./frames";
import { followMouse, followTouch, type Turn } from "./inputs";
import { createRenderer } from "./renderer";

/** How far the whole figure leans with the turn, so the body follows the head. */
const LEAN_SHIFT_PX = 26;
const LEAN_DEGREES = 2.2;
export const HEAD_TURN_ASPECT = `${FRAME_WIDTH} / ${FRAME_HEIGHT}`;

/**
 * The portrait turns its head to follow the pointer. It is a sequence of frames drawn to a canvas
 * (see `frames.ts` and `renderer.ts`); `inputs.ts` decides where the head should look. This file
 * eases the head toward that point and stops all work while the portrait is off screen.
 * With reduced motion it is a single still image.
 */
export function HeadTurn({ alt }: { alt: string }) {
  const figureRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stillRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !window.matchMedia(MOTION_OK).matches) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const small = !finePointer || window.innerWidth < 1024;

    let current = REST;
    let target = REST;
    let raf = 0;
    let disposed = false;
    // Nothing is drawn or downloaded for a portrait that is scrolled out of view.
    let visible = true;

    const frames = createFrames(small, () => schedule());
    const renderer = createRenderer(canvas, frames, () => {
      // The canvas has taken over: hide the still image underneath.
      if (stillRef.current) stillRef.current.style.opacity = "0";
      canvas.style.opacity = "1";
    });
    if (!renderer) return;

    const tick = () => {
      raf = 0;
      if (disposed) return;
      current += (target - current) * 0.09;
      if (Math.abs(target - current) < 0.0005) current = target;
      renderer.draw(current * (FRAME_COUNT - 1));
      // Lean the figure from the waist in the direction it is looking.
      const lean = current - 0.5;
      if (figureRef.current) {
        figureRef.current.style.transform = `translateX(${lean * LEAN_SHIFT_PX}px) rotate(${lean * LEAN_DEGREES}deg)`;
      }
      if (current !== target) schedule();
    };
    function schedule() {
      if (!raf && !disposed && visible) raf = requestAnimationFrame(tick);
    }

    const turn: Turn = {
      target: () => target,
      turnTo(value) {
        target = Math.max(0, Math.min(1, value));
        schedule();
      },
      isVisible: () => visible,
    };

    // A visitor who asked their browser to save data only gets the frames once they use the portrait.
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    frames.load(REST_FRAME);
    const input = finePointer
      ? followMouse(turn, frames, saveData)
      : followTouch(turn, frames, saveData, canvas.closest<HTMLElement>("[data-head-zone]") ?? canvas);

    if (renderer.resize()) schedule();
    const sizeObserver = new ResizeObserver(() => {
      if (renderer.resize()) schedule();
    });
    sizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return;
      input.onVisible();
      schedule();
    });
    viewObserver.observe(canvas);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      input.stop();
      sizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  return (
    <div ref={figureRef} className="absolute inset-0 origin-bottom will-change-transform">
      <Image
        ref={stillRef}
        src={frameSrc(REST_FRAME)}
        alt={alt}
        fill
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-contain object-bottom"
      />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full opacity-0" />
    </div>
  );
}
