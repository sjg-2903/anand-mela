import { Badge, cn } from "@/components/ui";
import type { SponsorshipCategory } from "@/data/sponsors";

/** Proposed sponsorship category card. Always labelled as proposed and subject to official approval. */
export default function SponsorCard({
  category,
  index,
  className = "",
}: {
  category: SponsorshipCategory;
  index: number;
  className?: string;
}) {
  return (
    <article className={cn("card card-hover relative flex h-full flex-col overflow-hidden p-7", className)}>
      <span aria-hidden="true" className="absolute -top-6 -right-6 grid h-24 w-24 place-items-center rounded-full bg-marigold-soft/70 font-accent text-3xl text-vermilion">
        {String(index + 1).padStart(2, "0")}
      </span>
      <Badge tone="proposed" className="w-fit">
        Proposed
      </Badge>
      <h3 className="mt-4 pr-16 text-2xl">{category.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-brown-soft">{category.summary}</p>
      <p className="mt-auto pt-6 text-xs font-semibold tracking-wide text-royal uppercase">Subject to official approval</p>
    </article>
  );
}
