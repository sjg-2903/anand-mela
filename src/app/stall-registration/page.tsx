import type { Metadata } from "next";
import { CircleCheck, Store } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import ContentIcon from "@/components/Icon";
import { CTASection, PlaceholderNotice, SectionHeader } from "@/components/ui";
import { stallCategories } from "@/data/stalls";
import { stallContent } from "@/data/content";
import { isConfigured, links } from "@/config/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "Stall Registration",
  description:
    "Register a stall at Anandmela 2027: opportunities, eligibility, participation guidelines and stall categories for students, NGOs, local businesses and community groups.",
  path: "/stall-registration",
});

const iconFor = ["food", "food", "workshops", "student", "community", "stall"] as const;

export default function StallRegistrationPage() {
  return (
    <>
      <PageHero
        eyebrow="Stall registration"
        title="Open a stall at Anandmela"
        lead="Food, refreshments, crafts, merchandise and community stalls bring the bazaar to life. Explore the opportunities and guidelines below before you register."
        crumbs={[{ label: "Home", href: "/" }, { label: "Get Involved", href: "/get-involved" }, { label: "Register a Stall" }]}
        aside={
          <div className="card flex flex-col items-center gap-4 p-10 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-3xl bg-emerald/10 text-emerald-deep">
              <Store className="h-10 w-10" aria-hidden="true" />
            </span>
            <p className="font-display text-2xl font-semibold">Stall registration</p>
            <p className="text-sm text-brown-soft">Registration details are confirmed by the Social Service Forum.</p>
          </div>
        }
      >
        <CtaLink
          href={links.stallRegistrationUrl}
          label="Register a stall"
          event="registration_cta_click"
          eventParams={{ form: "stall", location: "stall_page" }}
          pendingLabel="Registration link pending"
        />
        <CtaLink href="/contact" label="Ask a question" variant="ghost" />
      </PageHero>

      {!isConfigured(links.stallRegistrationUrl) ? (
        <section className="section pt-10 pb-0">
          <PlaceholderNotice>
            <strong className="text-brown">Stall registration link pending.</strong> The official form link will be enabled
            here once confirmed. Set <code className="rounded bg-cream px-1.5 py-0.5 text-xs">stallRegistrationUrl</code> in
            src/config/siteConfig.ts.
          </PlaceholderNotice>
        </section>
      ) : null}

      <section className="section grid gap-8 lg:grid-cols-2" aria-labelledby="opp-title">
        <div className="card p-8 md:p-10">
          <h2 id="opp-title" className="text-2xl">
            Stall opportunities
          </h2>
          <ul className="mt-6 space-y-4">
            {stallContent.opportunities.map((o) => (
              <li key={o} className="flex gap-3 leading-relaxed text-brown-soft">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald" aria-hidden="true" />
                {o}
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-8 md:p-10" aria-labelledby="elig-title">
          <h2 id="elig-title" className="text-2xl">
            Eligibility
          </h2>
          <ul className="mt-6 space-y-4">
            {stallContent.eligibility.map((o) => (
              <li key={o} className="flex gap-3 leading-relaxed text-brown-soft">
                <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-marigold" aria-hidden="true" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="cat-title">
        <div className="section">
          <SectionHeader eyebrow="Categories" id="cat-title" title="Stall categories" description="Choose the category that best describes your stall." />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stallCategories.map((c, i) => (
              <li key={c.label} className="card card-hover flex gap-5 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald/10 text-emerald-deep">
                  <ContentIcon name={iconFor[i]} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg">{c.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brown-soft">{c.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section grid gap-8 lg:grid-cols-[1.1fr_0.9fr]" aria-labelledby="guide-title">
        <div className="card p-8 md:p-10">
          <h2 id="guide-title" className="text-2xl">
            Participation guidelines
          </h2>
          <ol className="mt-6 list-decimal space-y-4 pl-5 leading-relaxed text-brown-soft marker:font-semibold marker:text-vermilion">
            {stallContent.guidelines.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ol>
        </div>
        <PlaceholderNotice className="self-start">
          <strong className="text-brown">Fees and approval policy.</strong> {stallContent.pricingNote}
        </PlaceholderNotice>
      </section>

      <CTASection
        id="stall-cta"
        eyebrow="Ready to open your stall?"
        title="Bring flavour, craft and community to the day"
        text="Once registration opens, the official form will be linked here. Until then, the coordinators can answer your questions."
      >
        <CtaLink
          href={links.stallRegistrationUrl}
          label="Register a stall"
          variant="marigold"
          event="registration_cta_click"
          eventParams={{ form: "stall", location: "stall_cta" }}
          pendingLabel="Registration link pending"
        />
        <CtaLink href="/contact" label="Contact coordinators" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
