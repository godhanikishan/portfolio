import type { Metadata } from "next";
import Link from "next/link";
import { ArrowChip, pill } from "@/components/ui/pill";

export const metadata: Metadata = { title: "Page not found · Kishan Godhani" };

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-svh flex-col items-start justify-center gap-6 px-5 sm:px-10">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">404 · Page not found</p>
      <h1 className="max-w-[14ch] text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
        This page is not here.
      </h1>
      <p className="max-w-md text-lg text-muted">The link may be old, or the address may have a typo.</p>
      <Link
        href="/"
        className={pill("ink", "lg", "inline-flex")}
      >
        Back to the home page
        <ArrowChip size="lg" />
      </Link>
    </main>
  );
}
