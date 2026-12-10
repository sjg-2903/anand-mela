/**
 * Cultural performances and schedule.
 * Performer names and timings are NOT invented. Keep `time`, `performer` and `title` as "To be announced"
 * until SSF confirms the schedule. Update the array to publish the schedule.
 */

export type PerformanceCategory =
  | "Music"
  | "Dance"
  | "Traditional Performance"
  | "Student Performance"
  | "Children's Participation"
  | "Special Stage Event";

export const performanceCategories: { label: PerformanceCategory; description: string }[] = [
  { label: "Music", description: "Vocal and instrumental performances from students and guest artists." },
  { label: "Dance", description: "Folk and contemporary dance across styles and age groups." },
  { label: "Traditional Performance", description: "Folk music, dance and storytelling rooted in Indian and Gujarati traditions." },
  { label: "Student Performance", description: "Performances by Ahmedabad University students and clubs." },
  { label: "Children's Participation", description: "Children from partner NGOs take the stage with their own acts." },
  { label: "Special Stage Event", description: "Special announcements, showcases and celebratory moments." },
];

export type ScheduleEntry = {
  id: string;
  time: string | null; // null = to be announced
  title: string | null;
  performer: string | null;
  category: PerformanceCategory;
  stage: string | null;
  status: "To be announced" | "Confirmed";
};

export const performanceSchedule: ScheduleEntry[] = [
  { id: "s1", time: null, title: null, performer: null, category: "Traditional Performance", stage: null, status: "To be announced" },
  { id: "s2", time: null, title: null, performer: null, category: "Music", stage: null, status: "To be announced" },
  { id: "s3", time: null, title: null, performer: null, category: "Dance", stage: null, status: "To be announced" },
  { id: "s4", time: null, title: null, performer: null, category: "Children's Participation", stage: null, status: "To be announced" },
  { id: "s5", time: null, title: null, performer: null, category: "Student Performance", stage: null, status: "To be announced" },
  { id: "s6", time: null, title: null, performer: null, category: "Special Stage Event", stage: null, status: "To be announced" },
];

export const scheduleNote =
  "The performance schedule, performer names and timings will be published once confirmed by the Social Service Forum.";
