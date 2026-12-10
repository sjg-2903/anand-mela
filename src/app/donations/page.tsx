import type { Metadata } from "next";
import { Gift, Coins, QrCode } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import ContentIcon from "@/components/Icon";
import { BandhaniDivider } from "@/components/Decor";
import { Badge, CTASection, PlaceholderNotice, SectionHeader } from "@/components/ui";
import { donationContent } from "@/data/content";
import { isConfigured, links } from "@/config/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "Donate",
  description:
    "Support Anandmela 2027 with financial contributions, materials and resources. Learn how your donation helps children from partner NGOs enjoy a day of joy.",
  path: "/donations",
});

export default function DonationsPage() {
  const donationReady = isConfigured(links.donationUrl);
  const upiReady = isConfigured(links.upiId);
  const qrReady = isConfigured(links.donationQrImageUrl);

  return (
    <>
      <PageHero
        eyebrow="Donations"
        title="Help a child's day become a memory"
        lead="Anandmela runs on generosity. Financial support, materials and resources help us create a joyful, safe and well-run day for children and families."
        crumbs={[{ label: "Home", href: "/" }, { label: "Get Involved", href: "/get-involved" }, { label: "Donate" }]}
      >
        <CtaLink
          href={links.donationUrl}
          label="Donate now"
          event="donation_cta_click"
          eventParams={{ location: "donations_page" }}
          icon={<Gift className="h-4 w-4" aria-hidden="true" />}
          pendingLabel="Payment link pending"
        />
        <CtaLink href="/contact" label="Discuss a contribution" variant="ghost" />
      </PageHero>

      <section className="section grid gap-10 lg:grid-cols-2" aria-labelledby="why-title">
        <div>
          <SectionHeader align="left" eyebrow="Why contribute?" id="why-title" title="Every rupee becomes a moment of joy" />
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-brown-soft">
            {donationContent.why.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="card p-8 md:p-10">
          <Badge tone="royal">Transparency</Badge>
          <p className="mt-5 leading-relaxed text-brown-soft">{donationContent.taxNote}</p>
        </div>
      </section>

      <BandhaniDivider className="mx-auto max-w-7xl px-5 text-marigold sm:px-8" />

      <section className="section" aria-labelledby="opps-title">
        <SectionHeader eyebrow="Donation opportunities" id="opps-title" title="Financial and in-kind support" />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="card card-hover p-8 md:p-10">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-marigold-soft text-vermilion">
              <Coins className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl">Financial support</h3>
            <ul className="mt-5 space-y-3">
              {donationContent.financial.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed text-brown-soft">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-vermilion" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </article>
          <article className="card card-hover p-8 md:p-10">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald/10 text-emerald-deep">
              <ContentIcon name="community" className="h-7 w-7" />
            </span>
            <h3 className="mt-6 text-2xl">Material & resource contributions</h3>
            <ul className="mt-5 space-y-3">
              {donationContent.inKind.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed text-brown-soft">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-emerald" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="pay-title">
        <div className="section grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <SectionHeader align="left" eyebrow="How to give" id="pay-title" title="Donate securely through official channels" />
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink
                href={links.donationUrl}
                label="Donate via payment gateway"
                event="donation_cta_click"
                eventParams={{ location: "donations_payment_block" }}
                icon={<Gift className="h-4 w-4" aria-hidden="true" />}
                pendingLabel="Payment link pending"
              />
            </div>
            {!donationReady ? (
              <PlaceholderNotice className="mt-8">
                <strong className="text-brown">Payment gateway link pending.</strong> The donation button is disabled until
                the official gateway is configured in <code className="rounded bg-cream px-1.5 py-0.5 text-xs">siteConfig.ts</code>.
              </PlaceholderNotice>
            ) : null}
          </div>

          <div className="card space-y-6 p-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">UPI</p>
              {upiReady ? (
                <p className="mt-2 font-mono text-lg break-all">{links.upiId}</p>
              ) : (
                <PlaceholderNotice className="mt-3">UPI ID to be published once the official account is confirmed.</PlaceholderNotice>
              )}
              {upiReady && links.upiPayeeName ? <p className="mt-2 text-sm text-brown-soft">Payee: {links.upiPayeeName}</p> : null}
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">QR code</p>
              <div className="mt-3 flex items-center gap-6">
                {qrReady ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={links.donationQrImageUrl} alt="Official donation QR code" width={160} height={160} loading="lazy" className="h-40 w-40 rounded-2xl border border-brown/10 bg-white p-2" />
                ) : (
                  <div role="img" aria-label="QR code placeholder. The official QR code will be added once confirmed." className="grid h-40 w-40 shrink-0 place-items-center rounded-2xl border-2 border-dashed border-royal/35 bg-cream text-center">
                    <div>
                      <QrCode className="mx-auto h-10 w-10 text-royal" aria-hidden="true" />
                      <p className="mt-2 text-xs font-semibold text-royal">QR placeholder</p>
                    </div>
                  </div>
                )}
                <p className="text-sm leading-relaxed text-brown-soft">
                  {qrReady
                    ? "Scan with any UPI app to contribute to Anandmela."
                    : "The official QR code will appear here. No payment details are shown until they are confirmed."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        id="donate-cta"
        eyebrow="Thank you"
        title="Your generosity helps a child feel seen and celebrated"
        text="Questions about a donation or a material contribution? Our coordinators will be happy to help."
      >
        <CtaLink
          href={links.donationUrl}
          label="Donate now"
          variant="marigold"
          event="donation_cta_click"
          eventParams={{ location: "donations_cta" }}
          pendingLabel="Payment link pending"
        />
        <CtaLink href="/contact" label="Contact coordinators" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
