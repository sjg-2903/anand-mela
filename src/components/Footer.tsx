import Link from "next/link";
import { Calendar, Clock, Globe, MapPin, Phone, Mail } from "lucide-react";
import {
  brandAssets,
  contactConfig,
  coordinators,
  eventConfig,
  footerQuickLinks,
  links,
  socialLinks,
  telHref,
} from "@/config/siteConfig";
import { CtaLink } from "@/components/Tracking";
import { BandhaniDivider } from "@/components/Decor";

const headingClass = "font-accent text-xl italic text-marigold";

/** Site-wide footer: organisers, quick links, event details, coordinators, socials and registration links. */
export default function Footer() {
  const year = eventConfig.year;

  return (
    <footer className="bandhani-bg-dark text-cream">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-bold tracking-wide">ANANDMELA {year}</p>
            <p className="mt-2 font-accent text-lg italic text-marigold">{eventConfig.brandTagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-cream/80">{eventConfig.description}</p>

            <div className="mt-6 space-y-3 text-sm">
              <p className="flex items-center gap-3">
                {brandAssets.ssfLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={brandAssets.ssfLogo} alt={brandAssets.ssfLogoAlt} className="h-9 w-auto" loading="lazy" />
                ) : (
                  <span className="rounded-md border border-dashed border-cream/40 px-2 py-1 text-xs font-semibold tracking-wide" title="SSF logo to be supplied">
                    SSF
                  </span>
                )}
                <span>
                  <span className="block font-semibold">Social Service Forum (SSF)</span>
                  <span className="block text-cream/70">{eventConfig.institution}</span>
                </span>
              </p>
            </div>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className={headingClass}>Quick links</h2>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 md:grid-cols-1">
              {footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block rounded-md py-0.5 text-cream/85 transition hover:translate-x-1 hover:text-marigold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={headingClass}>Event details</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                <span>{eventConfig.date}</span>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                <span>{eventConfig.venue}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                <span>{eventConfig.timings}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                {contactConfig.email ? (
                  <a href={`mailto:${contactConfig.email}`} className="break-all hover:text-marigold">
                    {contactConfig.email}
                  </a>
                ) : (
                  <span className="text-cream/70">{contactConfig.emailPendingLabel}</span>
                )}
              </li>
            </ul>
          </div>

          <div>
            <h2 className={headingClass}>Coordinators</h2>
            <ul className="mt-5 space-y-4 text-sm">
              {coordinators.map((c) => (
                <li key={c.name}>
                  <p className="font-semibold">{c.name}</p>
                  <a
                    href={telHref(c.phone)}
                    className="mt-1 inline-flex items-center gap-2 text-cream/85 transition hover:text-marigold"
                  >
                    <Phone className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
                    {c.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-cream/15 pt-10 md:grid-cols-2">
          <div>
            <h2 className={headingClass}>Follow Anandmela</h2>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm">
              {socialLinks.map((s) => (
                <li key={s.platform}>
                  {s.url ? (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 transition hover:border-marigold hover:text-marigold"
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      {s.label}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-cream/30 px-4 py-2 text-cream/60">
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      {s.label} · link pending
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={headingClass}>Register &amp; support</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <CtaLink
                href={links.volunteerRegistrationUrl}
                label="Volunteer"
                variant="marigold"
                className="min-h-10 px-5 py-2 text-xs"
                event="registration_cta_click"
                eventParams={{ location: "footer", form: "volunteer" }}
              />
              <CtaLink
                href={links.stallRegistrationUrl}
                label="Register a stall"
                variant="ghost"
                className="min-h-10 border-cream text-cream px-5 py-2 text-xs hover:bg-cream hover:text-brown"
                event="registration_cta_click"
                eventParams={{ location: "footer", form: "stall" }}
              />
              <CtaLink
                href={links.donationUrl}
                label="Donate"
                variant="ghost"
                className="min-h-10 border-cream text-cream px-5 py-2 text-xs hover:bg-cream hover:text-brown"
                event="donation_cta_click"
                eventParams={{ location: "footer" }}
              />
            </div>
          </div>
        </div>

        <BandhaniDivider className="mt-14 text-marigold" />

        <div className="mt-6 flex flex-col gap-3 text-xs text-cream/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Social Service Forum (SSF), {eventConfig.institution}. All rights reserved.
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/faqs" className="hover:text-marigold">
              FAQs
            </Link>
            <Link href="/contact" className="hover:text-marigold">
              Contact
            </Link>
            <Link href="/sitemap.xml" className="hover:text-marigold">
              Sitemap
            </Link>
            <span>{eventConfig.brandTagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
