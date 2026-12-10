/**
 * Participating Ahmedabad University clubs.
 *
 * SCALABLE DATA: add, remove or update clubs here. The directory, filters and cards update automatically.
 * No club names or logos are invented: the list is empty until SSF supplies verified details.
 *
 * Template (copy, fill in and add to `clubs`):
 * {
 *   id: "club-slug",
 *   name: "Official club name",
 *   category: "Arts & Culture",
 *   logo: "/images/clubs/club-slug-logo.png", // official logo, or null
 *   photo: "/images/clubs/club-slug.webp",    // authentic photo, or null
 *   shortDescription: "One or two sentences about the club.",
 *   contribution: "What the club is contributing to Anandmela 2027.",
 *   socialUrl: "https://…",                   // optional official social link, or null
 * }
 */

export type Club = {
  id: string;
  name: string;
  category: string;
  logo: string | null;
  photo: string | null;
  shortDescription: string;
  contribution: string;
  socialUrl: string | null;
};

/** Filter categories used by the directory. Edit to match SSF's classification. */
export const clubCategories: string[] = [
  "Arts & Culture",
  "Community Service",
  "Sports & Games",
  "Music & Performance",
  "Media & Storytelling",
  "Technology & Innovation",
  "Other",
];

export const clubs: Club[] = [];

/** Number of placeholder slots shown while the club list is still being confirmed. */
export const clubPlaceholderSlots = 6;
