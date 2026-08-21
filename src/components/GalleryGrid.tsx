"use client";

import { useState } from "react";
import Image from "next/image";
import { GalleryItem } from "@/types";
import { INITIAL_GALLERY } from "@/lib/constants";
import { Camera, X, Eye, Sparkles } from "lucide-react";

export default function GalleryGrid({ items = INITIAL_GALLERY, limit }: { items?: GalleryItem[]; limit?: number }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories = [
    { key: "all", label: "All Photos" },
    { key: "wedding", label: "Royal Weddings" },
    { key: "buffet", label: "Buffet Spread" },
    { key: "live-counters", label: "Live Food Stalls" },
    { key: "desserts", label: "Dessert Parlour" },
    { key: "outdoor", label: "Palace Banquets" },
  ];

  const filteredItems = activeCategory === "all"
    ? items
    : items.filter((item) => item.category === activeCategory);

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <section className="py-20 bg-[#FAF6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B1A1A]/10 border border-[#C9A84C]/40 text-[#6B1A1A] text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>Event Photography Portfolio</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3F0B0B]">
            A Glimpse of Our <span className="text-gold-gradient">Royal Celebrations</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A453A]">
            Explore real wedding banquets, vibrant live food arenas, and exquisite food styling executed by JMD Caters.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                activeCategory === cat.key
                  ? "bg-[#6B1A1A] text-[#F5E6B3] shadow-md scale-105 border border-[#C9A84C]"
                  : "bg-white text-[#4A3B32] border border-black/10 hover:border-[#C9A84C]/60"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="royal-card rounded-2xl overflow-hidden cursor-pointer group relative h-72 bg-stone-900 border border-[#C9A84C]/30"
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Hover icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-[#C9A84C] text-[#240808] flex items-center justify-center shadow-xl transform scale-75 group-hover:scale-100 transition-transform">
                  <Eye className="w-6 h-6" />
                </div>
              </div>

              {/* Title & Category Badge */}
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider block mb-1">
                  {item.category.replace("-", " ")}
                </span>
                <h3 className="font-royal text-lg font-bold text-white drop-shadow-md">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#1E0505] rounded-2xl overflow-hidden border-2 border-[#C9A84C] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-black text-white hover:text-[#F5E6B3] transition-colors"
              aria-label="Close photo preview"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Photo Preview */}
            <div className="relative h-[65vh] w-full bg-black">
              <Image
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                fill
                className="object-contain"
              />
            </div>

            {/* Caption Area */}
            <div className="p-6 bg-[#2B0808] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#C9A84C]/30">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
                  {selectedPhoto.category.toUpperCase()}
                </span>
                <h3 className="font-royal text-xl font-bold text-[#F5E6B3]">
                  {selectedPhoto.title}
                </h3>
                {selectedPhoto.description && (
                  <p className="text-xs text-white/80 mt-1 max-w-xl">
                    {selectedPhoto.description}
                  </p>
                )}
              </div>

              <a
                href={`https://wa.me/${INITIAL_GALLERY ? "918529717845" : ""}?text=${encodeURIComponent(`Hello JMD Caters! I loved this event setup: "${selectedPhoto.title}". Can we do something similar for our event?`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shrink-0 shadow"
              >
                Inquire This Setup
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
