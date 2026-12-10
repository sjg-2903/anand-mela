"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { cn } from "@/components/ui";

/** Accessible accordion: buttons with aria-expanded/aria-controls, keyboard operable, panels as labelled regions. */
export default function FAQAccordion({ items, defaultOpenId }: { items: Faq[]; defaultOpenId?: string }) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const toggle = (id: string) =>
    setOpenIds((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]));

  return (
    <div className="divide-y divide-brown/10 overflow-hidden rounded-3xl border border-brown/10 bg-white shadow-card">
      {items.map((item) => {
        const open = openIds.includes(item.id);
        const headingId = `faq-heading-${item.id}`;
        const panelId = `faq-panel-${item.id}`;
        return (
          <div key={item.id}>
            <h3 id={headingId}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex min-h-14 w-full items-center justify-between gap-6 px-5 py-5 text-left transition hover:bg-cream/70 md:px-7"
              >
                <span className="font-display text-lg font-semibold text-brown md:text-xl">{item.question}</span>
                <span
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors",
                    open ? "bg-vermilion text-white" : "bg-marigold-soft text-brown",
                  )}
                >
                  <ChevronDown className={cn("h-5 w-5 transition-transform duration-300", open && "rotate-180")} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={headingId} hidden={!open} className="px-5 pb-6 md:px-7">
              <p className="max-w-3xl leading-relaxed text-brown-soft">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
