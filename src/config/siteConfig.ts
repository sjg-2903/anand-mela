/**
 * ANANDMELA — central, editable configuration.
 *
 * Future SSF teams should update this file (and the files in src/data/) rather than
 * editing page components. Every value marked "" is a placeholder: the website will
 * show a clearly labelled "pending" state instead of linking to a fake destination.
 */

/** Public site URL (used for canonical URLs, sitemap and social sharing). Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

/** Core event information. All pages read from here. */
export const eventConfig = {
  year: 2027,
  title: "Anandmela 2027",
  headline: "ANANDMELA 2027 – A Celebration of Culture, Joy & Togetherness",
  supportingLine: "Where India's vibrant traditions meet the joy of childhood.",
  primaryTagline: "Where Joy Finds Its Way",
  brandTagline: "Where Joy Finds Its Way.",
  theme: "A Celebration of Culture, Joy & Togetherness",
  date: "25 January 2027",
  isoDate: "2027-01-25",
  startISO: "2027-01-25T08:00:00+05:30",
  endISO: "2027-01-25T18:00:00+05:30",
  timings: "8:00 AM – 6:00 PM",
  venue: "AMSOM, East Campus, Ahmedabad University",
  venueShort: "AMSOM, East Campus",
  city: "Ahmedabad",
  country: "IN",
  organiser: "Social Service Forum (SSF)",
  organiserShort: "SSF",
  institution: "Ahmedabad University",
  description:
    "Anandmela 2027 is the flagship social impact initiative of the Social Service Forum (SSF), Ahmedabad University. A celebration of culture, joy and togetherness on 25 January 2027 at AMSOM, East Campus.",
};

/** Official event coordinators / hosts. Phone numbers are rendered as click-to-call links. */
export const coordinators: { name: string; role: string; phone: string }[] = [
  { name: "Akshay Gothi", role: "Official Coordinator & Host", phone: "+91 91063 86995" },
  { name: "Aarchi Bhanushali", role: "Official Coordinator & Host", phone: "+91 97270 18754" },
  { name: "Aradhya Somani", role: "Official Coordinator & Host", phone: "+91 70737 39291" },
];

/** Contact details. Email and map are placeholders until officially supplied. */
export const contactConfig = {
  email: "", // e.g. "anandmela@example.edu" — leave "" until confirmed
  emailPendingLabel: "Official email address to be confirmed by SSF",
  mapEmbedUrl: "", // Google Maps embed <iframe src> URL once supplied
  mapLink: "", // Public Google Maps link to the venue once supplied
  venueNote: "Venue details and directions will be shared closer to the date.",
};

/** Social media. Leave url "" until the official account is supplied. */
export const socialLinks: { platform: "instagram" | "facebook" | "linkedin" | "youtube"; label: string; url: string }[] = [
  { platform: "instagram", label: "Instagram", url: "" },
  { platform: "facebook", label: "Facebook", url: "" },
  { platform: "linkedin", label: "LinkedIn", url: "" },
  { platform: "youtube", label: "YouTube", url: "" },
];

/** External registration, donation and document links. "" = not yet configured (CTA is disabled). */
export const links = {
  volunteerRegistrationUrl: "",
  stallRegistrationUrl: "",
  donationUrl: "", // payment gateway / donation page
  upiId: "", // UPI VPA, e.g. name@bank — leave blank until approved
  upiPayeeName: "", // Payee name shown with the UPI ID
  donationQrImageUrl: "", // QR code image path or URL
  sponsorshipProposalUrl: "/api/sponsorship-proposal", // generated PDF (marked DRAFT)
  alumniFormUrl: "", // optional external alumni form (the on-site enquiry form works without this)
};

/** Official mascot artwork. Supply the file (e.g. /images/mascot/official-mascot.png) and the Mascot component updates everywhere. */
export const mascotConfig = {
  src: "", // "" = clearly labelled placeholder is shown
  alt: "Official Anandmela 2027 mascot",
  credit: "Official mascot artwork supplied by the Social Service Forum",
};

/** Logos. "" = typographic wordmark is shown instead. Use only officially approved artwork. */
export const brandAssets = {
  ssfLogo: "",
  ssfLogoAlt: "Social Service Forum (SSF) logo",
  universityLogo: "",
  universityLogoAlt: "Ahmedabad University logo",
};

/** Google Analytics 4. Set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX) to enable tracking. */
export const analyticsConfig = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID?.trim() || "",
};

/** Edition-level status flags shown on the sponsorship proposal. */
export const sponsorshipStatus = {
  label: "PROPOSED — SUBJECT TO OFFICIAL APPROVAL",
  proposalDraft: true,
};

export type NavItem = { label: string; href: string; description?: string; external?: boolean };
export type NavGroup = { label: string; items: NavItem[] };

/** Primary navigation (desktop dropdowns and mobile drawer). */
export const navigation: NavGroup[] = [
  {
    label: "About",
    items: [
      { label: "About Anandmela", href: "/about-anandmela", description: "The story, the spirit and the heart of the day" },
      { label: "About SSF", href: "/about-ssf", description: "The Social Service Forum, Ahmedabad University" },
    ],
  },
  {
    label: "Experience",
    items: [
      { label: "The Experience", href: "/experience", description: "A visual overview of the day" },
      { label: "Games & Activities", href: "/games-activities", description: "Traditional games and creative activities" },
      { label: "Food & Stalls", href: "/food-stalls", description: "Snacks, refreshments and community stalls" },
      { label: "Cultural Performances", href: "/cultural-performances", description: "Music, dance and stage events" },
    ],
  },
  {
    label: "Participate",
    items: [
      { label: "Get Involved", href: "/get-involved", description: "Ways to take part" },
      { label: "Volunteer", href: "/volunteer", description: "Join the on-ground team" },
      { label: "Register a Stall", href: "/stall-registration", description: "Food, craft and community stalls" },
      { label: "Donate", href: "/donations", description: "Financial, material and resource support" },
      { label: "Alumni Connect", href: "/alumni-connect", description: "Once a part of Anandmela" },
    ],
  },
  {
    label: "Partnerships",
    items: [
      { label: "Corporate Partnerships", href: "/sponsorship", description: "Sponsor a meaningful student initiative" },
      { label: "Download Proposal (PDF)", href: "/api/sponsorship-proposal", description: "Draft sponsorship proposal", external: true },
    ],
  },
  {
    label: "Explore",
    items: [
      { label: "Participating Clubs", href: "/clubs", description: "Ahmedabad University clubs taking part" },
      { label: "Gallery", href: "/gallery", description: "Photographs, highlights and aftermovies" },
      { label: "Previous Editions", href: "/previous-editions", description: "The archive" },
      { label: "Our Impact", href: "/impact", description: "Verified figures and milestones" },
      { label: "FAQs", href: "/faqs", description: "Answers to common questions" },
      { label: "Contact Us", href: "/contact", description: "Reach the coordinators" },
    ],
  },
];

/** Footer quick links. */
export const footerQuickLinks: NavItem[] = [
  { label: "About Anandmela", href: "/about-anandmela" },
  { label: "About SSF", href: "/about-ssf" },
  { label: "Experience", href: "/experience" },
  { label: "Games & Activities", href: "/games-activities" },
  { label: "Food & Stalls", href: "/food-stalls" },
  { label: "Cultural Performances", href: "/cultural-performances" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Sponsorship", href: "/sponsorship" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

/** True when a configured URL/value is present. Use before rendering any outbound CTA. */
export function isConfigured(value?: string | null): value is string {
  return Boolean(value && value.trim().length > 0);
}

/** Converts a display phone number ("+91 91063 86995") into a tel: link. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}
