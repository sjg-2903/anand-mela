/**
 * Gallery content.
 *
 * `authentic: true` = genuine Anandmela photograph (include the photo credit/year in `caption`).
 * `authentic: false` = temporary illustrative placeholder. The UI labels these clearly.
 * For photos: set `src` (e.g. /images/gallery/2027/xyz.webp) and `thumb` for a smaller version.
 * For videos: set `videoUrl` to a YouTube/Vimeo URL or a direct .mp4 path.
 */

export const galleryCategories = [
  "All",
  "Previous Editions",
  "Event Highlights",
  "Volunteer Moments",
  "Food Stalls",
  "Games & Activities",
  "Cultural Performances",
  "Children's Participation",
  "Behind the Scenes",
  "Aftermovies",
] as const;

export type GalleryCategory = Exclude<(typeof galleryCategories)[number], "All">;

export type GalleryItem = {
  id: string;
  type: "photo" | "video";
  category: GalleryCategory;
  title: string;
  alt: string;
  caption: string;
  src: string | null;
  thumb: string | null;
  videoUrl: string | null;
  authentic: boolean;
  aspect: "portrait" | "landscape" | "square";
};

export const galleryItems: GalleryItem[] = [
  {
    id: "g-highlight-1",
    type: "photo",
    category: "Event Highlights",
    title: "Day highlights",
    alt: "Placeholder: colourful mela scene with bunting and visitors",
    caption: "Illustrative placeholder — authentic photograph to be supplied.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "landscape",
  },
  {
    id: "g-games-1",
    type: "photo",
    category: "Games & Activities",
    title: "Traditional games zone",
    alt: "Placeholder: children playing a traditional game",
    caption: "Illustrative placeholder — authentic photograph to be supplied.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "portrait",
  },
  {
    id: "g-food-1",
    type: "photo",
    category: "Food Stalls",
    title: "Food stall",
    alt: "Placeholder: food stall with traditional snacks",
    caption: "Illustrative placeholder — authentic photograph to be supplied.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "square",
  },
  {
    id: "g-volunteer-1",
    type: "photo",
    category: "Volunteer Moments",
    title: "Volunteers on the ground",
    alt: "Placeholder: student volunteers welcoming children",
    caption: "Illustrative placeholder — authentic photograph to be supplied.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "portrait",
  },
  {
    id: "g-performance-1",
    type: "photo",
    category: "Cultural Performances",
    title: "Stage performance",
    alt: "Placeholder: dancers performing on a decorated stage",
    caption: "Illustrative placeholder — authentic photograph to be supplied.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "landscape",
  },
  {
    id: "g-children-1",
    type: "photo",
    category: "Children's Participation",
    title: "Children creating",
    alt: "Placeholder: children painting at a craft corner",
    caption: "Illustrative placeholder — authentic photograph to be supplied.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "square",
  },
  {
    id: "g-behind-1",
    type: "photo",
    category: "Behind the Scenes",
    title: "Preparations",
    alt: "Placeholder: volunteers preparing stalls before the day",
    caption: "Illustrative placeholder — authentic photograph to be supplied.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "landscape",
  },
  {
    id: "g-craft-1",
    type: "photo",
    category: "Event Highlights",
    title: "Craft and colour",
    alt: "Placeholder: rangoli and craft materials on a table",
    caption: "Illustrative placeholder — authentic photograph to be supplied.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "portrait",
  },
  {
    id: "g-previous-1",
    type: "photo",
    category: "Previous Editions",
    title: "Earlier edition archive",
    alt: "Placeholder: archive photograph from an earlier edition",
    caption: "Illustrative placeholder — verified archive photographs to be supplied by SSF.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "square",
  },
  {
    id: "g-video-aftermovie",
    type: "video",
    category: "Aftermovies",
    title: "Aftermovie",
    alt: "Placeholder: aftermovie video thumbnail",
    caption: "Aftermovie link pending. It will be added once the official video is published.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "landscape",
  },
  {
    id: "g-video-behind",
    type: "video",
    category: "Behind the Scenes",
    title: "Behind-the-scenes video",
    alt: "Placeholder: behind-the-scenes video thumbnail",
    caption: "Video link pending. It will be added once the official video is published.",
    src: null,
    thumb: null,
    videoUrl: null,
    authentic: false,
    aspect: "portrait",
  },
];
