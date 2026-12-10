import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import { Badge, PlaceholderNotice } from "@/components/ui";
import { galleryItems } from "@/data/gallery";

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description:
    "Photographs, event highlights, volunteer moments, food stalls, games, cultural performances, children's participation, behind-the-scenes moments and aftermovies from Anandmela.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Colour, laughter and little victories"
        lead="Photographs and videos from Anandmela. Authentic event photographs are labelled as such. Temporary illustrations are clearly marked as placeholders."
        crumbs={[{ label: "Home", href: "/" }, { label: "Explore" }, { label: "Gallery" }]}
      >
        <CtaLink href="/previous-editions" label="Previous editions" />
        <CtaLink href="/volunteer" label="Join the moments" variant="ghost" />
      </PageHero>

      <section className="section" aria-label="Gallery">
        <div className="mb-10 flex flex-wrap items-center gap-3 text-sm text-brown-soft">
          <span className="font-semibold text-brown">Legend:</span>
          <Badge tone="emerald">Authentic</Badge> <span>authentic event photograph</span>
          <Badge tone="marigold">Placeholder</Badge> <span>temporary illustration</span>
        </div>

        <Gallery items={galleryItems} />

        <PlaceholderNotice className="mt-12">
          Placeholder tiles stand in for authentic photographs and aftermovies. Add real media in{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 text-xs">src/data/gallery.ts</code>. Images are lazy-loaded, and videos
          can be YouTube, Vimeo or direct MP4 links.
        </PlaceholderNotice>
      </section>
    </>
  );
}
