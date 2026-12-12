import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmailPreview } from "@/components/playground/email-preview";
import { OtpDemo } from "@/components/playground/otp-demo";
import { PlanSwitcher } from "@/components/playground/plan-switcher";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { label } from "@/components/ui/label";
import { ArrowChip } from "@/components/ui/pill";
import { Words, words } from "@/components/words";
import { WorkVisual } from "@/components/work-visual";
import { type CaseStudySlug, caseStudies, profile } from "@/content/profile";

// The live demo that goes with each case study.
const demos: Record<CaseStudySlug, () => React.ReactNode> = {
  "billing-and-plans": PlanSwitcher,
  "account-security": OtpDemo,
  "email-design-system": EmailPreview,
};

// Only the case studies in the content file exist: any other address is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  const title = `${study.title} · ${profile.name}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    // Without these the page would share with the home page's title and address.
    openGraph: {
      type: "article",
      url: `/work/${study.slug}`,
      siteName: profile.name,
      title,
      description: study.summary,
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title, description: study.summary, images: ["/opengraph-image"] },
  };
}

export default async function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  const study = caseStudies[index];
  if (!study) notFound();
  const next = caseStudies[(index + 1) % caseStudies.length];
  const total = String(caseStudies.length).padStart(2, "0");

  const facts = [
    { term: "Role", detail: study.role },
    { term: "Where", detail: "Key AI, a SaaS platform for communities and events" },
    { term: "When", detail: study.period },
    { term: "Stack", detail: study.stack.join(", ") },
  ];

  const Demo = demos[study.slug];

  return (
    <>
      <SiteHeader always />
      <main id="top" className="pt-24">
        <article id="main">
          <header className="px-5 sm:px-10">
            <Link
              href="/#work"
              className={`${label} rv inline-flex items-center gap-2 py-2.5 text-muted hover:text-ink`}
            >
              <ArrowLeft className="size-4" aria-hidden />
              All work
            </Link>
            <p className={`${label} rv mt-10 text-muted`}>
              {String(index + 1).padStart(2, "0")} / {total} · {study.kind}
            </p>
            <h1 className="rw mt-4 max-w-[14ch] text-[clamp(3rem,9vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
              <Words tokens={words(study.title)} />
            </h1>
            <p className="rv mt-8 max-w-2xl text-xl leading-relaxed text-muted sm:text-2xl">{study.summary}</p>
          </header>

          <div className="rv mt-12 px-2 sm:px-3">
            <WorkVisual slug={study.slug} className="min-h-[22rem] rounded-[1.75rem] sm:min-h-[32rem]" />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 px-3 sm:px-7">
              <p className={`${label} text-muted`}>
                Mock-up with made-up data. The real screens belong to the company.
              </p>
              <Link
                href="#try-it"
                className="inline-flex items-center gap-2 py-2 font-semibold underline decoration-accent decoration-2 underline-offset-4"
              >
                Try the live {study.demo.name}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="grid gap-12 px-5 py-16 sm:px-10 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <dl className="rv space-y-5 self-start lg:sticky lg:top-28">
              {facts.map((fact) => (
                <div key={fact.term} className="border-t border-line pt-4">
                  <dt className={`${label} text-muted`}>{fact.term}</dt>
                  <dd className="mt-1 font-medium">{fact.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-16">
              <section aria-labelledby="brief-title">
                <h2 id="brief-title" className={`${label} rv text-accent`}>
                  The brief
                </h2>
                <p className="rv mt-4 text-2xl font-medium leading-snug tracking-[-0.02em] sm:text-3xl">
                  {study.brief}
                </p>
              </section>

              <section aria-labelledby="built-title">
                <h2 id="built-title" className={`${label} rv text-accent`}>
                  What I built
                </h2>
                <ol className="mt-4">
                  {study.built.map((item, itemIndex) => (
                    <li key={item} className="rv flex gap-5 border-t border-line py-5 text-lg">
                      <span className={`${label} pt-1.5 text-muted`}>{String(itemIndex + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="hard-title">
                <h2 id="hard-title" className={`${label} rv text-accent`}>
                  The hard parts
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {study.hardParts.map((part) => (
                    <div key={part.problem} className="rv rounded-2xl bg-card p-6 sm:last:odd:col-span-2">
                      <p className="text-lg font-semibold leading-snug">{part.problem}</p>
                      <p className="mt-3 text-muted">{part.answer}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="try-it" aria-labelledby="try-title" className="scroll-mt-24">
                <h2 id="try-title" className={`${label} rv text-accent`}>
                  Try it
                </h2>
                <p className="rv mt-4 text-muted">
                  A small version of the {study.demo.name}, rebuilt for this site with made-up data.
                </p>
                <div className="rv mt-4 rounded-[1.75rem] border border-line p-5 sm:p-7">
                  <Demo />
                </div>
              </section>

              <section aria-labelledby="result-title" className="grid gap-10 sm:grid-cols-2">
                <div className="rv">
                  <h2 id="result-title" className={`${label} text-accent`}>
                    The result
                  </h2>
                  <p className="mt-4 text-lg">{study.result}</p>
                </div>
                <div className="rv">
                  <h2 className={`${label} text-accent`}>What I learned</h2>
                  <p className="mt-4 text-lg">{study.learned}</p>
                </div>
              </section>
            </div>
          </div>
        </article>

        <nav aria-label="Next case study" className="px-2 pb-3 sm:px-3">
          <Link
            href={`/work/${next.slug}`}
            data-cursor="Next"
            className="group flex flex-wrap items-end justify-between gap-6 rounded-[1.75rem] border border-line bg-card p-6 sm:p-10"
          >
            <span>
              <span className={`${label} text-muted`}>Next case study</span>
              <span className="mt-3 block text-[clamp(2rem,6vw,5rem)] font-semibold leading-none tracking-[-0.045em]">
                {next.title}
              </span>
            </span>
            <ArrowChip size="xl" />
          </Link>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
