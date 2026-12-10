import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/Tracking";
import { PageHero } from "@/components/PageHero";
import StallDirectory from "@/components/StallDirectory";
import ContentIcon from "@/components/Icon";
import { CTASection, PlaceholderNotice, SectionHeader } from "@/components/ui";
import { stallCategories, stalls } from "@/data/stalls";

export const metadata: Metadata = pageMetadata({
  title: "Food & Stalls",
  description:
    "Anandmela food and stall directory: traditional snacks, refreshments, student-operated stalls, NGO and community stalls, and creative and merchandise stalls.",
  path: "/food-stalls",
});

const iconFor = ["food", "food", "workshops", "student", "community", "stall"] as const;

export default function FoodStallsPage() {
  return (
    <>
      <PageHero
        eyebrow="Food & stalls"
        title="Flavours, crafts and community"
        lead="A bazaar of traditional snacks, refreshments, student stalls, NGO and community stalls and creative merchandise, all in one lane."
        crumbs={[{ label: "Home", href: "/" }, { label: "Experience", href: "/experience" }, { label: "Food & Stalls" }]}
      >
        <CtaLink href="/stall-registration" label="Register a stall" />
        <CtaLink href="/get-involved" label="Other ways to take part" variant="ghost" />
      </PageHero>

      <section className="section" aria-labelledby="categories-title">
        <SectionHeader eyebrow="Stall categories" id="categories-title" title="Six kinds of stalls" description="Filter the directory below by category." />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stallCategories.map((c, i) => (
            <li key={c.label} className="card card-hover flex gap-5 p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald/10 text-emerald-deep">
                <ContentIcon name={iconFor[i]} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-xl">{c.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brown-soft">{c.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bandhani-bg border-y border-brown/10" aria-labelledby="directory-title">
        <div className="section">
          <SectionHeader eyebrow="Directory" id="directory-title" title="Stalls on the day" description="Stall names, operators and photographs will be published once registrations are confirmed." />
          <div className="mt-12">
            <StallDirectory stalls={stalls} />
          </div>
          <PlaceholderNotice className="mt-10">
            Stall listings above are placeholders. Authentic stall photographs and confirmed details will replace them. Food
            and hygiene requirements are published with the stall registration form.
          </PlaceholderNotice>
        </div>
      </section>

      <CTASection
        eyebrow="Open a stall"
        title="Bring your flavours to Anandmela"
        text="Students, NGOs, local businesses and community groups can apply to run a stall. Opportunities, eligibility and guidelines are on the registration page."
      >
        <CtaLink href="/stall-registration" label="Stall registration" variant="marigold" />
        <CtaLink href="/donations" label="Support the food programme" variant="ghost" className="border-cream text-cream hover:bg-cream hover:text-brown" />
      </CTASection>
    </>
  );
}
