import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import { Badge, CTASection, PlaceholderImage, PlaceholderNotice, StatCard, cn } from "@/components/ui";
import { editions, earlierEditionsNote } from "@/data/editions";
import { eventConfig } from "@/config/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "Previous Editions",
  description:
    "The Anandmela archive: each edition's year, theme, introduction, photographs, highlights, verified statistics, activities and achievements.",
  path: "/previous-editions",
});

export default function PreviousEditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="The archive"
        title="A timeline of Anandmela"
        lead="Each edition adds a new chapter to the story of a day built on joy, togetherness and service. Verified records, photographs and achievements are added here as they are confirmed."
        crumbs={[{ label: "Home", href: "/" }, { label: "Explore" }, { label: "Previous Editions" }]}
      >
        <CtaLink href="/gallery" label="Open the gallery" />
        <CtaLink href="/impact" label="Our impact" variant="ghost" />
      </PageHero>

      <section className="section" aria-label="Edition timeline">
        <ol className="relative ml-4 border-l-2 border-dashed border-vermilion/40 md:ml-10">
          {editions.map((edition, index) => (
            <li key={edition.year} className="relative pb-20 pl-10 last:pb-6 md:pl-16">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-0 -left-[1.35rem] grid h-11 w-11 place-items-center rounded-full font-accent text-sm shadow-lift ring-4 ring-cream md:-left-[1.4rem] md:h-12 md:w-12 md:text-base",
                  edition.status === "Upcoming" ? "bg-marigold text-brown" : "bg-royal text-cream",
                )}
              >
                {String(edition.year).slice(-2)}
              </span>

              <article className="card p-7 md:p-10" aria-labelledby={`edition-${edition.year}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone={edition.status === "Upcoming" ? "marigold" : "royal"}>{edition.status}</Badge>
                  <p className="text-sm text-brown-soft">
                    {edition.date} · {edition.venue}
                  </p>
                </div>
                <h2 id={`edition-${edition.year}`} className="mt-4 text-[clamp(2.2rem,4.5vw,3.4rem)] font-bold">
                  Anandmela {edition.year}
                </h2>
                <p className="mt-3 font-accent text-xl italic text-terracotta">{edition.theme}</p>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-brown-soft">{edition.introduction}</p>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {(edition.photos.length > 0 ? edition.photos : [0, 1, 2]).map((p, i) =>
                    typeof p === "number" ? (
                      <PlaceholderImage
                        key={`ph-${i}`}
                        src={null}
                        alt={`Placeholder: photograph from Anandmela ${edition.year}`}
                        ratio="aspect-[4/3]"
                        label="Photo placeholder"
                        note="Authentic photograph to be supplied"
                      />
                    ) : (
                      <PlaceholderImage key={p.alt} src={p.src} alt={p.alt} ratio="aspect-[4/3]" label="Authentic photograph" note={p.alt} />
                    ),
                  )}
                </div>

                <div className="mt-12 grid gap-10 lg:grid-cols-2">
                  <div>
                    <h3 className="text-xl">Highlights</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {edition.highlights.map((h) => (
                        <li key={h} className="rounded-full bg-cream px-4 py-2 text-sm font-medium">
                          {h}
                        </li>
                      ))}
                    </ul>
                    <h3 className="mt-10 text-xl">Activities</h3>
                    {edition.activities.length > 0 ? (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-brown-soft">
                        {edition.activities.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    ) : (
                      <PlaceholderNotice className="mt-4">Activity list for this edition is being confirmed.</PlaceholderNotice>
                    )}
                    <h3 className="mt-10 text-xl">Achievements</h3>
                    {edition.achievements.length > 0 ? (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-brown-soft">
                        {edition.achievements.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    ) : (
                      <PlaceholderNotice className="mt-4">Verified achievements will be added after the event.</PlaceholderNotice>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl">Verified statistics</h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {edition.stats.map((s) => (
                        <StatCard key={s.label} label={s.label} value={s.value} source={s.value === null ? "Pending verification" : undefined} />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}

          <li className="relative pl-10 md:pl-16">
            <span aria-hidden="true" className="absolute top-0 -left-[1.35rem] grid h-11 w-11 place-items-center rounded-full border-2 border-dashed border-royal/50 bg-cream md:-left-[1.4rem] md:h-12 md:w-12">
              …
            </span>
            <div className="rounded-3xl border-2 border-dashed border-royal/25 bg-white/60 p-8 md:p-10">
              <h2 className="text-2xl text-brown-soft">Earlier editions</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-brown-soft">{earlierEditionsNote}</p>
              <p className="mt-4 text-sm text-brown-soft">
                Anandmela {eventConfig.year} is the current edition. Earlier entries will be added here as verified records are supplied.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <CTASection
        id="archive-cta"
        eyebrow="Be part of the next chapter"
        title="Write the next edition with us"
        text="Volunteer, partner or register a stall for Anandmela 2027 and help make the next archive entry one to be proud of."
      >
        <CtaLink href="/get-involved" label="Get involved" variant="marigold" />
        <CtaLink href="/gallery" label="Visit the gallery" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
