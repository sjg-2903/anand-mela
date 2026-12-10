/**
 * Food and stall directory.
 * Entries are placeholders until stalls are registered and confirmed. Replace with real stall data
 * (name, operator, number, photo) as they are confirmed. Use `photo` only for authentic stall photographs.
 */

export type StallCategory =
  | "Food Stalls"
  | "Traditional Snacks"
  | "Refreshments"
  | "Student-operated Stalls"
  | "NGO & Community Stalls"
  | "Creative & Merchandise";

export const stallCategories: { label: StallCategory; description: string }[] = [
  { label: "Food Stalls", description: "Hot food and full meals for children, families and guests." },
  { label: "Traditional Snacks", description: "Gujarati and Indian snacks and sweets, served fresh." },
  { label: "Refreshments", description: "Cool drinks, tea, coffee and other refreshments." },
  { label: "Student-operated Stalls", description: "Stalls designed, run and managed by Ahmedabad University students." },
  { label: "NGO & Community Stalls", description: "Stalls from NGOs and community partners." },
  { label: "Creative & Merchandise", description: "Handmade crafts, art, accessories and keepsakes." },
];

export type Stall = {
  id: string;
  name: string | null;
  category: StallCategory;
  operator: string | null;
  location: string | null;
  description: string;
  photo: string | null;
  photoAlt: string;
};

export const stalls: Stall[] = stallCategories.map((c, i) => ({
  id: `slot-${i + 1}`,
  name: null,
  category: c.label,
  operator: null,
  location: null,
  description: "Stall details will be published once registrations are confirmed.",
  photo: null,
  photoAlt: `Placeholder: ${c.label.toLowerCase()} stall photograph`,
}));
