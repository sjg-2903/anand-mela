import type { Metadata } from "next";
import { Calendar, Clock, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import { Badge, PlaceholderNotice, SectionHeader } from "@/components/ui";
import { contactTopicOptions } from "@/data/sponsors";
import { contactConfig, coordinators, eventConfig, socialLinks, telHref } from "@/config/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact the Anandmela 2027 coordinators: Akshay Gothi, Aarchi Bhanushali and Aradhya Somani. Venue, date, timings, social channels and an enquiry form for the Social Service Forum, Ahmedabad University.",
  path: "/contact",
});

export default function ContactPage() {
  const { mapEmbedUrl, mapLink, email, emailPendingLabel, venueNote } = contactConfig;

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We would love to hear from you"
        lead="Reach our official coordinators by phone, send an enquiry, or find us on campus at AMSOM, East Campus, Ahmedabad University."
        crumbs={[{ label: "Home", href: "/" }, { label: "Explore" }, { label: "Contact" }]}
      >
        <CtaLink href={telHref(coordinators[0].phone)} label={`Call ${coordinators[0].name}`} />
        <CtaLink href="#enquiry" label="Send a message" variant="ghost" />
      </PageHero>

      <section className="section grid gap-10 lg:grid-cols-[1fr_1fr]" aria-label="Event details and contacts">
        {/* Event & venue */}
        <div className="space-y-8">
          <div className="card p-8 md:p-10">
            <SectionHeader align="left" eyebrow="Event details" title={`${eventConfig.title}`} />
            <dl className="mt-8 space-y-6">
              <div className="flex gap-4">
                <Calendar className="mt-1 h-5 w-5 shrink-0 text-vermilion" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">Date</dt>
                  <dd className="mt-1 font-semibold">{eventConfig.date}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-vermilion" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">Timings</dt>
                  <dd className="mt-1 font-semibold">{eventConfig.timings}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-vermilion" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">Venue</dt>
                  <dd className="mt-1 font-semibold">{eventConfig.venue}</dd>
                  {mapLink ? (
                    <a href={mapLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-royal link-underline">
                      Open in Google Maps <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-brown-soft">Directions link pending. {venueNote}</p>
                  )}
                </div>
              </div>
            </dl>
          </div>

          {/* Map */}
          <div>
            {mapEmbedUrl ? (
              <iframe
                src={mapEmbedUrl}
                title={`Map showing ${eventConfig.venueShort}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full rounded-3xl border border-brown/10 shadow-card"
              />
            ) : (
              <div role="img" aria-label="Map embed placeholder for the AMSOM, East Campus venue" className="photo-frame relative grid aspect-[4/3] place-items-center bandhani-bg text-center">
                <div className="px-6">
                  <Badge tone="marigold">Map placeholder</Badge>
                  <p className="mt-4 font-display text-xl font-semibold">{eventConfig.venueShort}</p>
                  <p className="mt-2 text-sm text-brown-soft">Map embed to be added once the official location link is supplied.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Coordinators & channels */}
        <div className="space-y-8">
          <div>
            <SectionHeader align="left" eyebrow="Official coordinators" title="Speak with the team" />
            <ul className="mt-8 grid gap-5">
              {coordinators.map((c) => (
                <li key={c.name} className="card card-hover flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-vermilion font-accent text-xl text-cream">
                      {c.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-display text-xl font-semibold">{c.name}</p>
                      <p className="text-sm text-brown-soft">{c.role}</p>
                    </div>
                  </div>
                  <a href={telHref(c.phone)} className="btn btn-royal min-h-11 px-5 py-2.5 text-sm">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {c.phone}
                    <span className="sr-only">— call {c.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="card space-y-6 p-8">
            <div className="flex items-start gap-4">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-vermilion" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">Email</p>
                {email ? (
                  <a href={`mailto:${email}`} className="mt-1 block font-semibold text-royal link-underline break-all">
                    {email}
                  </a>
                ) : (
                  <PlaceholderNotice className="mt-2">{emailPendingLabel}</PlaceholderNotice>
                )}
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Share2 className="mt-1 h-5 w-5 shrink-0 text-vermilion" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">Social media</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {socialLinks.map((s) =>
                    s.url ? (
                      <li key={s.platform}>
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border border-brown/15 px-4 py-2 text-sm font-medium transition hover:border-royal hover:text-royal">
                          {s.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ) : (
                      <li key={s.platform}>
                        <span aria-disabled="true" className="inline-flex rounded-full border border-dashed border-brown/25 px-4 py-2 text-sm text-brown-soft">
                          {s.label} · link pending
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="enquiry" className="section scroll-mt-28 pt-0" aria-labelledby="contact-form-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeader align="left" eyebrow="Contact enquiry" id="contact-form-title" title="Send us a message" />
            <p className="mt-6 leading-relaxed text-brown-soft">
              Choose a topic and share your question. Our team will respond using the contact details you provide.
            </p>
            <div className="mt-8">
              <CtaLink href="/faqs" label="Read the FAQs" variant="ghost" />
            </div>
          </div>
          <EnquiryForm
            kind="contact"
            heading="Contact enquiry form"
            categoryLabel="Topic"
            categoryOptions={contactTopicOptions}
            showOrganisation
            messageLabel="Your message"
            messagePlaceholder="How can we help?"
            submitLabel="Send message"
            successMessage="Thank you for getting in touch. The coordinators will respond using the details you provided."
          />
        </div>
      </section>
    </>
  );
}
