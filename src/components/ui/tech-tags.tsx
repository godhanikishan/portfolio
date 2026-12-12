import clsx from "clsx";

/** The technologies used in a job or a project, as a row of chips. */
export function TechTags({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={clsx("flex flex-wrap gap-2", className)} aria-label="Tech used">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line px-3 py-1 text-xs font-medium">
          {item}
        </li>
      ))}
    </ul>
  );
}
