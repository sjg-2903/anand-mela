"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { clubCategories, clubPlaceholderSlots, clubs } from "@/data/clubs";
import { ClubCard } from "@/components/ClubCard";
import { PlaceholderNotice, cn } from "@/components/ui";

/** Searchable and filterable directory of participating clubs. Data lives in src/data/clubs.ts. */
export default function ClubDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const usedCategories = useMemo(
    () => clubCategories.filter((c) => clubs.some((club) => club.category === c)),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clubs.filter((club) => {
      const matchesCategory = category === "All" || club.category === category;
      const matchesQuery =
        q.length === 0 ||
        club.name.toLowerCase().includes(q) ||
        club.shortDescription.toLowerCase().includes(q) ||
        club.contribution.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const hasClubs = clubs.length > 0;
  const chips = ["All", ...(hasClubs ? usedCategories : clubCategories)];

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <label className="relative block w-full md:max-w-md">
          <span className="sr-only">Search participating clubs</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-brown-soft" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search clubs, activities or contributions"
            className="min-h-12 w-full rounded-full border border-brown/15 bg-white py-3 pr-5 pl-12 text-sm shadow-sm placeholder:text-brown-soft/70 focus:border-royal focus:outline-none focus:ring-4 focus:ring-royal/15"
          />
        </label>
        <p className="text-sm text-brown-soft" aria-live="polite">
          {hasClubs ? `Showing ${filtered.length} of ${clubs.length} clubs` : "Club listings will appear here once confirmed"}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter clubs by category">
        {chips.map((chip) => (
          <button
            key={chip}
            type="button"
            aria-pressed={category === chip}
            onClick={() => setCategory(chip)}
            className={cn(
              "min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition",
              category === chip
                ? "border-royal bg-royal text-white"
                : "border-brown/15 bg-white text-brown hover:border-royal hover:text-royal",
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      {hasClubs ? (
        filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-3xl bg-white p-8 text-center text-brown-soft">
            No clubs match your search. Try another keyword or category.
          </p>
        )
      ) : (
        <>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: clubPlaceholderSlots }, (_, i) => (
              <ClubCard key={i} placeholderIndex={i} />
            ))}
          </div>
          <PlaceholderNotice className="mt-8">
            <strong className="text-brown">Participating clubs to be announced.</strong> Add verified clubs in{" "}
            <code className="rounded bg-cream px-1.5 py-0.5 text-xs">src/data/clubs.ts</code>. The directory, search and
            filters update automatically. No club names or logos are shown until they are officially confirmed.
          </PlaceholderNotice>
        </>
      )}
    </div>
  );
}
