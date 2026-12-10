"use client";

import clsx from "clsx";
import { Plus } from "lucide-react";
import { useState } from "react";
import { label } from "@/components/ui/label";
import { Words, words } from "@/components/words";
import { faqs } from "@/content/profile";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-title"
      className="grid gap-10 px-5 pb-24 sm:px-10 sm:pb-40 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div>
        <p className={`${label} rv flex items-center gap-3 text-muted`}>
          <span className="h-px w-7 bg-accent" aria-hidden />
          Before you write
        </p>
        <h2
          id="faq-title"
          className="rw mt-6 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.045em]"
        >
          <Words tokens={[...words("Questions,"), ...words("answered.", true)]} />
        </h2>
      </div>

      <ul className="rv border-b border-line">
        {faqs.map((faq, index) => {
          const isOpen = open === index;
          return (
            <li key={faq.question} className="border-t border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-button-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold sm:text-xl"
                >
                  {faq.question}
                  <span
                    className={clsx(
                      "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 motion-reduce:transition-none",
                      isOpen && "rotate-45 border-transparent bg-chip text-on-chip",
                    )}
                  >
                    <Plus className="size-4" aria-hidden />
                  </span>
                </button>
              </h3>
              {/* Grid rows animate the height without measuring it. */}
              <div
                id={`faq-panel-${index}`}
                inert={!isOpen}
                className={clsx(
                  "grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="max-w-2xl pb-6 text-muted">{faq.answer}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
