/**
 * Impact statistics.
 * `value: null` renders a clearly marked "To be verified" placeholder. Never invent figures.
 * Update `value` and `source` once verified numbers are available for each edition.
 */

export type ImpactStat = {
  id: "children" | "ngos" | "volunteers" | "clubs" | "stalls" | "activities";
  label: string;
  value: string | null;
  description: string;
  source: string;
};

export const impactStats: ImpactStat[] = [
  {
    id: "children",
    label: "Children",
    value: "1,000+",
    description: "Children from various NGOs welcomed to Anandmela, as described in the supplied event narrative.",
    source: "Source: supplied event narrative. Verify and update each year.",
  },
  {
    id: "ngos",
    label: "NGOs",
    value: null,
    description: "Partner NGOs bringing children to the day.",
    source: "Pending verified figure",
  },
  {
    id: "volunteers",
    label: "Volunteers",
    value: null,
    description: "Students, alumni and community members who gave their time on the day.",
    source: "Pending verified figure",
  },
  {
    id: "clubs",
    label: "Participating clubs",
    value: null,
    description: "Ahmedabad University clubs contributing activities, stalls or performances.",
    source: "Pending verified figure",
  },
  {
    id: "stalls",
    label: "Stalls",
    value: null,
    description: "Food, craft, merchandise and community stalls on the day.",
    source: "Pending verified figure",
  },
  {
    id: "activities",
    label: "Activities",
    value: null,
    description: "Games, workshops, interactive zones and performances.",
    source: "Pending verified figure",
  },
];

export const impactNote =
  "Figures marked “To be verified” will be published once confirmed by the Social Service Forum. Charts and edition comparisons appear only when verified records exist.";
