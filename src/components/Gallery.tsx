"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { galleryCategories, type GalleryItem } from "@/data/gallery";
import { trackEvent } from "@/lib/analytics";
import { Badge, PlaceholderImage, cn } from "@/components/ui";

function isYouTubeOrVimeo(url: string) {
  return /youtube\.com|youtu\.be|vimeo\.com/.test(url);
}

function toEmbedUrl(url: string) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return url;
}

function Media({ item, lightbox = false }: { item: GalleryItem; lightbox?: boolean }) {
  if (item.type === "video") {
    if (!item.videoUrl) {
      return (
        <div
          role="img"
          aria-label={item.alt}
          className="photo-frame relative flex aspect-video w-full flex-col items-center justify-center gap-3 bandhani-bg-dark text-center text-cream"
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-marigold text-brown">
            <Play className="h-6 w-6 translate-x-0.5" aria-hidden="true" />
          </span>
          <p className="px-6 text-sm">{item.caption}</p>
        </div>
      );
    }
    if (lightbox) {
      if (isYouTubeOrVimeo(item.videoUrl)) {
        return (
          <iframe
            src={toEmbedUrl(item.videoUrl)}
            title={item.title}
            className="aspect-video w-full rounded-2xl bg-black"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        );
      }
      return <video src={item.videoUrl} controls preload="metadata" className="max-h-[70vh] w-full rounded-2xl bg-black" aria-label={item.alt} />;
    }
    return (
      <div className="photo-frame relative aspect-video w-full bg-brown">
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white/90 text-vermilion shadow-lg">
            <Play className="h-6 w-6 translate-x-0.5" aria-hidden="true" />
          </span>
        </span>
      </div>
    );
  }

  return (
    <PlaceholderImage
      src={lightbox ? item.src : item.thumb ?? item.src}
      alt={item.alt}
      ratio={lightbox ? "aspect-auto min-h-[40vh]" : item.aspect === "portrait" ? "aspect-[3/4]" : item.aspect === "square" ? "aspect-square" : "aspect-[4/3]"}
      label={item.authentic ? "Authentic photograph" : "Illustrative placeholder"}
      note={item.authentic ? item.caption : "Authentic photograph to be supplied"}
    />
  );
}

/** Responsive masonry gallery with category filters, lightbox, keyboard navigation and video support. */
export default function Gallery({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => items.filter((item) => category === "All" || item.category === category),
    [items, category],
  );

  const active = activeIndex !== null ? filtered[activeIndex] : undefined;

  const close = () => setActiveIndex(null);
  const prev = () => setActiveIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const next = () => setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length));

  const openAt = (index: number) => {
    setActiveIndex(index);
    trackEvent("gallery_lightbox_open", { category, media_type: filtered[index]?.type ?? "photo" });
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, filtered.length]);

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter gallery by category">
        {galleryCategories.map((chip) => (
          <button
            key={chip}
            type="button"
            aria-pressed={category === chip}
            onClick={() => {
              setCategory(chip);
              setActiveIndex(null);
            }}
            className={cn(
              "min-h-10 shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
              category === chip
                ? "border-royal bg-royal text-white"
                : "border-brown/15 bg-white text-brown hover:border-royal hover:text-royal",
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-brown-soft" aria-live="polite">
        Showing {filtered.length} {filtered.length === 1 ? "item" : "items"}
      </p>

      <ul className="mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3 [column-fill:_balance]">
        {filtered.map((item, index) => (
          <li key={item.id} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={() => openAt(index)}
              aria-label={`Open ${item.type === "video" ? "video" : "photo"}: ${item.title}`}
              className="group block w-full text-left"
            >
              <div className="relative transition duration-500 group-hover:-translate-y-1">
                <Media item={item} />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge tone={item.authentic ? "emerald" : "marigold"}>{item.authentic ? "Authentic" : "Placeholder"}</Badge>
                  {item.type === "video" ? <Badge tone="royal">Video</Badge> : null}
                </div>
              </div>
              <p className="mt-3 px-1">
                <span className="block text-sm font-semibold text-brown">{item.title}</span>
                <span className="block text-xs text-brown-soft">{item.category}</span>
              </p>
            </button>
          </li>
        ))}
      </ul>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} — gallery`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-brown/90 p-4 backdrop-blur-sm md:p-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="relative w-full max-w-5xl rounded-3xl bg-cream p-4 shadow-lift md:p-6">
            <div className="flex items-start justify-between gap-4 pb-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-terracotta uppercase">
                  {active.category} · {(activeIndex ?? 0) + 1} of {filtered.length}
                </p>
                <h2 className="mt-1 text-2xl">{active.title}</h2>
              </div>
              <button
                type="button"
                onClick={close}
                autoFocus
                aria-label="Close gallery"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brown text-cream transition hover:bg-vermilion"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <Media item={active} lightbox />
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              <Badge tone={active.authentic ? "emerald" : "marigold"} className="mr-2">
                {active.authentic ? "Authentic photograph" : "Illustrative placeholder"}
              </Badge>
              {active.caption}
            </p>
            {filtered.length > 1 ? (
              <div className="mt-5 flex items-center justify-between">
                <button type="button" onClick={prev} className="btn btn-ghost min-h-11 px-4 py-2 text-xs">
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Previous
                </button>
                <button type="button" onClick={next} className="btn btn-royal min-h-11 px-4 py-2 text-xs">
                  Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
