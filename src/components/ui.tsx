import type { ReactNode } from "react";
import { Camera, Info } from "lucide-react";
import { eventConfig } from "@/config/siteConfig";

/** Joins class names, skipping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  id,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <header className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? <p className={cn("eyebrow", light && "text-marigold")}>{eyebrow}</p> : null}
      <h2
        id={id}
        className={cn(
          "mt-3 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.1]",
          light && "text-cream",
        )}
      >
        {title}
      </h2>
      {description ? (
        <div className={cn("mt-5 text-base leading-relaxed md:text-lg", light ? "text-cream/85" : "text-brown-soft")}>
          {description}
        </div>
      ) : null}
    </header>
  );
}

type Tone = "marigold" | "vermilion" | "royal" | "emerald" | "muted" | "proposed";

const toneClasses: Record<Tone, string> = {
  marigold: "bg-marigold-soft text-brown",
  vermilion: "bg-vermilion/10 text-vermilion-deep",
  royal: "bg-royal/10 text-royal-deep",
  emerald: "bg-emerald/10 text-emerald-deep",
  muted: "bg-brown/10 text-brown",
  proposed: "bg-marigold text-brown",
};

export function Badge({ children, tone = "muted", className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Statistic card. A null value renders a clearly marked "To be verified" placeholder. */
export function StatCard({
  label,
  value,
  description,
  source,
}: {
  label: string;
  value: string | null;
  description?: string;
  source?: string;
}) {
  const pending = value === null;
  return (
    <article className="card card-hover flex h-full flex-col p-6 md:p-7">
      <p className="text-sm font-semibold tracking-wide text-royal uppercase">{label}</p>
      <p
        className={cn(
          "mt-3 font-display text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-none",
          pending ? "text-brown-soft/60" : "text-vermilion",
        )}
        aria-label={pending ? `${label}: figure to be verified` : undefined}
      >
        {pending ? "TBC" : value}
      </p>
      {pending ? (
        <Badge tone="marigold" className="mt-4 w-fit">
          Placeholder — to be verified
        </Badge>
      ) : null}
      {description ? <p className="mt-4 text-sm leading-relaxed text-brown-soft">{description}</p> : null}
      {source ? <p className="mt-auto pt-4 text-xs text-brown-soft/80">{source}</p> : null}
    </article>
  );
}

/**
 * Photo frame. Shows the supplied image, or a clearly labelled illustrative placeholder.
 * Never label placeholders as authentic Anandmela photographs.
 */
export function PlaceholderImage({
  src,
  alt,
  label = "Illustrative placeholder",
  note = "Authentic photograph to be supplied",
  ratio = "aspect-[4/3]",
  className = "",
}: {
  src: string | null;
  alt: string;
  label?: string;
  note?: string;
  ratio?: string;
  className?: string;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn("photo-frame w-full object-cover", ratio, className)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "photo-frame relative flex w-full flex-col items-center justify-center gap-3 bandhani-bg text-center",
        ratio,
        className,
      )}
    >
      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/90 text-vermilion shadow-sm">
        <Camera className="h-6 w-6" aria-hidden="true" />
      </span>
      <Badge tone="marigold">{label}</Badge>
      <p className="max-w-[16rem] px-4 text-xs leading-relaxed text-brown-soft">{note}</p>
    </div>
  );
}

/** Dashed notice used for pending information. */
export function PlaceholderNotice({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-2xl border-2 border-dashed border-royal/30 bg-white/70 p-4 text-sm leading-relaxed text-brown-soft",
        className,
      )}
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

/** Date, venue and timings strip. Reads from the central event configuration. */
export function EventFacts({ className = "" }: { className?: string }) {
  const items = [
    { label: "Date", value: eventConfig.date },
    { label: "Venue", value: eventConfig.venue },
    { label: "Timings", value: eventConfig.timings },
  ];
  return (
    <dl className={cn("grid gap-3 sm:grid-cols-3", className)}>
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-brown/10 bg-white/80 px-5 py-4 shadow-sm backdrop-blur">
          <dt className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">{item.label}</dt>
          <dd className="mt-1 text-sm font-semibold leading-snug text-brown md:text-base">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Full-width call-to-action band with a festive royal background. */
export function CTASection({
  eyebrow,
  title,
  text,
  children,
  id,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id ?? "cta"}-title`} className="px-5 py-16 sm:px-8 md:py-20">
      <div className="bandhani-bg-dark mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] px-6 py-14 text-center shadow-lift md:px-14">
        {eyebrow ? <p className="eyebrow text-marigold">{eyebrow}</p> : null}
        <h2 id={`${id ?? "cta"}-title`} className="mx-auto mt-3 max-w-3xl text-[clamp(1.9rem,4vw,3rem)] font-semibold text-cream">
          {title}
        </h2>
        {text ? <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg">{text}</p> : null}
        {children ? <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div> : null}
      </div>
    </section>
  );
}
