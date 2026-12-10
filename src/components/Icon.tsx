import {
  Award,
  Briefcase,
  Calendar,
  Camera,
  Clock,
  Coins,
  GraduationCap,
  Heart,
  HeartHandshake,
  Mic,
  Palette,
  Sparkles,
  Store,
  UtensilsCrossed,
  Users,
  Gamepad2,
  type LucideIcon,
} from "lucide-react";

/** Maps semantic content keys (stored in src/data) to Lucide icons. */
export const iconMap = {
  games: Gamepad2,
  food: UtensilsCrossed,
  workshops: Palette,
  performances: Mic,
  interactive: Sparkles,
  community: HeartHandshake,
  student: GraduationCap,
  volunteer: Users,
  stall: Store,
  donate: Coins,
  alumni: Award,
  corporate: Briefcase,
  ngo: Heart,
  calendar: Calendar,
  clock: Clock,
  camera: Camera,
} satisfies Record<string, LucideIcon>;

export type ContentIconName = keyof typeof iconMap;

export default function ContentIcon({ name, className }: { name: ContentIconName; className?: string }) {
  const Cmp = iconMap[name];
  return <Cmp className={className} aria-hidden="true" />;
}
