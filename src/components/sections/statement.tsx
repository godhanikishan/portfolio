import { Fragment } from "react";
import { StatementLight } from "@/components/sections/statement-light";
import { Eyebrow } from "@/components/ui/eyebrow";
import { employer, statement } from "@/content/profile";

export function Statement() {
  return (
    <section id="about" aria-labelledby="about-label" className="px-5 py-28 sm:px-10 sm:py-44">
      <StatementLight />
      <Eyebrow id="about-label">How I work</Eyebrow>

      <p className="statement-text mt-8 max-w-[18ch] text-[clamp(2.5rem,7.4vw,7rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
        {statement.map((token, index) => (
          <Fragment key={index}>
            <span className={token.accent ? "st-token text-accent" : "st-token"}>{token.text}</span>{" "}
          </Fragment>
        ))}
      </p>

      <p className="rv mt-12 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        I build product UI at {employer.name}, {employer.about}. Before that I built client websites at Ninegravity and
        Hyperlink InfoSystem.
      </p>
    </section>
  );
}
