import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import SponsorCard from "@/components/SponsorCard";
import ContentIcon from "@/components/Icon";
import { Badge, CTASection, EventFacts, PlaceholderImage, PlaceholderNotice, SectionHeader, StatCard } from "@/components/ui";
import { impactStats } from "@/data/impact";
import {
  PROPOSAL_STATUS_LABEL,
  benefitsDisclaimer,
  partnershipBenefits,
  partnershipCategoryOptions,
  partnershipOpportunities,
  sponsorshipCategories,
  supportTypeOptions,
} from "@/data/sponsors";
import { coordinators, eventConfig, links, telHref } from "@/config/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "Corporate Partnerships & Sponsorship",
  description:
    "Partner with Anandmela 2027, the student-led social impact initiative of the Social Service Forum, Ahmedabad University. Proposed partnership categories, benefits, the draft sponsorship proposal and an enquiry form.",
  path: "/sponsorship",
});

const purpose = [
  {
    title: "Our purpose",
    text: "Anandmela exists so that children from various NGOs can spend a day of colour, games, food and performance that feels entirely their own.",
  },
  {
    title: "Connection to Ahmedabad University",
    text: "Anandmela is organised by the Social Service Forum at Ahmedabad University, bringing students, clubs, alumni and the wider community onto one campus.",
  },
  {
    title: "The Social Service Forum's role",
    text: "SSF plans and leads the initiative. Student teams design the activities, coordinate volunteers, run the food and stalls and hold the stage.",
  },
  {
    title: "Why joyful experiences matter",
    text: "For many children, a day of games, craft and celebration is a rare and memorable occasion. Joy builds confidence, friendship and the belief that they can dream big.",
  },
];

export default function SponsorshipPage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate partnerships & sponsorship"
        title="Partner With Us. Create Smiles. Make an Impact."
        lead="Businesses and institutions can support a meaningful, student-led social impact initiative that brings joy, learning and community to children from partner NGOs."
        crumbs={[{ label: "Home", href: "/" }, { label: "Partnerships" }, { label: "Corporate Partnerships" }]}
        aside={
          <div className="card space-y-6 p-8">
            <Badge tone="proposed">{PROPOSAL_STATUS_LABEL}</Badge>
            <p className="font-display text-2xl font-semibold">Sponsorship proposal (Draft)</p>
            <p className="text-sm leading-relaxed text-brown-soft">
              A PDF overview of Anandmela, SSF, the event details, the social impact purpose, proposed categories and contacts.
              Marked as a draft until officially approved.
            </p>
            <CtaLink
              href={links.sponsorshipProposalUrl}
              label="Download proposal (PDF)"
              download
              event="pdf_download"
              eventParams={{ document: "sponsorship_proposal", status: "draft", location: "sponsorship_hero" }}
              icon={<Download className="h-4 w-4" aria-hidden="true" />}
              className="w-full"
            />
          </div>
        }
      >
        <CtaLink href="#enquiry" label="Send an enquiry" variant="royal" />
      </PageHero>

      {/* Status banner */}
      <div className="bg-marigold px-5 py-4 text-center text-sm font-semibold tracking-wide text-brown sm:px-8" role="note">
        Draft for discussion. All partnership categories and benefits are <span className="underline decoration-2 underline-offset-4">proposed</span> and subject to official approval and mutually agreed terms.
      </div>

      {/* B. About the initiative */}
      <section className="section" aria-labelledby="about-title">
        <SectionHeader eyebrow="About the initiative" id="about-title" title="A joyful day, rooted in service" />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {purpose.map((p, i) => (
            <article key={p.title} className="card card-hover flex gap-6 p-8">
              <span className="font-accent text-4xl text-marigold">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-brown-soft">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <EventFacts />
        </div>
      </section>

      {/* C. Verified reach */}
      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="reach-title">
        <div className="section">
          <SectionHeader
            eyebrow="Verified reach"
            id="reach-title"
            title="Our reach, in verified numbers"
            description="Figures marked “To be verified” are placeholders. They will be updated only with confirmed data from the Social Service Forum."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {impactStats.map((s) => (
              <StatCard key={s.id} label={s.label} value={s.value} description={s.description} source={s.source} />
            ))}
          </div>
        </div>
      </section>

      {/* D. Previous edition highlights */}
      <section className="section" aria-labelledby="prev-title">
        <SectionHeader
          eyebrow="Previous edition highlights"
          id="prev-title"
          title="Moments from past editions"
          description="Authentic photographs and verified achievements from earlier editions will be added here once confirmed."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {["Games zone", "Stage performance", "Community moment"].map((label) => (
            <PlaceholderImage key={label} src={null} alt={`Placeholder: ${label.toLowerCase()} from a previous edition`} ratio="aspect-[4/5]" label="Archive placeholder" note="Verified photograph to be supplied" />
          ))}
        </div>
        <PlaceholderNotice className="mt-8">
          Verified achievements from previous editions are not yet published. No outcomes or figures are claimed on this page.
        </PlaceholderNotice>
      </section>

      {/* E. Proposed sponsorship categories */}
      <section className="section pt-0" aria-labelledby="cats-title">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            align="left"
            eyebrow="Proposed sponsorship categories"
            id="cats-title"
            title="Partnership categories"
          />
          <Badge tone="proposed" className="px-4 py-2 text-[0.7rem]">
            PROPOSED — SUBJECT TO OFFICIAL APPROVAL
          </Badge>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sponsorshipCategories.map((c, i) => (
            <li key={c.name} className="flex">
              <SponsorCard category={c} index={i} />
            </li>
          ))}
        </ul>
      </section>

      {/* F. Partnership benefits */}
      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="benefits-title">
        <div className="section grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader align="left" eyebrow="Partnership benefits" id="benefits-title" title="What partners may receive" />
            <PlaceholderNotice className="mt-8">{benefitsDisclaimer}</PlaceholderNotice>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {partnershipBenefits.map((b) => (
              <li key={b.title} className="card card-hover p-6">
                <h3 className="text-lg">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brown-soft">{b.text}</p>
                <p className="mt-4 text-[0.68rem] font-semibold tracking-[0.14em] text-royal uppercase">Subject to approval</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* G. Partnership opportunities */}
      <section className="section" aria-labelledby="opps-title">
        <SectionHeader eyebrow="Partnership opportunities" id="opps-title" title="Ways to support the day" description="Support can be financial, in-kind or through people. Each opportunity is discussed and agreed with the partner." />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {partnershipOpportunities.map((o, i) => (
            <li key={o.title} className="card card-hover p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald/10 text-emerald-deep">
                <ContentIcon name={["donate", "food", "volunteer", "student", "stall", "interactive", "community"][i] as "donate"} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brown-soft">{o.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* H. Proposal download */}
      <section className="px-5 sm:px-8" aria-labelledby="proposal-title">
        <div className="bandhani-bg-dark mx-auto flex max-w-6xl flex-col items-start gap-8 rounded-[2.25rem] p-8 text-cream shadow-lift md:flex-row md:items-center md:justify-between md:p-14">
          <div className="max-w-2xl">
            <p className="eyebrow text-marigold">Sponsorship proposal · Draft</p>
            <h2 id="proposal-title" className="mt-3 text-3xl text-cream md:text-4xl">
              Download the proposal
            </h2>
            <p className="mt-4 leading-relaxed text-cream/85">
              The PDF includes the introduction to Anandmela and SSF, event details, the social impact purpose, proposed
              categories, partnership opportunities, proposed benefits, verified statistics or placeholders, and official contacts.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink
              href={links.sponsorshipProposalUrl}
              label="Download PDF"
              variant="marigold"
              download
              event="pdf_download"
              eventParams={{ document: "sponsorship_proposal", status: "draft", location: "sponsorship_band" }}
              icon={<FileText className="h-4 w-4" aria-hidden="true" />}
            />
          </div>
        </div>
      </section>

      {/* I. Enquiry form */}
      <section id="enquiry" className="section scroll-mt-28 grid gap-12 lg:grid-cols-[0.75fr_1.25fr]" aria-labelledby="enquiry-title">
        <div>
          <SectionHeader align="left" eyebrow="Sponsorship enquiry" id="enquiry-title" title="Start a conversation" />
          <p className="mt-6 leading-relaxed text-brown-soft">
            Tell us about your organisation and the kind of support you have in mind. The team will respond with next steps.
            Nothing is confirmed until an official agreement is signed.
          </p>
          <div className="mt-8 space-y-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">Official contacts</p>
            <ul className="space-y-3">
              {coordinators.map((c) => (
                <li key={c.name}>
                  <a href={telHref(c.phone)} className="font-semibold text-royal link-underline">
                    {c.name}: {c.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <EnquiryForm
          kind="sponsorship"
          heading="Sponsorship enquiry form"
          intro={`Anandmela ${eventConfig.year} · ${eventConfig.venue}`}
          categoryLabel="Partnership category"
          categoryOptions={partnershipCategoryOptions}
          supportTypeOptions={supportTypeOptions}
          showOrganisation
          showDesignation
          showContribution
          messageLabel="Message"
          messagePlaceholder="Tell us about your organisation, the kind of support you would like to offer and any timelines."
          submitLabel="Send enquiry"
          successMessage="Thank you for your interest in partnering with Anandmela. The team will review your enquiry and respond using your contact details. No partnership is confirmed until an official agreement is in place."
        />
      </section>

      <CTASection
        id="sponsor-cta"
        eyebrow="Create smiles together"
        title="Make an impact that children will remember"
        text="Speak with the coordinators or download the draft proposal to explore how your organisation can take part."
      >
        <CtaLink href="/contact" label="Contact the coordinators" variant="marigold" />
        <CtaLink href="/alumni-connect" label="Alumni connect" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
