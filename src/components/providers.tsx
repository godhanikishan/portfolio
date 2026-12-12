"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { ThemeProvider } from "next-themes";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { Cursor } from "@/components/cursor";
import { IntroLoader } from "@/components/intro-loader";
import { RevealObserver } from "@/components/reveal-observer";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/media";

/** Smooth scrolling, driven by the GSAP ticker so scroll animations stay in sync. */
function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // A new page starts at the top: tell the smooth scroller, and re-measure scroll animations.
  useEffect(() => {
    if (window.location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    ScrollTrigger.refresh();
  }, [pathname]);

  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;

    const lenis = new Lenis({ autoRaf: false, anchors: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Sections change height after load (images, fonts, opened panels): re-measure scroll animations when they do.
    let refreshTimer = 0;
    const resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    });
    resizeObserver.observe(document.body);

    return () => {
      window.clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  // Marks the page as running. Until this class is there, a CSS failsafe in globals.css shows the content
  // by itself after a few seconds, so a visitor whose scripts fail to load does not get a blank page.
  useEffect(() => {
    document.documentElement.classList.add("hydrated");
  }, []);

  // Dark is the default for every first visit; the toggle switches to light and the choice is remembered.
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <SmoothScroll />
      <IntroLoader />
      <RevealObserver />
      <Cursor />
      {children}
    </ThemeProvider>
  );
}
