import { Check, Laptop, Mail, Smartphone } from "lucide-react";
import type { CaseStudySlug } from "@/content/profile";

/**
 * Illustrations for the case studies. These are original mock-ups with made-up
 * data, drawn in code: they show the kind of screen, not the real product.
 */
const mono = "font-mono text-[0.6rem] uppercase tracking-[0.16em]";

function BillingVisual() {
  const plans = [
    { name: "Free", price: "$0", active: false },
    { name: "Pro", price: "$290", active: true },
    { name: "Ultra", price: "$790", active: false },
  ];
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center justify-between text-white/70">
        <span className={mono}>Choose a plan</span>
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">Yearly, 2 months free</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={
              plan.active
                ? "rounded-2xl bg-white p-4 text-[#10131f] shadow-2xl"
                : "rounded-2xl bg-white/10 p-4 text-white"
            }
          >
            <p className="text-sm font-semibold">{plan.name}</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">{plan.price}</p>
            <p className="text-xs opacity-60">per year</p>
            <div className="mt-4 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-current opacity-15" />
              <div className="h-1.5 w-4/5 rounded-full bg-current opacity-15" />
              <div className="h-1.5 w-3/5 rounded-full bg-current opacity-15" />
            </div>
            {plan.active ? (
              <p className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#116a7b] px-2.5 py-1 text-[0.65rem] font-semibold text-white">
                <Check className="size-3" aria-hidden /> Current
              </p>
            ) : null}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">
        <span>Next invoice</span>
        <span className="font-semibold">$290 on Jan 1</span>
      </div>
    </div>
  );
}

function SecurityVisual() {
  const devices = [
    { icon: Laptop, name: "MacBook Pro", where: "Ahmedabad · This device", current: true },
    { icon: Smartphone, name: "Pixel 9", where: "Mumbai · 2 days ago", current: false },
  ];
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="rounded-2xl bg-white p-5 text-[#10131f] shadow-2xl">
        <p className="text-sm font-semibold">Enter the 6-digit code</p>
        <p className="mt-1 text-xs opacity-60">Sent to your new email address</p>
        <div className="mt-4 flex gap-2">
          {["4", "2", "4", "", "", ""].map((digit, index) => (
            <span
              key={index}
              className={
                index === 3
                  ? "flex h-11 flex-1 items-center justify-center rounded-lg border-2 border-[#116a7b] text-lg font-semibold"
                  : "flex h-11 flex-1 items-center justify-center rounded-lg border border-black/15 text-lg font-semibold"
              }
            >
              {digit}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs opacity-60">Code expires in 01:42</p>
      </div>
      <div className="rounded-2xl bg-white/10 p-2 text-white">
        {devices.map((device) => (
          <div key={device.name} className="flex items-center gap-3 rounded-xl px-3 py-2.5">
            <device.icon className="size-5 opacity-70" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{device.name}</p>
              <p className="truncate text-xs opacity-60">{device.where}</p>
            </div>
            {device.current ? null : (
              <span className="rounded-full border border-white/30 px-3 py-1 text-xs font-medium">Sign out</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function EmailVisual() {
  const cards = [
    { subject: "Your receipt", rotate: "-rotate-6", offset: "translate-x-[-18%] translate-y-4" },
    { subject: "Confirm your email", rotate: "rotate-3", offset: "translate-x-[16%] translate-y-8" },
    { subject: "You're in. See you there", rotate: "", offset: "" },
  ];
  return (
    <div className="relative h-72 w-full max-w-xs">
      {cards.map((card, index) => (
        <div
          key={card.subject}
          className={`absolute inset-x-0 top-0 mx-auto w-56 rounded-2xl bg-white p-4 text-[#10131f] shadow-2xl ${card.rotate} ${card.offset}`}
          style={{ zIndex: index }}
        >
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-full bg-[#116a7b] text-white">
              <Mail className="size-3.5" aria-hidden />
            </span>
            <p className="truncate text-xs font-semibold">{card.subject}</p>
          </div>
          <div className="mt-4 h-2 w-3/4 rounded-full bg-black/80" />
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-black/10" />
            <div className="h-1.5 w-11/12 rounded-full bg-black/10" />
            <div className="h-1.5 w-2/3 rounded-full bg-black/10" />
          </div>
          <div className="mt-4 h-8 w-28 rounded-lg bg-[#116a7b]" />
          <div className="mt-4 h-1.5 w-1/2 rounded-full bg-black/10" />
        </div>
      ))}
    </div>
  );
}

const visuals: Record<CaseStudySlug, () => React.ReactNode> = {
  "billing-and-plans": BillingVisual,
  "account-security": SecurityVisual,
  "email-design-system": EmailVisual,
};

const backdrops: Record<CaseStudySlug, string> = {
  "billing-and-plans": "bg-[linear-gradient(150deg,#15808f,#062a33)]",
  "account-security": "bg-[linear-gradient(150deg,#1d2733,#0a1114)]",
  "email-design-system": "bg-[linear-gradient(150deg,#c9d8d6,#7fa9ae)]",
};

export function WorkVisual({
  slug,
  className = "",
  cursorLabel,
}: {
  slug: CaseStudySlug;
  className?: string;
  /** Text for the custom cursor while the pointer is over the picture. */
  cursorLabel?: string;
}) {
  const Visual = visuals[slug];
  return (
    <div
      aria-hidden
      data-cursor={cursorLabel}
      className={`work-visual flex items-center justify-center overflow-hidden p-6 sm:p-10 ${backdrops[slug]} ${className}`}
    >
      <Visual />
    </div>
  );
}
