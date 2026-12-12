"use client";

import clsx from "clsx";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ArrowChip, pill } from "@/components/ui/pill";
import { nav } from "@/content/nav";
import { profile } from "@/content/profile";

/** Slides in once the hero (which has its own nav) has scrolled away, and out again over the closing section and footer. */
export function SiteHeader({ always = false }: { always?: boolean }) {
  const [pastHero, setPastHero] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: "-80px 0px 0px 0px",
    });
    observer.observe(hero);

    // True while the closing section or footer sits under the top strip of the screen.
    const end = document.getElementById("end");
    const endObserver = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), {
      rootMargin: "0px 0px -88% 0px",
    });
    if (end) endObserver.observe(end);

    return () => {
      observer.disconnect();
      endObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Inner pages have no hero, so the header is there from the start.
  const visible = (always || pastHero) && !atEnd;
  // At the top of an inner page the name is a plain wordmark with a few facts beside it.
  // Once the page scrolls under the header, it becomes the pill again so it stays readable.
  const plain = always && !scrolled;

  return (
    <header
      inert={!visible}
      className={clsx(
        "fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 px-4 py-3 transition-transform duration-500 ease-out motion-reduce:transition-none max-[359px]:gap-2 max-[359px]:px-2 sm:px-8",
        visible ? "translate-y-0" : "-translate-y-full",
      )}
    >
      <div className="flex min-w-0 items-center gap-12">
        <Link
          href="/#top"
          className={clsx(
            "rounded-full border py-1.5 font-semibold tracking-tight transition-[background-color,border-color,padding,font-size] duration-300",
            plain ? "border-transparent px-1 text-2xl" : "border-line bg-card/85 px-4 text-lg backdrop-blur",
          )}
        >
          Kishan
        </Link>
        {always ? (
          <div
            inert={!plain}
            className={clsx(
              "hidden gap-12 text-sm leading-snug transition-opacity duration-300 xl:flex",
              plain ? "opacity-100" : "opacity-0",
            )}
          >
            <p>
              <span className="flex items-center gap-2 font-medium">
                <span className="size-1.5 rounded-full bg-live" aria-hidden />
                {profile.availability}
              </span>
              <a href={`mailto:${profile.email}`} className="text-muted underline-offset-4 hover:underline">
                {profile.email}
              </a>
            </p>
            <p>
              <span className="block font-medium">{profile.role}</span>
              <span className="text-muted">{profile.based}</span>
            </p>
          </div>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        <nav aria-label="Main" className="rounded-full border border-line bg-card/85 px-2 py-1 backdrop-blur">
          <ul className="flex items-center text-sm font-medium max-sm:[&>li:nth-child(2)]:hidden max-sm:[&>li:nth-child(3)]:hidden">
            {nav.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  className="block rounded-full px-3.5 py-1.5 transition-colors hover:bg-card-soft max-[359px]:px-2.5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <span className="rounded-full border border-line bg-card/85 backdrop-blur">
          <ThemeToggle />
        </span>
        <Link href="/#contact" className={pill("chip", "xs", "hidden sm:inline-flex")}>
          Get in touch
          <ArrowChip size="xs" tone="card" />
        </Link>
      </div>
    </header>
  );
}
