/**
 * Sponsorship and partnership content.
 * EVERYTHING here is PROPOSED and subject to official approval. Do not present as confirmed packages.
 */

export const PROPOSAL_STATUS_LABEL = "PROPOSED — SUBJECT TO OFFICIAL APPROVAL";

export type SponsorshipCategory = { name: string; summary: string };

export const sponsorshipCategories: SponsorshipCategory[] = [
  {
    name: "Presenting Partner",
    summary: "The lead partner for Anandmela 2027, with the most prominent recognition across the event and its communication.",
  },
  {
    name: "Associate Partner",
    summary: "A supporting partner recognised across the event and its digital communication.",
  },
  {
    name: "Activity Partner",
    summary: "Support for a specific game, workshop, zone or performance, with recognition at that activity.",
  },
  {
    name: "Food Partner",
    summary: "Support for food and refreshments that keep children and families well fed throughout the day.",
  },
  {
    name: "Gifting Partner",
    summary: "Support for gifts and educational materials that children take home.",
  },
  {
    name: "Infrastructure Partner",
    summary: "Support for stage, tents, signage, seating and the venue set-up that makes the day possible.",
  },
  {
    name: "In-Kind Partner",
    summary: "Contribution of products, services or resources in place of cash, matched to event needs.",
  },
];

export const partnershipBenefits: { title: string; text: string }[] = [
  { title: "Brand visibility", text: "Presence of your organisation's identity across approved event touchpoints." },
  { title: "Event recognition", text: "Acknowledgement during the event and in its communication." },
  { title: "Approved on-ground branding", text: "Signage and branded presence at agreed locations, as approved by the organisers." },
  { title: "Digital communication visibility", text: "Recognition on the event's approved digital channels." },
  { title: "Employee engagement", text: "Opportunities for your team to volunteer and celebrate with the children." },
  { title: "CSR participation", text: "A structured way to participate in a student-led social impact initiative." },
  { title: "Meaningful community association", text: "Association with joy, learning and togetherness for children from partner NGOs." },
];

export const benefitsDisclaimer =
  "Benefits listed here are indicative. Actual benefits depend on the partnership category, are subject to official approval, and will be defined in mutually agreed terms.";

export const partnershipOpportunities: { title: string; text: string }[] = [
  { title: "Financial sponsorship", text: "Support the overall costs of the day or a specific zone." },
  { title: "Food and refreshments", text: "Help feed children, families, volunteers and guests." },
  { title: "Gifts and educational materials", text: "Provide take-home gifts and learning materials for children." },
  { title: "Event infrastructure", text: "Support stage, tents, seating, signage and venue set-up." },
  { title: "Equipment and supplies", text: "Provide sports equipment, craft supplies and everyday essentials." },
  { title: "Creative resources", text: "Contribute design, printing, photography or media resources." },
  { title: "Volunteer resources", text: "Bring your people to volunteer alongside student teams." },
];

/** Options for the sponsorship enquiry form. */
export const supportTypeOptions = [
  "Financial sponsorship",
  "Food and refreshments",
  "Gifts and educational materials",
  "Event infrastructure",
  "Equipment and supplies",
  "Creative resources",
  "Volunteer resources",
  "Not sure yet",
];

export const partnershipCategoryOptions = [...sponsorshipCategories.map((c) => c.name), "Not sure yet"];

/** Alumni enquiry: how they would like to take part. */
export const alumniInterestOptions = [
  "Sponsor activities",
  "Contribute resources",
  "Mentor student teams",
  "Operate a stall",
  "Volunteer",
  "Participate through my business",
  "Introduce a corporate partner",
];

/** General contact topics. */
export const contactTopicOptions = [
  "General information",
  "Volunteering",
  "Stall registration",
  "Donations",
  "Sponsorship & partnerships",
  "Alumni connect",
  "NGO participation",
  "Media & press",
];
