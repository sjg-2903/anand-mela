import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { BandhaniDivider, Rangoli } from "@/components/Decor";
import { cn } from "@/components/ui";

export type Crumb = { label: string; href?: string };

/** Breadcrumb trail for inner pages. The last crumb is the current page. */
export function Breadcrumbs({ crumbs, className = "" }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-brown-soft">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={`${crumb.label}-${i}`} className="flex items-center gap-1.5">
              {crumb.href && !last ? (
                <Link href={crumb.href} className="rounded-md px-1 hover:text-vermilion focus-visible:text-vermilion">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page" className="px-1 font-medium text-brown">
                  {crumb.label}
                </span>
              )}
              {!last ? <ChevronRight className="h-3.5 w-3.5 text-brown-soft/60" aria-hidden="true" /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Editorial page hero used on every inner page. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  aside,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="bandhani-bg relative overflow-hidden border-b border-brown/10">
      <Rangoli className="pointer-events-none absolute -right-16 -top-20 hidden h-72 w-72 text-marigold/25 md:block" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 pb-14 pt-10 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:items-center md:pb-20 md:pt-14">
        <div className="animate-fade-up">
          <Breadcrumbs crumbs={crumbs} />
          {eyebrow ? <p className="eyebrow mt-6">{eyebrow}</p> : null}
          <h1 className="mt-3 text-[clamp(2.4rem,5.4vw,4.25rem)] font-semibold leading-[1.05]">{title}</h1>
          {lead ? <div className="mt-6 max-w-2xl text-base leading-relaxed text-brown-soft md:text-lg">{lead}</div> : null}
          {children ? <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div> : null}
        </div>
        {aside ? <div className="animate-fade-up">{aside}</div> : null}
      </div>
      <BandhaniDivider className="relative mx-auto max-w-7xl px-5 text-vermilion sm:px-8" />
    </section>
  );
}
