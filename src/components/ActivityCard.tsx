import type { Activity } from "@/data/activities";
import { Badge, PlaceholderImage, cn } from "@/components/ui";

const pending = <span className="italic text-brown-soft/80">To be confirmed</span>;

/** Activity card: photo, description, participating club, location, age suitability and instructions. */
export default function ActivityCard({ activity, className = "" }: { activity: Activity; className?: string }) {
  return (
    <article className={cn("card card-hover flex h-full flex-col overflow-hidden p-4", className)}>
      <PlaceholderImage
        src={activity.photo}
        alt={activity.photoAlt}
        ratio="aspect-[16/10]"
        label="Photo placeholder"
        note="Authentic activity photograph to be supplied"
        className="rounded-2xl"
      />
      <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="royal">{activity.category}</Badge>
          <Badge tone="proposed">Proposed</Badge>
        </div>
        <h3 className="mt-3 text-2xl font-semibold">{activity.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-brown-soft">{activity.description}</p>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-brown/10 pt-5 text-sm">
          <div>
            <dt className="text-xs font-semibold tracking-wide text-terracotta uppercase">Club</dt>
            <dd className="mt-1">{activity.club ?? pending}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-terracotta uppercase">Location</dt>
            <dd className="mt-1">{activity.location ?? pending}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-terracotta uppercase">Age</dt>
            <dd className="mt-1">{activity.ageSuitability ?? pending}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-terracotta uppercase">Status</dt>
            <dd className="mt-1 text-xs leading-snug">{activity.status}</dd>
          </div>
        </dl>
        {activity.instructions ? (
          <p className="mt-4 rounded-2xl bg-cream px-4 py-3 text-xs leading-relaxed text-brown-soft">
            <span className="font-semibold text-brown">Instructions: </span>
            {activity.instructions}
          </p>
        ) : null}
      </div>
    </article>
  );
}
