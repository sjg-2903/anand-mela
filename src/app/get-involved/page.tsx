import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import ContentIcon from "@/components/Icon";
import { Mandala } from "@/components/Decor";
import { CTASection, SectionHeader } from "@/components/ui";
import { getInvolvedCards } from "@/data/content";

export const metadata: Metadata = pageMetadata({
  title: "Get Involved",
  description:
    "Ways to take part in Anandmela 2027: volunteer, register a stall, donate, alumni participation, corporate partnerships and NGO participation.",
  path: "/get-involved",
});

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Every hand makes the mela"
        lead="Whether you are a student, alumnus, neighbour, NGO representative, business or friend of the university, there is a way for you to help Anandmela shine."
        crumbs={[{ label: "Home", href: "/" }, { label: "Get Involved" }]}
      >
        <CtaLink href="/volunteer" label="Volunteer" />
        <CtaLink href="/contact" label="Ask a question" variant="ghost" />
      </PageHero>

      <section className="section relative" aria-labelledby="cards-title">
        <Mandala className="pointer-events-none absolute -top-10 -right-20 hidden h-80 w-80 text-royal/10 lg:block" />
        <SectionHeader eyebrow="Choose your way" id="cards-title" title="Six ways to contribute" description="Each path has its own page with the details, next steps and contacts." />
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {getInvolvedCards.map((card) => (
            <li key={card.id} className="card card-hover flex h-full flex-col p-8">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-marigold-soft text-vermilion">
                <ContentIcon name={card.icon as "volunteer"} className="h-7 w-7" />
              </span>
              <h2 className="mt-6 text-2xl">{card.title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-brown-soft">{card.text}</p>
              <Link href={card.href} className="mt-7 inline-flex w-fit items-center gap-2 font-semibold text-royal link-underline">
                {card.cta}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CTASection
        eyebrow="Not sure where to start?"
        title="Talk to the coordinators"
        text="Our official coordinators are happy to help you find the right role for your skills, time and interests."
      >
        <CtaLink href="/contact" label="Contact us" variant="marigold" />
        <CtaLink href="/faqs" label="Read the FAQs" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
