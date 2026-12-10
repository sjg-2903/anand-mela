import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import ActivityDirectory from "@/components/ActivityDirectory";
import { CTASection, PlaceholderNotice } from "@/components/ui";
import { activities } from "@/data/activities";

export const metadata: Metadata = pageMetadata({
  title: "Games & Activities",
  description:
    "The Anandmela activity directory: traditional Indian games, creative workshops, interactive experiences and community activities for children and families.",
  path: "/games-activities",
});

export default function GamesActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Games & activities"
        title="A game to win, a craft to create"
        lead="Traditional games from childhood streets, creative workshops and interactive zones, each run with care by students, clubs and volunteers."
        crumbs={[{ label: "Home", href: "/" }, { label: "Experience", href: "/experience" }, { label: "Games & Activities" }]}
      >
        <CtaLink href="/volunteer" label="Run an activity as a volunteer" />
        <CtaLink href="/clubs" label="Participating clubs" variant="ghost" />
      </PageHero>

      <section className="section">
        <PlaceholderNotice className="mb-10">
          <strong className="text-brown">Activity details are proposed.</strong> Club names, stall or zone locations and age
          suitability are shown as “To be confirmed” until verified by SSF. Edit the list in{" "}
          <code className="rounded bg-cream px-1.5 py-0.5 text-xs">src/data/activities.ts</code>.
        </PlaceholderNotice>
        <ActivityDirectory activities={activities} />
      </section>

      <CTASection
        eyebrow="Make it happen"
        title="Bring a game, a craft or a story to the day"
        text="Clubs, alumni and partners can support an activity zone. Introduce your idea through the contact page."
      >
        <CtaLink href="/sponsorship" label="Sponsor an activity" variant="marigold" />
        <CtaLink href="/contact" label="Contact the team" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
