import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import ClubDirectory from "@/components/ClubDirectory";
import { CTASection } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "Participating Clubs",
  description:
    "Ahmedabad University clubs taking part in Anandmela 2027. Search and filter the directory of clubs, their contributions and activities.",
  path: "/clubs",
});

export default function ClubsPage() {
  return (
    <>
      <PageHero
        eyebrow="Participating clubs"
        title="The clubs behind the celebration"
        lead="Ahmedabad University clubs bring games, stalls, stage acts and creative workshops to Anandmela. Each club is introduced here with its own contribution."
        crumbs={[{ label: "Home", href: "/" }, { label: "Explore" }, { label: "Participating Clubs" }]}
      >
        <CtaLink href="/games-activities" label="See the activities" />
        <CtaLink href="/contact" label="Register your club's interest" variant="ghost" />
      </PageHero>

      <section className="section" aria-label="Club directory">
        <ClubDirectory />
      </section>

      <CTASection
        id="clubs-cta"
        eyebrow="Is your club participating?"
        title="Bring your club's talents to the day"
        text="Clubs can share their contribution with the coordinators. Verified clubs will be listed here with their official name, logo, photograph and activity."
      >
        <CtaLink href="/contact" label="Get in touch" variant="marigold" />
      </CTASection>
    </>
  );
}
