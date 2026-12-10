import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import ContentIcon from "@/components/Icon";
import EnquiryForm from "@/components/EnquiryForm";
import { ArchFrame, Rangoli } from "@/components/Decor";
import { Badge, PlaceholderImage, PlaceholderNotice, SectionHeader } from "@/components/ui";
import { alumniContent } from "@/data/content";
import { alumniInterestOptions } from "@/data/sponsors";
import { isConfigured, links } from "@/config/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "Alumni Connect",
  description:
    "Alumni of Ahmedabad University: sponsor activities, contribute resources, mentor student teams, operate stalls, volunteer and participate through your business at Anandmela 2027.",
  path: "/alumni-connect",
});

const waysIcons = ["donate", "stall", "community", "stall", "volunteer", "corporate"] as const;

export default function AlumniConnectPage() {
  return (
    <>
      <PageHero
        eyebrow="Alumni connect"
        title={alumniContent.headline}
        lead={alumniContent.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: "Get Involved", href: "/get-involved" }, { label: "Alumni Connect" }]}
        aside={
          <ArchFrame>
            <PlaceholderImage
              src={null}
              alt="Placeholder: alumni and student volunteers together"
              ratio="aspect-[4/5]"
              label="Authentic photograph to be supplied"
              note="Illustrative placeholder for alumni photography."
              className="rounded-none border-0 shadow-none"
            />
          </ArchFrame>
        }
      >
        <CtaLink href="#alumni-enquiry" label="Share your interest" />
        {isConfigured(links.alumniFormUrl) ? (
          <CtaLink href={links.alumniFormUrl} label="Alumni registration form" variant="ghost" event="registration_cta_click" eventParams={{ form: "alumni" }} />
        ) : null}
      </PageHero>

      <section className="section relative" aria-labelledby="ways-title">
        <Rangoli className="pointer-events-none absolute -left-16 top-0 hidden h-64 w-64 text-marigold/25 md:block" />
        <SectionHeader eyebrow="How you can take part" id="ways-title" title="Six ways alumni contribute" />
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {alumniContent.ways.map((w, i) => (
            <li key={w.title} className="card card-hover p-8">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-royal/10 text-royal">
                <ContentIcon name={waysIcons[i]} className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-2xl">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-brown-soft">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="corp-title">
        <div className="section grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge tone="royal">Corporate introductions</Badge>
            <h2 id="corp-title" className="mt-5 text-3xl md:text-4xl">
              Bring your organisation into the story
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brown-soft">{alumniContent.corporateNote}</p>
            <div className="mt-8">
              <CtaLink href="/sponsorship" label="Explore partnership categories" variant="royal" />
            </div>
          </div>
          <PlaceholderNotice>
            <strong className="text-brown">Partnership details are proposed.</strong> Partnership categories and benefits are
            subject to official approval and mutually agreed terms.
          </PlaceholderNotice>
        </div>
      </section>

      <section id="alumni-enquiry" className="section scroll-mt-28 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="form-intro">
        <div>
          <SectionHeader align="left" eyebrow="Alumni enquiry" id="form-intro" title="Tell us how you would like to help" />
          <p className="mt-6 leading-relaxed text-brown-soft">
            Share a few details and the coordinators will get back to you. Your enquiry is stored securely and used only to
            respond to you.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-brown-soft">
            <li>
              <span className="font-semibold text-brown">Coordinator contact: </span>see the Contact page for official phone numbers.
            </li>
          </ul>
        </div>
        <EnquiryForm
          kind="alumni"
          heading="Alumni enquiry form"
          intro="Fields marked with an asterisk are required."
          categoryLabel="How would you like to take part?"
          categoryOptions={alumniInterestOptions}
          detailsLabel="Batch year or programme"
          detailsPlaceholder="For example: Class of 2019"
          messageLabel="Anything you would like us to know"
          messagePlaceholder="Share your interests, availability or ideas"
          submitLabel="Send alumni enquiry"
          successMessage="Thank you for reaching out. A coordinator will contact you using the details you provided."
        />
      </section>
    </>
  );
}
