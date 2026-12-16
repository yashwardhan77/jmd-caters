"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { GalleryItem } from "@/types";
import { X } from "lucide-react";

const CATEGORY_LABELS: Record<GalleryItem["category"], string> = {
  wedding: "Weddings",
  buffet: "Buffet",
  "live-counters": "Live counters",
  desserts: "Sweets",
  outdoor: "Outdoor",
  corporate: "Corporate",
};

/** Photo grid with category filter (only categories that have photos) and a simple viewer. */
export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState<string>("all");
  const [open, setOpen] = useState<GalleryItem | null>(null);

  const present = (Object.keys(CATEGORY_LABELS) as GalleryItem["category"][]).filter((c) =>
    items.some((i) => i.category === c)
  );
  const shown = category === "all" ? items : items.filter((i) => i.category === category);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (items.length === 0) {
    return (
      <section className="py-16">
        <p className="max-w-6xl mx-auto px-4 sm:px-6 text-[#5C4D45]">Photos will be added soon.</p>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {present.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Photo categories">
            {["all", ...present].map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full text-sm border ${
                  category === c
                    ? "bg-[#3F0B0B] border-[#3F0B0B] text-white"
                    : "bg-white border-black/15 text-[#3B302B] hover:border-black/30"
                }`}
              >
                {c === "all" ? "All" : CATEGORY_LABELS[c as GalleryItem["category"]]}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
          {shown.map((item) => (
            <figure key={item.id}>
              <button
                onClick={() => setOpen(item)}
                className="relative block w-full aspect-[4/3] overflow-hidden rounded-lg bg-stone-200"
                aria-label={`Open photo: ${item.title}`}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </button>
              <figcaption className="mt-2">
                <span className="block text-sm font-semibold text-[#1E1A1A]">{item.title}</span>
                {item.description && <span className="block text-sm text-[#5C4D45]">{item.description}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
        >
          <button
            onClick={() => setOpen(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <figure className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[75vh] w-full">
              <Image
                src={open.imageUrl}
                alt={open.title}
                fill
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 text-center text-white/85 text-sm">
              {open.title}
              {open.description && <span className="text-white/60"> · {open.description}</span>}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
