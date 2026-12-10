/**
 * Games and activities directory.
 * Activity names are proposed. Club, location and age details are placeholders until SSF confirms them.
 * Replace `photo` with an authentic photograph path (e.g. /images/activities/pittu.webp) when supplied.
 */

export type ActivityCategory =
  | "Traditional Games"
  | "Creative Workshops"
  | "Interactive Experiences"
  | "Food & Refreshments"
  | "Cultural Performances"
  | "Community & Student-led";

export type Activity = {
  id: string;
  name: string;
  category: ActivityCategory;
  description: string;
  club: string | null; // participating club name, null = to be confirmed
  location: string | null; // zone or stall number, null = to be confirmed
  ageSuitability: string | null; // null = to be verified
  instructions: string | null;
  photo: string | null;
  photoAlt: string;
  status: "Proposed — to be confirmed by SSF" | "Confirmed";
};

export const activityCategories: ActivityCategory[] = [
  "Traditional Games",
  "Creative Workshops",
  "Interactive Experiences",
  "Food & Refreshments",
  "Cultural Performances",
  "Community & Student-led",
];

export const activities: Activity[] = [
  {
    id: "pittu",
    name: "Pittu",
    category: "Traditional Games",
    description: "A classic street game of aim and teamwork. Knock down the stack and get the pieces back in place before the others.",
    club: null,
    location: null,
    ageSuitability: null,
    instructions: "Teams take turns. Keep the game safe and fun for every age.",
    photo: null,
    photoAlt: "Placeholder: children playing Pittu",
    status: "Proposed — to be confirmed by SSF",
  },
  {
    id: "gilli-danda",
    name: "Gilli-Danda",
    category: "Traditional Games",
    description: "A beloved game from Indian childhoods, played with a short stick and a longer one. Simple to learn, joyful to watch.",
    club: null,
    location: null,
    ageSuitability: null,
    instructions: "Supervised play only. Volunteers will guide each round.",
    photo: null,
    photoAlt: "Placeholder: Gilli-Danda game",
    status: "Proposed — to be confirmed by SSF",
  },
  {
    id: "lagori",
    name: "Lagori",
    category: "Traditional Games",
    description: "A team game of stacked stones and quick strategy, where players try to rebuild the tower before they are tagged.",
    club: null,
    location: null,
    ageSuitability: null,
    instructions: null,
    photo: null,
    photoAlt: "Placeholder: Lagori game",
    status: "Proposed — to be confirmed by SSF",
  },
  {
    id: "kite-craft",
    name: "Kite Craft Workshop",
    category: "Creative Workshops",
    description: "Children decorate and assemble their own paper kites, with colour and patterns inspired by festive traditions.",
    club: null,
    location: null,
    ageSuitability: null,
    instructions: "Materials are provided. Volunteers will help with assembly.",
    photo: null,
    photoAlt: "Placeholder: children making paper kites",
    status: "Proposed — to be confirmed by SSF",
  },
  {
    id: "rangoli-corner",
    name: "Rangoli Corner",
    category: "Creative Workshops",
    description: "A place to learn the basics of rangoli with coloured powders, patterns and symmetry, shared between children and volunteers.",
    club: null,
    location: null,
    ageSuitability: null,
    instructions: null,
    photo: null,
    photoAlt: "Placeholder: rangoli being drawn at a workshop",
    status: "Proposed — to be confirmed by SSF",
  },
  {
    id: "bandhani-station",
    name: "Bandhani-inspired Craft Station",
    category: "Creative Workshops",
    description: "Dot-pattern printing inspired by traditional Gujarati bandhani designs, using simple, safe materials.",
    club: null,
    location: null,
    ageSuitability: null,
    instructions: "Clothing protection is recommended.",
    photo: null,
    photoAlt: "Placeholder: children with dot-pattern printing",
    status: "Proposed — to be confirmed by SSF",
  },
  {
    id: "story-tent",
    name: "Story & Folk Tale Tent",
    category: "Interactive Experiences",
    description: "A quiet, shaded corner for storytelling, folk tales and read-aloud sessions for younger children.",
    club: null,
    location: null,
    ageSuitability: null,
    instructions: null,
    photo: null,
    photoAlt: "Placeholder: storytelling corner",
    status: "Proposed — to be confirmed by SSF",
  },
  {
    id: "community-wall",
    name: "Community Wall",
    category: "Community & Student-led",
    description: "A shared wall where guests leave a message, a drawing or a wish for the year ahead, creating a living record of the day.",
    club: null,
    location: null,
    ageSuitability: null,
    instructions: null,
    photo: null,
    photoAlt: "Placeholder: community wall with notes",
    status: "Proposed — to be confirmed by SSF",
  },
];
