import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import ContentIcon from "@/components/Icon";
import { ArchFrame, Rangoli } from "@/components/Decor";
import { CTASection, Badge, PlaceholderImage, PlaceholderNotice, SectionHeader } from "@/components/ui";
import { performanceCategories, performanceSchedule, scheduleNote } from "@/data/performances";

export const metadata: Metadata = pageMetadata({
  title: "Cultural Performances",
  description:
    "Anandmela cultural performances: music, dance, traditional folk performances, student acts, children's participation and special stage events, with the editable schedule.",
  path: "/cultural-performances",
});

const iconFor = ["performances", "performances", "community", "student", "community", "interactive"] as const;

export default function CulturalPerformancesPage() {
  return (
    <>
      <PageHero
        eyebrow="Cultural performances"
        title="A stage where confidence grows"
        lead="Music, dance and folk expression from students, children and cultural groups, on a stage shared by the whole Anandmela community."
        crumbs={[{ label: "Home", href: "/" }, { label: "Experience", href: "/experience" }, { label: "Cultural Performances" }]}
        aside={
          <ArchFrame>
            <PlaceholderImage
              src={null}
              alt="Placeholder: performers on the Anandmela stage"
              ratio="aspect-[4/5]"
              label="Authentic photograph to be supplied"
              note="Illustrative placeholder for stage photography."
              className="rounded-none border-0 shadow-none"
            />
          </ArchFrame>
        }
      >
        <CtaLink href="/contact" label="Share your act" />
        <CtaLink href="/get-involved" label="Get involved" variant="ghost" />
      </PageHero>

      <section className="section" aria-labelledby="types-title">
        <SectionHeader eyebrow="The programme" id="types-title" title="Types of performances" />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {performanceCategories.map((c, i) => (
            <li key={c.label} className="card card-hover relative overflow-hidden p-7">
              <Rangoli className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 text-marigold/20" />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-vermilion/10 text-vermilion">
                <ContentIcon name={iconFor[i]} className="h-6 w-6" />
              </span>
              <h3 className="relative mt-5 text-xl">{c.label}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-brown-soft">{c.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="schedule-title">
        <div className="section">
          <SectionHeader
            eyebrow="Editable schedule"
            id="schedule-title"
            title="Performance schedule"
            description={scheduleNote}
          />
          <div className="mt-12 overflow-x-auto rounded-3xl border border-brown/10 bg-white shadow-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Anandmela 2027 performance schedule. Times and performers are to be announced.</caption>
              <thead className="bg-royal text-cream">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Time</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Performance</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Performer</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Category</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Stage</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brown/10">
                {performanceSchedule.map((row) => (
                  <tr key={row.id} className="transition hover:bg-cream/70">
                    <td className="px-5 py-4 text-brown-soft">{row.time ?? "To be announced"}</td>
                    <td className="px-5 py-4 text-brown-soft">{row.title ?? "To be announced"}</td>
                    <td className="px-5 py-4 text-brown-soft">{row.performer ?? "To be announced"}</td>
                    <td className="px-5 py-4">
                      <Badge tone="royal">{row.category}</Badge>
                    </td>
                    <td className="px-5 py-4 text-brown-soft">{row.stage ?? "To be confirmed"}</td>
                    <td className="px-5 py-4">
                      <Badge tone="marigold">{row.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PlaceholderNotice className="mt-8">
            Performer names and timings are not yet published and are shown as “To be announced”. Update{" "}
            <code className="rounded bg-cream px-1.5 py-0.5 text-xs">src/data/performances.ts</code> once confirmed.
          </PlaceholderNotice>
        </div>
      </section>

      <CTASection
        eyebrow="Share your talent"
        title="Want to perform on the Anandmela stage?"
        text="Students, clubs and children's groups interested in performing can share their interest with the coordinators. Performance opportunities will be confirmed by SSF."
      >
        <CtaLink href="/contact" label="Contact the coordinators" variant="marigold" />
        <CtaLink href="/volunteer" label="Volunteer backstage" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
