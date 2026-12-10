import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import Mascot from "@/components/Mascot";
import { CTASection, PlaceholderNotice, SectionHeader, Badge } from "@/components/ui";
import { volunteerContent } from "@/data/content";
import { coordinators, isConfigured, links, telHref } from "@/config/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "Volunteer Registration",
  description:
    "Volunteer for Anandmela 2027: why volunteer, responsibilities, benefits and team areas, with the official registration link.",
  path: "/volunteer",
});

export default function VolunteerPage() {
  const registrationReady = isConfigured(links.volunteerRegistrationUrl);

  return (
    <>
      <PageHero
        eyebrow="Volunteer registration"
        title="Give your time. Gain a community."
        lead="Volunteers are the heart of Anandmela. They welcome children, support activities, look after guests and make sure that every corner of the day feels like a celebration."
        crumbs={[{ label: "Home", href: "/" }, { label: "Get Involved", href: "/get-involved" }, { label: "Volunteer" }]}
        aside={
          <div className="flex justify-center">
            <Mascot size="lg" caption />
          </div>
        }
      >
        <CtaLink
          href={links.volunteerRegistrationUrl}
          label="Register to volunteer"
          event="registration_cta_click"
          eventParams={{ form: "volunteer", location: "volunteer_page" }}
          pendingLabel="Registration link pending"
        />
        <CtaLink href="/contact" label="Ask the coordinators" variant="ghost" />
      </PageHero>

      {!registrationReady ? (
        <section className="section pt-10 pb-0">
          <PlaceholderNotice>
            <strong className="text-brown">Volunteer registration link pending.</strong> The official registration link will
            appear here once it is confirmed by SSF. Until then, the registration button is disabled so that no unofficial
            form is ever linked. Set the URL in <code className="rounded bg-cream px-1.5 py-0.5 text-xs">src/config/siteConfig.ts</code>.
          </PlaceholderNotice>
        </section>
      ) : null}

      <section className="section grid gap-10 lg:grid-cols-2" aria-labelledby="why-title">
        <div>
          <SectionHeader align="left" eyebrow="Why volunteer?" id="why-title" title="Because childhood joy is worth protecting" />
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-brown-soft">
            {volunteerContent.why.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="card p-8 md:p-10" aria-labelledby="resp-title">
          <h2 id="resp-title" className="text-2xl">
            Volunteer responsibilities
          </h2>
          <ul className="mt-6 space-y-4">
            {volunteerContent.responsibilities.map((r) => (
              <li key={r} className="flex gap-3 leading-relaxed text-brown-soft">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="benefits-title">
        <div className="section">
          <SectionHeader eyebrow="Benefits of participation" id="benefits-title" title="What you take away" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {volunteerContent.benefits.map((b, i) => (
              <li key={b} className="card card-hover flex gap-5 p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-vermilion font-accent text-lg text-cream">{i + 1}</span>
                <p className="text-lg leading-relaxed">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <SectionHeader eyebrow="Team & departments" id="team-title" title="Where you could serve" description={volunteerContent.teamNote} />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {volunteerContent.teamAreas.map((t) => (
            <li key={t.name} className="card card-hover p-6">
              <Badge tone="royal">Team area</Badge>
              <h3 className="mt-4 text-xl">{t.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brown-soft">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section pt-0" aria-labelledby="coord-title">
        <div className="card flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h2 id="coord-title" className="text-2xl">
              Questions before you register?
            </h2>
            <p className="mt-2 text-brown-soft">Speak with an official coordinator.</p>
          </div>
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {coordinators.map((c) => (
              <li key={c.name}>
                <a href={telHref(c.phone)} className="btn btn-ghost w-full min-h-11 px-5 py-2 text-xs sm:w-auto">
                  {c.name} · {c.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        id="volunteer-cta"
        eyebrow="Join the team"
        title="Ready to be part of Anandmela 2027?"
        text="Register through the official form when it opens, or reach out to the coordinators first."
      >
        <CtaLink
          href={links.volunteerRegistrationUrl}
          label="Register to volunteer"
          variant="marigold"
          event="registration_cta_click"
          eventParams={{ form: "volunteer", location: "volunteer_cta" }}
          pendingLabel="Registration link pending"
        />
        <CtaLink href="/contact" label="Contact us" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
