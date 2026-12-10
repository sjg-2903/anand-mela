"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { activityCategories, type Activity } from "@/data/activities";
import ActivityCard from "@/components/ActivityCard";
import { cn } from "@/components/ui";

/** Searchable, category-filtered activity directory. */
export default function ActivityDirectory({ activities }: { activities: Activity[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activities.filter((a) => {
      const matchesCategory = category === "All" || a.category === category;
      const matchesQuery = !q || a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activities, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <label className="relative block w-full md:max-w-md">
          <span className="sr-only">Search activities</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-brown-soft" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search games, workshops and activities"
            className="min-h-12 w-full rounded-full border border-brown/15 bg-white py-3 pr-5 pl-12 text-sm shadow-sm placeholder:text-brown-soft/70 focus:border-royal focus:outline-none focus:ring-4 focus:ring-royal/15"
          />
        </label>
        <p className="text-sm text-brown-soft" aria-live="polite">
          Showing {filtered.length} of {activities.length} activities
        </p>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter activities by category">
        {["All", ...activityCategories].map((chip) => (
          <button
            key={chip}
            type="button"
            aria-pressed={category === chip}
            onClick={() => setCategory(chip)}
            className={cn(
              "min-h-10 shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
              category === chip
                ? "border-vermilion bg-vermilion text-white"
                : "border-brown/15 bg-white text-brown hover:border-vermilion hover:text-vermilion",
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-3xl bg-white p-8 text-center text-brown-soft">
          No activities match this filter yet. Try another category or keyword.
        </p>
      )}
    </div>
  );
}
