import type { Metadata } from "next";
import { ArrowRight, Download, Heart } from "lucide-react";
import { eventConfig, links, siteUrl } from "@/config/siteConfig";
import { CtaLink } from "@/components/Tracking";
import Mascot from "@/components/Mascot";
import { ArchFrame, Bunting, Mandala, MarigoldGarland, BandhaniDivider } from "@/components/Decor";
import { Badge, CTASection, EventFacts, PlaceholderImage, SectionHeader, StatCard } from "@/components/ui";
import ContentIcon from "@/components/Icon";
import { ClubCard } from "@/components/ClubCard";
import { highlights } from "@/data/content";
import { impactNote, impactStats } from "@/data/impact";
import { editions } from "@/data/editions";
import { clubPlaceholderSlots, clubs } from "@/data/clubs";
import { sponsorshipCategories } from "@/data/sponsors";

export const metadata: Metadata = {
  title: { absolute: "Anandmela 2027 – A Celebration of Culture, Joy & Togetherness" },
  description:
    "Anandmela 2027, the flagship social impact initiative of the Social Service Forum (SSF), Ahmedabad University. 25 January 2027, 8:00 AM – 6:00 PM at AMSOM, East Campus. Where Joy Finds Its Way.",
  alternates: { canonical: "/" },
};

/** Structured event metadata built only from verified event information. */
const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: eventConfig.title,
  description: eventConfig.description,
  startDate: eventConfig.startISO,
  endDate: eventConfig.endISO,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: eventConfig.venue,
    address: {
      "@type": "PostalAddress",
      addressLocality: eventConfig.city,
      addressCountry: eventConfig.country,
    },
  },
  organizer: {
    "@type": "Organization",
    name: eventConfig.organiser,
    parentOrganization: { "@type": "Organization", name: eventConfig.institution },
  },
  url: siteUrl,
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }} />

      {/* A. HERO */}
      <section className="bandhani-bg relative overflow-hidden">
        <div className="pt-3">
          <Bunting count={18} className="text-brown" />
        </div>
        <Mandala className="pointer-events-none absolute -left-28 top-40 hidden h-96 w-96 text-royal/10 lg:block" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-8 pb-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-10 lg:pb-24">
          <div className="animate-fade-up">
            <p className="inline-flex flex-wrap items-center gap-2 rounded-full border border-brown/15 bg-white/70 px-4 py-2 text-[0.7rem] font-semibold tracking-[0.16em] text-royal uppercase">
              <span className="h-2 w-2 rounded-full bg-vermilion" aria-hidden="true" />
              Flagship initiative · Social Service Forum · {eventConfig.institution}
            </p>

            <h1 className="mt-6 text-[clamp(2.6rem,6vw,5.2rem)] leading-[1.02] font-bold">
              <span className="block font-display text-vermilion">ANANDMELA 2027</span>
              <span className="mt-3 block text-[clamp(1.6rem,3.3vw,2.6rem)] font-semibold text-brown">
                – A Celebration of Culture, Joy &amp; Togetherness
              </span>
            </h1>

            <p className="mt-6 font-accent text-2xl text-terracotta italic md:text-3xl">
              Where India&apos;s vibrant traditions meet the joy of childhood.
            </p>

            <EventFacts className="mt-8 max-w-3xl" />

            <div className="mt-9 flex flex-wrap gap-3">
              <CtaLink href="/about-anandmela" label="Explore Anandmela" icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />} />
              <CtaLink href="/get-involved" label="Get Involved" variant="ghost" />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <ArchFrame>
              <div className="bandhani-bg relative grid aspect-[4/5] place-items-center px-8 pt-10 pb-24">
                <Mascot size="xl" priority />
              </div>
              <MarigoldGarland className="absolute inset-x-0 bottom-0 px-4 pb-2" />
            </ArchFrame>
            <div className="absolute -left-3 bottom-16 hidden rounded-2xl bg-white px-5 py-4 shadow-lift sm:block">
              <p className="font-accent text-xl text-vermilion italic">{eventConfig.brandTagline}</p>
              <p className="text-xs tracking-wide text-brown-soft uppercase">{eventConfig.date}</p>
            </div>
          </div>
        </div>
      </section>

      {/* B. EVENT INTRODUCTION */}
      <section className="section grid items-center gap-12 lg:grid-cols-2" aria-labelledby="intro-title">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Welcome to Anandmela"
            id="intro-title"
            title="A flagship celebration, built with care"
            description={
              <div className="space-y-5">
                <p>
                  Anandmela is the flagship initiative of the Social Service Forum (SSF), Ahmedabad University, and one of the
                  university&apos;s most cherished celebrations. Once a year, our campus trades lecture halls and deadlines for
                  laughter, colour and wide-eyed wonder.
                </p>
                <p>
                  Each edition welcomes more than 1,000 children from various NGOs to a day of traditional games, food, creative
                  workshops, performances and warm community moments, all planned and run by students and volunteers.
                </p>
              </div>
            }
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink href="/about-anandmela" label="Read our story" variant="royal" />
            <CtaLink href="/about-ssf" label="About the SSF" variant="ghost" />
          </div>
        </div>
        <div className="relative">
          <PlaceholderImage
            src={null}
            alt="Placeholder: children and volunteers at Anandmela"
            ratio="aspect-[4/5]"
            label="Authentic photograph to be supplied"
            note="Illustrative placeholder. Authentic Anandmela photography will replace this frame."
          />
          <div className="absolute -bottom-6 -left-6 hidden w-40 rotate-[-4deg] rounded-2xl bg-marigold p-4 text-brown shadow-lift md:block">
            <p className="font-accent text-lg italic">Where joy finds its way.</p>
          </div>
        </div>
      </section>

      <BandhaniDivider className="mx-auto max-w-7xl px-5 text-vermilion sm:px-8" />

      {/* C. EVENT HIGHLIGHTS */}
      <section className="section" aria-labelledby="highlights-title">
        <SectionHeader
          eyebrow="What to expect"
          id="highlights-title"
          title="A day of games, colour and discovery"
          description="Every corner holds something new: a game to win, a craft to create, a stage to shine on and a treat to savour."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => (
            <li key={item.id} className="card card-hover flex h-full flex-col p-7">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-marigold-soft text-vermilion">
                <ContentIcon name={item.icon as "games"} className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brown-soft">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* D. IMPACT AT A GLANCE */}
      <section className="bg-cream-deep/60" aria-labelledby="impact-title">
        <div className="section">
          <SectionHeader
            eyebrow="Impact at a glance"
            id="impact-title"
            title="Numbers that matter, verified before they are shared"
            description={impactNote}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {impactStats.map((s) => (
              <StatCard key={s.id} label={s.label} value={s.value} description={s.description} source={s.source} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <CtaLink href="/impact" label="See the full impact dashboard" variant="royal" />
          </div>
        </div>
      </section>

      {/* E. PREVIOUS EDITIONS */}
      <section className="section grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]" aria-labelledby="editions-title">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Previous editions"
            id="editions-title"
            title="Memories from every edition"
            description="Authentic photographs and verified records from earlier editions will appear here once they are supplied by the Social Service Forum."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Badge tone="royal">Upcoming: {editions[0]?.year ?? eventConfig.year}</Badge>
            <Badge tone="marigold">Archive photographs: to be supplied</Badge>
          </div>
          <div className="mt-8">
            <CtaLink href="/previous-editions" label="Browse the archive" variant="ghost" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <PlaceholderImage src={null} alt="Placeholder: archive photograph from an earlier edition" ratio="aspect-[3/4]" className="row-span-2" label="Archive placeholder" note="Verified photograph to be supplied" />
          <PlaceholderImage src={null} alt="Placeholder: stage performance from an earlier edition" ratio="aspect-square" label="Archive placeholder" note="Verified photograph to be supplied" />
          <PlaceholderImage src={null} alt="Placeholder: games zone from an earlier edition" ratio="aspect-square" label="Archive placeholder" note="Verified photograph to be supplied" />
        </div>
      </section>

      {/* F. PARTICIPATING CLUBS */}
      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="clubs-title">
        <div className="section">
          <SectionHeader
            eyebrow="Our contributors"
            id="clubs-title"
            title="Participating Ahmedabad University clubs"
            description="Clubs across the university bring games, stalls, stage acts and creative workshops to Anandmela. Each club will be introduced here once confirmed."
          />
          {clubs.length === 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: Math.min(3, clubPlaceholderSlots) }, (_, i) => (
                <ClubCard key={i} placeholderIndex={i} />
              ))}
            </div>
          ) : (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {clubs.slice(0, 3).map((club) => (
                <ClubCard key={club.id} club={club} />
              ))}
            </div>
          )}
          <div className="mt-10 text-center">
            <CtaLink href="/clubs" label="Explore the club directory" variant="royal" />
          </div>
        </div>
      </section>

      {/* G. SPONSORSHIP PREVIEW */}
      <section className="section grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center" aria-labelledby="partner-title">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Partners & sponsors"
            id="partner-title"
            title="Partner with a meaningful student-led initiative"
            description="Businesses, alumni and institutions can help create joyful, dignified experiences for children, and be part of a community celebration rooted in service."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink href="/sponsorship" label="Explore partnership options" icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />} />
            <CtaLink
              href={links.sponsorshipProposalUrl}
              label="Download proposal (Draft)"
              variant="marigold"
              download
              event="pdf_download"
              eventParams={{ document: "sponsorship_proposal", status: "draft", location: "home" }}
              icon={<Download className="h-4 w-4" aria-hidden="true" />}
            />
          </div>
        </div>
        <div className="card p-7 md:p-9">
          <p className="flex items-center justify-between gap-4">
            <span className="font-display text-xl font-semibold">Proposed partnership categories</span>
            <Badge tone="proposed">Proposed</Badge>
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {sponsorshipCategories.map((c) => (
              <li key={c.name} className="rounded-full border border-brown/15 bg-cream px-4 py-2 text-sm font-medium">
                {c.name}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-brown-soft">
            Categories and benefits are proposed and subject to official approval and mutually agreed terms.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <CTASection
        id="join"
        eyebrow="Be part of the joy"
        title="Create smiles with us on 25 January 2027"
        text="Volunteer your time, register a stall, support the day or reconnect as an alumnus. Every contribution helps a child feel seen, celebrated and free to dream."
      >
        <CtaLink href="/volunteer" label="Volunteer" variant="marigold" icon={<Heart className="h-4 w-4" aria-hidden="true" />} />
        <CtaLink href="/stall-registration" label="Register a stall" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
        <CtaLink href="/donations" label="Donate" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>

    </>
  );
}
