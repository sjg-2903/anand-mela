import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import ContentIcon from "@/components/Icon";
import { ArchFrame, Mandala } from "@/components/Decor";
import { CTASection, PlaceholderImage, PlaceholderNotice, SectionHeader, Badge } from "@/components/ui";
import { ssfContent } from "@/data/content";
import { eventConfig } from "@/config/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "About the Social Service Forum (SSF)",
  description:
    "The Social Service Forum (SSF) at Ahmedabad University: its vision, mission and values, student-led initiatives, community engagement, NGO collaborations and student volunteer opportunities.",
  path: "/about-ssf",
});

const pillars = [
  { icon: "student", title: "Student-led initiatives", text: ssfContent.studentLed },
  { icon: "community", title: "Community engagement", text: ssfContent.communityEngagement },
  { icon: "ngo", title: "NGO collaborations", text: ssfContent.ngoCollaborations },
  { icon: "volunteer", title: "Student volunteer opportunities", text: ssfContent.volunteerOpportunities },
];

export default function AboutSSFPage() {
  return (
    <>
      <PageHero
        eyebrow="About the organisers"
        title="The Social Service Forum"
        lead={ssfContent.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: "About SSF" }]}
        aside={
          <ArchFrame>
            <PlaceholderImage
              src={null}
              alt="Placeholder: Social Service Forum team photograph"
              ratio="aspect-[4/5]"
              label="Photo to be supplied"
              note={`Social Service Forum, ${eventConfig.institution}. Authentic team photograph to be supplied.`}
              className="rounded-none border-0 shadow-none"
            />
          </ArchFrame>
        }
      >
        <CtaLink href="/about-anandmela" label="About Anandmela" />
        <CtaLink href="/volunteer" label="Volunteer with SSF" variant="ghost" />
      </PageHero>

      <section className="section">
        <PlaceholderNotice>
          <strong className="text-brown">Draft copy.</strong> {ssfContent.draftNote}{" "}
          <Badge tone="proposed" className="ml-1">
            Pending SSF review
          </Badge>
        </PlaceholderNotice>
      </section>

      <section className="relative overflow-hidden pb-16" aria-labelledby="vision-title">
        <Mandala className="pointer-events-none absolute -right-24 top-0 hidden h-96 w-96 text-marigold/20 lg:block" />
        <div className="section grid gap-6 pt-0 md:grid-cols-2">
          <article className="card card-hover p-8 md:p-10">
            <ContentIcon name="ngo" className="h-8 w-8 text-vermilion" />
            <h2 id="vision-title" className="mt-5 text-3xl">
              Our vision
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-brown-soft">{ssfContent.vision}</p>
          </article>
          <article className="card card-hover bg-royal p-8 text-cream md:p-10">
            <ContentIcon name="community" className="h-8 w-8 text-marigold" />
            <h2 className="mt-5 text-3xl text-cream">Our mission</h2>
            <ul className="mt-5 space-y-4 text-cream/90">
              {ssfContent.mission.map((m) => (
                <li key={m} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-marigold" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <SectionHeader eyebrow="What guides us" id="values-title" title="Our values" description="Five principles shape how SSF plans, leads and celebrates." />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {ssfContent.values.map((v, i) => (
            <li key={v.title} className="card card-hover p-6 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-marigold-soft font-accent text-xl text-vermilion">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brown-soft">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bandhani-bg border-y border-brown/10 py-16 md:py-24" aria-labelledby="pillars-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader eyebrow="How SSF works" id="pillars-title" title="Four ways SSF makes a difference" />
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {pillars.map((p) => (
              <li key={p.title} className="card card-hover flex gap-6 p-7 md:p-9">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-emerald/10 text-emerald-deep">
                  <ContentIcon name={p.icon as "student"} className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="text-2xl">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-brown-soft">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        id="ssf-cta"
        eyebrow="Join the forum's work"
        title="Students, alumni and partners are invited to take part"
        text="Whether you lead, volunteer, mentor or support, there is a place for you in SSF's work and in Anandmela."
      >
        <CtaLink href="/volunteer" label="Volunteer" variant="marigold" />
        <CtaLink href="/contact" label="Contact the team" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
