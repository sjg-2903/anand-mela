import { Share2 } from "lucide-react";
import type { Club } from "@/data/clubs";
import { Badge, PlaceholderImage, cn } from "@/components/ui";

/** Reusable club card. Pass `club` for a real club, or `placeholderIndex` for a pending slot. */
export function ClubCard({
  club,
  placeholderIndex,
  className = "",
}: {
  club?: Club;
  placeholderIndex?: number;
  className?: string;
}) {
  if (!club) {
    const slot = (placeholderIndex ?? 0) + 1;
    return (
      <article
        className={cn(
          "flex h-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-royal/25 bg-white/60 p-8 text-center",
          className,
        )}
        aria-label={`Club slot ${slot}, to be confirmed`}
      >
        <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-dashed border-vermilion/40 font-accent text-xl text-vermilion">
          {slot}
        </span>
        <Badge tone="marigold" className="mt-5">
          Placeholder
        </Badge>
        <h3 className="mt-4 text-xl text-brown-soft">Club name to be announced</h3>
        <p className="mt-2 text-sm leading-relaxed text-brown-soft">
          Logo, photograph and contribution will be added once the club is confirmed by SSF.
        </p>
      </article>
    );
  }

  return (
    <article className={cn("card card-hover flex h-full flex-col overflow-hidden p-5", className)}>
      <div className="flex items-start gap-4">
        {club.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={club.logo} alt={`${club.name} logo`} loading="lazy" className="h-16 w-16 shrink-0 rounded-2xl border border-brown/10 bg-white object-contain p-2" />
        ) : (
          <span
            role="img"
            aria-label={`${club.name} logo placeholder`}
            className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-dashed border-royal/40 bg-cream text-[0.6rem] font-semibold tracking-wide text-royal uppercase"
          >
            Logo
          </span>
        )}
        <div className="min-w-0">
          <Badge tone="royal">{club.category}</Badge>
          <h3 className="mt-2 text-xl font-semibold leading-tight">{club.name}</h3>
        </div>
      </div>

      <PlaceholderImage
        src={club.photo}
        alt={`${club.name} photograph`}
        ratio="aspect-[16/9]"
        label="Photo placeholder"
        note="Authentic club photograph to be supplied"
        className="mt-5 rounded-2xl"
      />

      <p className="mt-5 text-sm leading-relaxed text-brown-soft">{club.shortDescription}</p>
      <p className="mt-3 text-sm leading-relaxed">
        <span className="font-semibold text-brown">Contribution: </span>
        <span className="text-brown-soft">{club.contribution}</span>
      </p>

      {club.socialUrl ? (
        <a
          href={club.socialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-sm font-semibold text-royal link-underline"
          data-club-social={club.id}
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          Follow {club.name}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : null}
    </article>
  );
}
