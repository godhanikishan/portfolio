import dynamic from "next/dynamic";
import { EmailPreview } from "@/components/playground/email-preview";
import { OtpDemo } from "@/components/playground/otp-demo";
import { PlanSwitcher } from "@/components/playground/plan-switcher";
import { label } from "@/components/ui/label";
import { Words, words } from "@/components/words";

// The drag demo is the only part of the site that needs the Motion library, so it gets its own chunk.
const ReorderDemo = dynamic(() => import("@/components/playground/reorder-demo").then((module) => module.ReorderDemo));

const demos = [
  {
    id: "demo-plan",
    title: "Plan switcher",
    note: "Monthly or yearly, upgrade or downgrade. The button always says what will happen.",
    span: "lg:col-span-7",
    Demo: PlanSwitcher,
  },
  {
    id: "demo-code",
    title: "One-time code",
    note: "Type, paste or backspace. Wrong and expired codes each get their own message.",
    span: "lg:col-span-5",
    Demo: OtpDemo,
  },
  {
    id: "demo-reorder",
    title: "Drag to reorder",
    note: "Works with mouse, touch and keyboard, and tells a screen reader what moved.",
    span: "lg:col-span-5",
    Demo: ReorderDemo,
  },
  {
    id: "demo-email",
    title: "One email, three views",
    note: "The same email in Gmail, Outlook and dark mode, at desktop and phone width.",
    span: "lg:col-span-7",
    Demo: EmailPreview,
  },
];

export function Playground() {
  return (
    <section id="playground" aria-labelledby="playground-title" className="px-2 pb-24 sm:px-3 sm:pb-40">
      <div className="flex flex-wrap items-end justify-between gap-6 px-3 pb-10 sm:px-7">
        <div>
          <p className={`${label} rv flex items-center gap-3 text-muted`}>
            <span className="h-px w-7 bg-accent" aria-hidden />
            Playground
          </p>
          <h2
            id="playground-title"
            className="rw mt-6 max-w-[18ch] text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-none tracking-[-0.045em]"
          >
            <Words tokens={[...words("Don't take my word for it."), ...words("Try it.", true)]} />
          </h2>
        </div>
        <p className="rv max-w-xs text-muted xl:text-right">
          Four small pieces of the kind of UI I build, rebuilt from scratch for this site with made-up data.
        </p>
      </div>

      {/* minmax(0, 1fr): a demo that is wider than a very narrow phone scrolls inside its card, not the page. */}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-12">
        {demos.map(({ id, title, note, span, Demo }, index) => (
          <div key={title} id={id} className={`scroll-mt-24 ${span}`}>
            <div className="scene-tilt h-full">
              <article
                aria-label={title}
                className="rv flex h-full flex-col rounded-[1.75rem] border border-line bg-bg p-5 sm:p-7"
                style={{ "--d": index % 2 } as React.CSSProperties}
              >
                {/* The note sits beside the title when there is room, and under it on phones and in narrow cards. */}
                <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6 lg:max-xl:flex-col lg:max-xl:gap-3">
                  <div>
                    <p className={`${label} text-muted`}>{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
                  </div>
                  <p className="max-w-[16rem] text-sm text-muted sm:text-right lg:max-xl:text-left">{note}</p>
                </header>
                <div className="flex-1">
                  <Demo />
                </div>
              </article>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
