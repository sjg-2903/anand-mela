/**
 * Edition archive. Add a new object for each edition (e.g. 2028) at the top of the array.
 * Only verified facts belong here. Empty arrays and null values render clearly marked placeholders.
 */

export type EditionStat = { label: string; value: string | null };

export type Edition = {
  year: number;
  status: "Upcoming" | "Archived";
  theme: string;
  date: string;
  venue: string;
  introduction: string;
  photos: { src: string | null; alt: string; authentic: boolean }[];
  highlights: string[];
  stats: EditionStat[];
  activities: string[];
  achievements: string[];
};

export const editions: Edition[] = [
  {
    year: 2027,
    status: "Upcoming",
    theme: "A Celebration of Culture, Joy & Togetherness",
    date: "25 January 2027",
    venue: "AMSOM, East Campus, Ahmedabad University",
    introduction:
      "The next Anandmela brings a day of traditional games, food, creative workshops, cultural performances and community moments to campus, welcoming children from various NGOs.",
    photos: [],
    highlights: [
      "Traditional Indian games",
      "Food and refreshments",
      "Creative workshops",
      "Cultural performances",
      "Interactive experiences",
      "Community engagement",
      "Student-led initiatives",
    ],
    stats: [
      { label: "Children", value: "1,000+" },
      { label: "NGOs", value: null },
      { label: "Volunteers", value: null },
      { label: "Clubs", value: null },
      { label: "Stalls", value: null },
      { label: "Activities", value: null },
    ],
    activities: [],
    achievements: [],
  },
];

/** Placeholder text used while earlier editions are being archived. */
export const earlierEditionsNote =
  "Earlier edition records, photographs and verified statistics will be added here once they have been supplied and verified by the Social Service Forum.";
