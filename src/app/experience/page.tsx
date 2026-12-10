import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import ContentIcon from "@/components/Icon";
import { BandhaniDivider, MarigoldGarland } from "@/components/Decor";
import { CTASection, Badge, PlaceholderImage, SectionHeader, cn } from "@/components/ui";
import { experienceZones, highlights } from "@/data/content";

export const metadata: Metadata = pageMetadata({
  title: "The Anandmela Experience",
  description:
    "Explore the Anandmela experience: traditional games, food bazaar, creative craft corner, stage performances, community wall and student volunteer engagement.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="The experience"
        title="Five zones. One joyful day."
        lead="From the games lane to the stage, Anandmela is a day of discovery. Here is a visual overview of what awaits children, families, students and guests."
        crumbs={[{ label: "Home", href: "/" }, { label: "Experience" }]}
        aside={
          <div className="relative">
            <PlaceholderImage
              src={null}
              alt="Placeholder: aerial view of the Anandmela day"
              ratio="aspect-[4/3]"
              label="Authentic photograph to be supplied"
              note="Illustrative placeholder for the event overview."
            />
            <MarigoldGarland className="absolute -bottom-6 left-0 w-full px-6" />
          </div>
        }
      >
        <CtaLink href="/games-activities" label="Games & activities" />
        <CtaLink href="/food-stalls" label="Food & stalls" variant="ghost" />
      </PageHero>

      {/* Zones — editorial alternating layout */}
      <section className="section space-y-20 md:space-y-28" aria-label="Event zones">
        {experienceZones.map((zone, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={zone.id} className="grid items-center gap-10 md:grid-cols-2 md:gap-16" aria-labelledby={`${zone.id}-title`}>
              <div className={cn("group", flip && "md:order-2")}>
                <PlaceholderImage
                  src={null}
                  alt={zone.imageAlt}
                  ratio="aspect-[5/4]"
                  label="Photo placeholder"
                  note="Authentic photograph to be supplied"
                  className="transition duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className={cn(flip && "md:order-1")}>
                <p className="eyebrow">{zone.eyebrow}</p>
                <span className="mt-4 grid h-14 w-14 place-items-center rounded-2xl bg-vermilion/10 text-vermilion">
                  <ContentIcon name={zone.icon as "games"} className="h-7 w-7" />
                </span>
                <h2 id={`${zone.id}-title`} className="mt-5 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold">
                  {zone.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-brown-soft">{zone.text}</p>
              </div>
            </article>
          );
        })}
      </section>

      <BandhaniDivider className="mx-auto max-w-7xl px-5 text-marigold sm:px-8" />

      {/* Highlights grid */}
      <section className="section" aria-labelledby="ways-title">
        <SectionHeader
          eyebrow="Seven ways to take part"
          id="ways-title"
          title="Everything the day offers"
          description="Hover over a card to see how each part of the day comes together."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <li
              key={item.id}
              className="group relative overflow-hidden rounded-3xl border border-brown/10 bg-white p-6 shadow-card transition duration-500 hover:-translate-y-1 hover:border-marigold hover:shadow-lift"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-marigold-soft text-vermilion transition duration-500 group-hover:bg-vermilion group-hover:text-cream">
                <ContentIcon name={item.icon as "games"} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brown-soft">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Student & community callouts */}
      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="people-title">
        <div className="section grid gap-6 lg:grid-cols-2">
          <div className="card card-hover p-8 md:p-10">
            <Badge tone="emerald">Student volunteer engagement</Badge>
            <h2 id="people-title" className="mt-5 text-3xl">
              Built by students, for children
            </h2>
            <p className="mt-4 leading-relaxed text-brown-soft">
              Students from across Ahmedabad University plan activities, staff stalls, guide guests and hold the stage. Volunteers
              often say they receive as much as they give, and that is the spirit we hope to keep alive.
            </p>
            <div className="mt-7">
              <CtaLink href="/volunteer" label="Volunteer on the day" />
            </div>
          </div>
          <div className="card card-hover p-8 md:p-10">
            <Badge tone="royal">Community interactions</Badge>
            <h2 className="mt-5 text-3xl">Families, NGOs and neighbours together</h2>
            <p className="mt-4 leading-relaxed text-brown-soft">
              NGO partners, community stalls, alumni and families meet on common ground. The day is a shared celebration,
              where new friendships form over a game of Lagori or a craft table.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CtaLink href="/food-stalls" label="Community stalls" variant="royal" />
              <CtaLink href="/cultural-performances" label="Performances" variant="ghost" />
            </div>
          </div>
        </div>
      </section>

      <CTASection
        id="experience-cta"
        eyebrow="See the full programme"
        title="Plan your visit to Anandmela"
        text="Browse the activity directory, food and stalls, and the cultural performance programme as they are confirmed."
      >
        <CtaLink href="/games-activities" label="Activity directory" />
        <CtaLink href="/cultural-performances" label="Performance schedule" variant="marigold" />
      </CTASection>
    </>
  );
}
