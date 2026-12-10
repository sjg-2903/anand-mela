import type { Metadata } from "next";
import { eventConfig } from "@/config/siteConfig";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import Mascot from "@/components/Mascot";
import { BandhaniDivider, Rangoli } from "@/components/Decor";
import { CTASection, EventFacts, PlaceholderImage, cn } from "@/components/ui";
import { aboutNarrative } from "@/data/content";

export const metadata: Metadata = pageMetadata({
  title: "About Anandmela",
  description:
    "The story of Anandmela: the Social Service Forum's flagship initiative at Ahmedabad University, where children from various NGOs discover games, craft, performance and the confidence to say 'I can do this.'",
  path: "/about-anandmela",
});

export default function AboutAnandmelaPage() {
  return (
    <>
      <PageHero
        eyebrow="About Anandmela"
        title="Where Joy Finds Its Way"
        lead={`${eventConfig.headline.replace(/^ANANDMELA 2027 – /, "")}. The story, the spirit and the people behind Anandmela ${eventConfig.year}.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Anandmela" }]}
        aside={
          <div className="flex flex-col items-center gap-6">
            <Mascot size="lg" caption />
            <EventFacts className="w-full" />
          </div>
        }
      >
        <CtaLink href="/experience" label="Explore the experience" />
        <CtaLink href="/get-involved" label="Get involved" variant="ghost" />
      </PageHero>

      {/* Editorial narrative — supplied copy preserved */}
      {aboutNarrative.map((chapter, i) => {
        const imageFirst = i % 2 === 1;
        return (
          <section
            key={chapter.id}
            aria-labelledby={`chapter-${chapter.id}`}
            className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-20"
          >
            {i === 0 ? <Rangoli className="pointer-events-none absolute -top-10 -left-10 hidden h-44 w-44 text-marigold/30 md:block" /> : null}
            <div className={cn(imageFirst && "lg:order-2")}>
              <p className="eyebrow">Chapter 0{i + 1}</p>
              <h2
                id={`chapter-${chapter.id}`}
                className="mt-4 text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] font-bold tracking-tight text-brown"
              >
                {chapter.heading}
              </h2>
              <div className="mt-8 space-y-6">
                {chapter.paragraphs.map((p) => (
                  <p key={p} className="font-sans text-lg leading-[1.85] text-brown-soft md:text-xl">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className={cn("relative", imageFirst && "lg:order-1")}>
              <PlaceholderImage
                src={null}
                alt={`Placeholder: authentic Anandmela photograph for ${chapter.heading.toLowerCase()}`}
                ratio="aspect-[4/5]"
                label="Authentic photograph to be supplied"
                note="Illustrative placeholder. Authentic event photography will be added here."
              />
            </div>
            {i < aboutNarrative.length - 1 ? (
              <BandhaniDivider className="col-span-full mx-auto max-w-md text-royal/70 lg:col-span-2" />
            ) : null}
          </section>
        );
      })}

      {/* Mascot storytelling */}
      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="mascot-title">
        <div className="section grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex justify-center">
            <Mascot size="lg" caption />
          </div>
          <div>
            <p className="eyebrow">Meet our mascot</p>
            <h2 id="mascot-title" className="mt-3 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold">
              A friendly face for every child
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brown-soft">
              The official Anandmela mascot will welcome children and families across the website, on signage and in
              the stories we share. It is a friend for the day, a reminder that every child deserves a celebration of their own.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              The mascot artwork is supplied by the Social Service Forum. Until then, a clearly labelled placeholder is shown
              so that no unofficial character is ever published.
            </p>
          </div>
        </div>
      </section>

      <section className="section grid gap-10 md:grid-cols-3">
        {[
          { k: "Date", v: eventConfig.date },
          { k: "Venue", v: eventConfig.venue },
          { k: "Organised by", v: `${eventConfig.organiser}, ${eventConfig.institution}` },
        ].map((item) => (
          <div key={item.k} className="card p-7 text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">{item.k}</p>
            <p className="mt-3 font-display text-xl font-semibold">{item.v}</p>
          </div>
        ))}
      </section>

      <CTASection
        id="explore"
        eyebrow="Come and see for yourself"
        title="Step into the mela"
        text="Explore the games, food, performances and creative corners that make Anandmela a day to remember."
      >
        <CtaLink href="/experience" label="Explore the experience" />
        <CtaLink href="/volunteer" label="Volunteer" variant="marigold" />
      </CTASection>
    </>
  );
}
