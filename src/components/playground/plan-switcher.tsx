"use client";

import clsx from "clsx";
import { Check, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Cycle = "monthly" | "yearly";

// Made-up plans and prices, for the demo only.
const plans = [
  { id: "free", name: "Free", monthly: 0, features: ["1 community", "Up to 100 members"] },
  { id: "pro", name: "Pro", monthly: 29, features: ["3 communities", "Paid events", "Custom domain"] },
  { id: "ultra", name: "Ultra", monthly: 79, features: ["Unlimited communities", "Priority support", "API access"] },
] as const;

type PlanId = (typeof plans)[number]["id"];

/** Yearly billing charges for ten months. */
const priceFor = (monthly: number, cycle: Cycle) => (cycle === "yearly" ? monthly * 10 : monthly);

const indexOf = (id: PlanId) => plans.findIndex((plan) => plan.id === id);

export function PlanSwitcher() {
  // What the account is on now. It only changes when the pretend server answers.
  const [current, setCurrent] = useState<{ plan: PlanId; cycle: Cycle }>({ plan: "pro", cycle: "monthly" });
  // What the user has picked on screen.
  const [selected, setSelected] = useState<PlanId>("pro");
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const [busy, setBusy] = useState(false);
  const [changed, setChanged] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const plan = plans[indexOf(selected)];
  const price = priceFor(plan.monthly, cycle);
  const period = cycle === "yearly" ? "a year" : "a month";
  const samePlan = selected === current.plan;
  // Free costs the same either way, so its billing cycle is not a change.
  const isCurrent = samePlan && (cycle === current.cycle || plan.monthly === 0);
  const verb = samePlan ? "Switch" : indexOf(selected) > indexOf(current.plan) ? "Upgrade" : "Downgrade";
  const target = samePlan ? `${cycle} billing` : plan.name;

  function pick(change: () => void) {
    if (busy) return;
    change();
    setChanged(false);
  }

  function confirm() {
    if (busy || isCurrent) return;
    setBusy(true);
    timer.current = setTimeout(() => {
      setCurrent({ plan: selected, cycle });
      setBusy(false);
      setChanged(true);
    }, 1100);
  }

  const summary = busy
    ? `${verb === "Switch" ? "Switching" : verb === "Upgrade" ? "Upgrading" : "Downgrading"} to ${target}…`
    : changed
      ? `Done. You are on ${plan.name}${plan.monthly === 0 ? "" : `, billed ${cycle}`}.`
      : isCurrent
        ? `You pay $${price} ${period}.`
        : price === 0
          ? "The Free plan costs nothing. You will not be charged again."
          : verb === "Downgrade"
            ? `You will move to ${plan.name} today, and pay $${price} ${period} from your next bill.`
            : `You will pay $${price} ${period}, starting today.`;

  return (
    <div className="flex h-full flex-col gap-4">
      <div
        role="group"
        aria-label="Billing cycle"
        className="flex max-w-full self-start rounded-full bg-card-soft p-1 text-sm font-semibold"
      >
        {(["monthly", "yearly"] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={cycle === option}
            aria-disabled={busy}
            onClick={() => pick(() => setCycle(option))}
            className={clsx(
              "whitespace-nowrap rounded-full px-4 py-2.5 transition-colors motion-reduce:transition-none max-[359px]:px-3 sm:py-1.5",
              cycle === option && "bg-card shadow-sm",
            )}
          >
            <span className="capitalize">{option}</span>
            {option === "yearly" ? <span className="ml-1.5 text-xs font-medium text-accent">2 months free</span> : null}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Plan" className="grid gap-2 sm:grid-cols-3">
        {plans.map((option) => {
          const isSelected = option.id === selected;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              aria-disabled={busy}
              onClick={() => pick(() => setSelected(option.id))}
              className={clsx(
                // A button centres its content by default: flex keeps every card's text on the same lines.
                "relative flex h-full flex-col justify-start rounded-2xl border p-4 text-left transition-colors",
                isSelected ? "border-accent bg-card" : "border-line hover:bg-card",
              )}
            >
              <span className="flex min-h-6 items-center justify-between text-sm font-semibold">
                {option.name}
                {option.id === current.plan ? (
                  <span className="rounded-full bg-card-soft px-2 py-0.5 text-[0.65rem] font-medium">Current</span>
                ) : null}
              </span>
              <span className="mt-2 block text-2xl font-semibold tracking-tight tabular-nums">
                ${priceFor(option.monthly, cycle)}
                <span className="text-xs font-medium text-muted">/{cycle === "yearly" ? "yr" : "mo"}</span>
              </span>
              <span className="mt-3 block space-y-1 text-xs text-muted">
                {option.features.map((feature) => (
                  <span key={feature} className="flex items-center gap-1.5">
                    <Check className="size-3 shrink-0 text-accent" aria-hidden />
                    {feature}
                  </span>
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto flex min-h-[4.25rem] flex-wrap items-center justify-between gap-3 rounded-2xl bg-card p-4">
        <p
          className={clsx("flex items-center gap-2 text-sm", changed ? "font-medium text-ink" : "text-muted")}
          aria-live="polite"
        >
          {changed ? <Check className="size-4 shrink-0 text-accent" aria-hidden /> : null}
          {summary}
        </p>
        {/* Always the same button, never disabled or removed, so keyboard focus stays on it through a change. */}
        <button
          type="button"
          onClick={confirm}
          aria-disabled={busy || isCurrent}
          aria-busy={busy}
          className={clsx(
            "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
            isCurrent ? "cursor-default text-muted" : "bg-ink text-bg",
            busy && "opacity-70",
          )}
        >
          {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : null}
          {isCurrent ? "Your current plan" : `${verb} to ${target}`}
        </button>
      </div>
    </div>
  );
}
