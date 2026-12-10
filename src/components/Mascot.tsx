import { mascotConfig } from "@/config/siteConfig";
import { Rangoli } from "@/components/Decor";
import { cn } from "@/components/ui";

const sizes = {
  sm: "w-24 md:w-28",
  md: "w-40 md:w-52",
  lg: "w-56 md:w-72",
  xl: "w-64 md:w-96",
} as const;

/**
 * Reusable official mascot.
 * - Renders the supplied artwork from `mascotConfig.src` (set in src/config/siteConfig.ts).
 * - Until artwork is supplied, renders a clearly labelled placeholder. The mascot is never fabricated.
 */
export default function Mascot({
  size = "md",
  className = "",
  caption = false,
  priority = false,
}: {
  size?: keyof typeof sizes;
  className?: string;
  caption?: boolean;
  priority?: boolean;
}) {
  const { src, alt, credit } = mascotConfig;

  if (src) {
    return (
      <figure className={cn("mx-auto", sizes[size], className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={512}
          height={512}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-auto w-full object-contain drop-shadow-[0_18px_24px_rgba(57,43,37,0.18)] motion-safe:animate-[fade-up_0.8s_ease-out_both]"
        />
        {caption ? <figcaption className="mt-2 text-center text-xs text-brown-soft">{credit}</figcaption> : null}
      </figure>
    );
  }

  return (
    <figure className={cn("mx-auto", sizes[size], className)} data-placeholder="mascot">
      <div
        role="img"
        aria-label="Placeholder for the official Anandmela 2027 mascot. Artwork to be supplied by the Social Service Forum."
        className="relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border-2 border-dashed border-vermilion/40 bg-white/70 p-4 text-center"
      >
        <Rangoli className="absolute inset-0 m-auto h-full w-full text-marigold/20" />
        <p className="relative font-accent text-lg italic text-vermilion">Official mascot</p>
        <p className="relative mt-1 text-xs font-semibold tracking-wide text-brown uppercase">Placeholder</p>
        <p className="relative mt-2 max-w-[11rem] text-[0.7rem] leading-snug text-brown-soft">
          Artwork to be supplied by SSF and added in siteConfig.ts
        </p>
      </div>
      {caption ? <figcaption className="mt-2 text-center text-xs text-brown-soft">Mascot placeholder</figcaption> : null}
    </figure>
  );
}
