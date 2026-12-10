"use client";

import { useMemo, useState } from "react";
import { type Stall, type StallCategory, stallCategories } from "@/data/stalls";
import { Badge, PlaceholderImage, cn } from "@/components/ui";

/** Category-filtered food and stall directory. */
export default function StallDirectory({ stalls }: { stalls: Stall[] }) {
  const [category, setCategory] = useState<"All" | StallCategory>("All");

  const filtered = useMemo(
    () => stalls.filter((s) => category === "All" || s.category === category),
    [stalls, category],
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter stalls by category">
        {(["All", ...stallCategories.map((c) => c.label)] as const).map((chip) => (
          <button
            key={chip}
            type="button"
            aria-pressed={category === chip}
            onClick={() => setCategory(chip)}
            className={cn(
              "min-h-10 shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
              category === chip
                ? "border-emerald bg-emerald text-white"
                : "border-brown/15 bg-white text-brown hover:border-emerald hover:text-emerald-deep",
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-brown-soft" aria-live="polite">
        Showing {filtered.length} stall {filtered.length === 1 ? "listing" : "listings"}
      </p>

      <div className="mt-6 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((stall) => (
          <article key={stall.id} className="card card-hover flex h-full flex-col overflow-hidden p-4">
            <PlaceholderImage
              src={stall.photo}
              alt={stall.photoAlt}
              ratio="aspect-[4/3]"
              label="Stall photo placeholder"
              note="Authentic stall photograph to be supplied"
              className="rounded-2xl"
            />
            <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
              <Badge tone="emerald">{stall.category}</Badge>
              <h3 className="mt-3 text-xl font-semibold">{stall.name ?? "Stall to be announced"}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brown-soft">{stall.description}</p>
              <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-brown/10 pt-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-terracotta uppercase">Operator</dt>
                  <dd className="mt-1 text-brown-soft">{stall.operator ?? "To be confirmed"}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-terracotta uppercase">Stall number</dt>
                  <dd className="mt-1 text-brown-soft">{stall.location ?? "To be confirmed"}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
