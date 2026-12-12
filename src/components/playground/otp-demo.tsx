"use client";

import clsx from "clsx";
import { Check, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

const LENGTH = 6;
// The demo accepts this code, and treats this other one as expired.
const RIGHT_CODE = "424242";
const EXPIRED_CODE = "000000";
const RESEND_SECONDS = 20;

type Status = "idle" | "checking" | "wrong" | "expired" | "done";

const messages: Record<Status, string> = {
  idle: `Try ${RIGHT_CODE}. Any other code is wrong, and ${EXPIRED_CODE} has expired.`,
  checking: "Checking the code…",
  wrong: "That code is not right. Check it and try again.",
  expired: "That code has expired. Send a new one.",
  done: "Verified. Your email has been changed.",
};

export function OtpDemo() {
  const [digits, setDigits] = useState<string[]>(() => Array(LENGTH).fill(""));
  const [status, setStatus] = useState<Status>("idle");
  const [resendIn, setResendIn] = useState(0);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const group = useRef<HTMLDivElement>(null);
  const statusId = useId();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  // Resend cooldown: counts down one second at a time.
  useEffect(() => {
    if (resendIn <= 0) return;
    const id = setTimeout(() => setResendIn((seconds) => seconds - 1), 1000);
    return () => clearTimeout(id);
  }, [resendIn]);

  // While a code is being checked, and once it is accepted, the boxes are read-only, not disabled:
  // a disabled input drops keyboard focus to the top of the page.
  const locked = status === "checking" || status === "done";
  const failed = status === "wrong" || status === "expired";

  function check(code: string) {
    setStatus("checking");
    timer.current = setTimeout(() => {
      if (code === RIGHT_CODE) {
        setStatus("done");
        return;
      }
      setStatus(code === EXPIRED_CODE ? "expired" : "wrong");
      // If the user is still in the code, focus goes to the last box so the next key press corrects it.
      // If they have moved on to something else in the meantime, their focus is left alone.
      if (group.current?.contains(document.activeElement)) inputs.current[LENGTH - 1]?.focus();
    }, 900);
  }

  function fill(next: string[], focusIndex: number) {
    setDigits(next);
    if (status !== "idle") setStatus("idle");
    inputs.current[Math.min(LENGTH - 1, focusIndex)]?.focus();
    if (next.every(Boolean)) check(next.join(""));
  }

  function onChange(index: number, value: string) {
    if (locked) return;
    let typed = value.replace(/\D/g, "");
    // A box holds one digit. Typing into a filled box without selecting it gives "old + new" or "new + old":
    // drop the old digit, so the key press replaces this box and does not spill into the next one.
    const old = digits[index];
    if (old && typed.length === 2) {
      if (typed.startsWith(old)) typed = typed.slice(1);
      else if (typed.endsWith(old)) typed = typed.slice(0, -1);
    }
    if (typed) enter(index, typed);
  }

  /** Puts one or more digits into the code, starting at this box. */
  function enter(index: number, typed: string) {
    // After a wrong or expired code, typing starts a fresh code from the first box.
    const start = failed ? 0 : index;
    const next = failed ? Array<string>(LENGTH).fill("") : [...digits];
    // Typing or pasting several digits fills forward from the starting box.
    typed
      .slice(0, LENGTH - start)
      .split("")
      .forEach((digit, offset) => (next[start + offset] = digit));
    fill(next, start + typed.length);
  }

  function onKeyDown(index: number, event: React.KeyboardEvent<HTMLInputElement>) {
    if (locked) return;
    if (/^\d$/.test(event.key) && !event.metaKey && !event.ctrlKey && !event.altKey) {
      // A digit key is handled here and not left to the input: typing the digit a box already shows
      // would not change its value, so no change event would fire and the key press would be lost.
      event.preventDefault();
      enter(index, event.key);
    } else if (event.key === "Backspace") {
      event.preventDefault();
      const next = [...digits];
      const target = digits[index] ? index : Math.max(0, index - 1);
      next[target] = "";
      setDigits(next);
      if (status !== "idle") setStatus("idle");
      inputs.current[target]?.focus();
    } else if (event.key === "ArrowLeft") {
      inputs.current[Math.max(0, index - 1)]?.focus();
    } else if (event.key === "ArrowRight") {
      inputs.current[Math.min(LENGTH - 1, index + 1)]?.focus();
    }
  }

  function reset(startCooldown: boolean) {
    if (timer.current) clearTimeout(timer.current);
    setDigits(Array(LENGTH).fill(""));
    setStatus("idle");
    if (startCooldown) setResendIn(RESEND_SECONDS);
    inputs.current[0]?.focus();
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <div>
        <p className="font-semibold">Enter the 6-digit code</p>
        <p className="text-sm text-muted">We sent it to your new email address.</p>
      </div>

      <div
        ref={group}
        role="group"
        aria-label="Verification code"
        aria-busy={status === "checking"}
        className={clsx("flex gap-2", failed && "shake")}
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputs.current[index] = el;
            }}
            value={digit}
            onChange={(event) => onChange(index, event.target.value)}
            onKeyDown={(event) => onKeyDown(index, event)}
            onFocus={(event) => event.target.select()}
            readOnly={locked}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${index + 1} of ${LENGTH}`}
            aria-invalid={failed}
            aria-describedby={statusId}
            className={clsx(
              "h-12 w-full min-w-0 rounded-xl border bg-card text-center text-xl font-semibold tabular-nums outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30",
              failed ? "border-red-500" : status === "done" ? "border-emerald-500" : "border-muted",
            )}
          />
        ))}
      </div>

      <p
        id={statusId}
        role="status"
        className={clsx(
          "flex min-h-10 items-start gap-2 text-sm",
          failed
            ? "text-red-700 dark:text-red-400"
            : status === "done"
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-muted",
        )}
      >
        {status === "checking" ? <LoaderCircle className="mt-0.5 size-4 shrink-0 animate-spin" aria-hidden /> : null}
        {status === "done" ? <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> : null}
        {messages[status]}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => reset(true)}
          disabled={resendIn > 0 || status === "checking"}
          className="rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:bg-card disabled:opacity-50"
        >
          {resendIn > 0 ? `Resend in ${resendIn}s` : "Send a new code"}
        </button>
        {status === "done" ? (
          <button
            type="button"
            onClick={() => reset(false)}
            className="text-sm font-medium underline underline-offset-4"
          >
            Start over
          </button>
        ) : null}
      </div>
    </div>
  );
}
