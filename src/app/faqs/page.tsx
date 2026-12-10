import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import { CTASection } from "@/components/ui";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Anandmela 2027: what it is, who organises it, when and where it takes place, how to volunteer, register a stall, donate, partner and contact the coordinators.",
  path: "/faqs",
});

export default function FAQsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero
        eyebrow="FAQs"
        title="Questions, answered"
        lead="Verified answers to the questions we hear most often. Anything still pending is marked clearly, and the coordinators are always happy to help."
        crumbs={[{ label: "Home", href: "/" }, { label: "Explore" }, { label: "FAQs" }]}
      >
        <CtaLink href="/contact" label="Contact the coordinators" />
      </PageHero>

      <section className="section max-w-5xl" aria-label="Frequently asked questions">
        <FAQAccordion items={faqs} defaultOpenId="what" />
      </section>

      <CTASection
        id="faq-cta"
        eyebrow="Still curious?"
        title="We are happy to help"
        text="Reach out to the official coordinators or send a message through the contact form."
      >
        <CtaLink href="/contact" label="Contact us" variant="marigold" />
      </CTASection>
    </>
  );
}
