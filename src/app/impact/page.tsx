import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import { Rangoli } from "@/components/Decor";
import { CTASection, PlaceholderNotice, SectionHeader, StatCard } from "@/components/ui";
import { impactNote, impactStats } from "@/data/impact";
import { eventConfig } from "@/config/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "Our Impact",
  description:
    "The Anandmela impact dashboard: children, NGOs, volunteers, clubs, stalls and activities, with verified figures only and clearly marked placeholders where data is pending.",
  path: "/impact",
});

export default function ImpactPage() {
  const verified = impactStats.filter((s) => s.value !== null).length;

  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Measured in smiles, verified in numbers"
        lead="A dashboard of the people and partners behind Anandmela. Every figure here is verified by the Social Service Forum before it is published, so the numbers you see are numbers we can stand behind."
        crumbs={[{ label: "Home", href: "/" }, { label: "Explore" }, { label: "Our Impact" }]}
      >
        <CtaLink href="/sponsorship" label="Partner with us" />
        <CtaLink href="/previous-editions" label="Previous editions" variant="ghost" />
      </PageHero>

      <section className="section" aria-labelledby="dash-title">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader align="left" eyebrow={`Impact dashboard · ${eventConfig.year}`} id="dash-title" title="At a glance" />
          <p className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-royal shadow-card">
            {verified} of {impactStats.length} figures verified
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {impactStats.map((s) => (
            <StatCard key={s.id} label={s.label} value={s.value} description={s.description} source={s.source} />
          ))}
        </div>
        <PlaceholderNotice className="mt-10">{impactNote}</PlaceholderNotice>
      </section>

      <section className="bandhani-bg relative overflow-hidden border-y border-brown/10" aria-labelledby="charts-title">
        <Rangoli className="pointer-events-none absolute -right-16 -bottom-16 h-72 w-72 text-marigold/25" />
        <div className="section grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader align="left" eyebrow="Charts" id="charts-title" title="Visual trends appear once verified" />
            <p className="mt-6 leading-relaxed text-brown-soft">
              Charts are only shown where verified data exists. Once two or more verified editions are available, this section
              will show how participation has grown over time.
            </p>
          </div>
          <div role="img" aria-label="Chart placeholder: awaiting verified data" className="grid aspect-video place-items-center rounded-3xl border-2 border-dashed border-royal/30 bg-white/70 p-8 text-center">
            <div>
              <p className="font-accent text-2xl italic text-vermilion">Chart placeholder</p>
              <p className="mt-2 text-sm text-brown-soft">Awaiting verified figures from the Social Service Forum</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="compare-title">
        <SectionHeader
          eyebrow="Edition comparisons"
          id="compare-title"
          title="Comparing editions"
          description="Comparisons between editions will be shown here only when supported by verified records from earlier editions."
        />
        <PlaceholderNotice className="mx-auto mt-10 max-w-3xl">
          No earlier edition records are published yet. Anandmela {eventConfig.year} is the current edition, and no year-on-year
          comparison is claimed.
        </PlaceholderNotice>
      </section>

      <CTASection
        id="impact-cta"
        eyebrow="Help us grow the impact"
        title="Every verified number starts with a participant"
        text="Volunteer, partner, donate or register a stall. Each contribution helps us measure and share the impact of the day."
      >
        <CtaLink href="/volunteer" label="Volunteer" variant="marigold" />
        <CtaLink href="/donations" label="Donate" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
