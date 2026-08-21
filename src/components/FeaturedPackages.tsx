"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CateringPackage } from "@/types";
import { INITIAL_PACKAGES, BUSINESS_INFO } from "@/lib/constants";
import { Sparkles, Utensils, Check, Eye, X, Send, Crown, Users } from "lucide-react";

export default function FeaturedPackages({ packages = INITIAL_PACKAGES }: { packages?: CateringPackage[] }) {
  const [selectedPkg, setSelectedPkg] = useState<CateringPackage | null>(null);

  const getWhatsAppPackageUrl = (pkg: CateringPackage) => {
    const text = `Namaste JMD Caters! I am interested in booking the "${pkg.name}" (₹${pkg.pricePerPlate}/plate) for an upcoming event. Please share sample menu options and availability.`;
    return `https://wa.me/${BUSINESS_INFO.primaryWhatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="py-20 bg-[#FAF6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B1A1A]/10 border border-[#C9A84C]/40 text-[#6B1A1A] text-xs font-bold uppercase tracking-wider mb-3">
            <Crown className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>Curated Catering Menus</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3F0B0B]">
            Signature <span className="text-gold-gradient">Catering Packages</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5A453A]">
            Thoughtfully balanced menus crafted with premium ingredients, pure desi ghee, and royal presentation.
            All menus can be personalized to your exact preference.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.slice(0, 4).map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 relative ${
                pkg.isPopular
                  ? "bg-white border-2 border-[#C9A84C] shadow-2xl scale-[1.02] ring-4 ring-[#C9A84C]/15"
                  : "bg-white border border-[#C9A84C]/30 royal-card"
              }`}
            >
              {/* Most Popular / Royal Ribbon */}
              {pkg.isPopular && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-[#C9A84C] to-[#E7C970] text-[#2A0808] text-[10px] font-extrabold uppercase px-3 py-1 rounded-bl-xl shadow-md z-20">
                  ★ Most Popular
                </div>
              )}
              {pkg.isRoyal && !pkg.isPopular && (
                <div className="absolute top-0 right-0 bg-[#6B1A1A] text-[#F5E6B3] text-[10px] font-bold uppercase px-3 py-1 rounded-bl-xl shadow-md z-20 border-l border-b border-[#C9A84C]/40">
                  👑 Heritage Royal
                </div>
              )}

              {/* Package Image */}
              <div className="relative h-44 w-full overflow-hidden bg-stone-900">
                <Image
                  src={pkg.image}
                  alt={pkg.name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
                      Starting At
                    </div>
                    <div className="font-royal text-2xl font-extrabold text-white">
                      ₹{pkg.pricePerPlate}{" "}
                      <span className="text-xs font-normal text-white/70">/ plate</span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-black/60 text-white/90 px-2 py-0.5 rounded backdrop-blur-sm flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#C9A84C]" />
                    Min {pkg.minGuests} Pax
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-royal text-lg font-bold text-[#3F0B0B]">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-[#7A5845] mt-1 line-clamp-2">
                    {pkg.tagline}
                  </p>

                  {/* Highlights List */}
                  <ul className="mt-4 space-y-2 text-xs text-[#3E2F28]">
                    {pkg.features.slice(0, 5).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#A67C1E] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="space-y-2 pt-3 border-t border-black/5">
                  <button
                    onClick={() => setSelectedPkg(pkg)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#FAF6F0] hover:bg-[#6B1A1A] text-[#6B1A1A] hover:text-[#F5E6B3] border border-[#C9A84C]/40 text-xs font-bold transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Detailed Menu</span>
                  </button>

                  <a
                    href={getWhatsAppPackageUrl(pkg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold tracking-wide shadow transition-colors"
                  >
                    <Send className="w-3 h-3" />
                    <span>Book on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Packages Footer CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#6B1A1A] hover:bg-[#8E2626] text-[#F5E6B3] font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-[#6B1A1A]/30 transition-all"
          >
            <Utensils className="w-4 h-4 text-[#C9A84C]" />
            <span>Explore All 10+ Menu Packages & Custom Menus</span>
          </Link>
        </div>
      </div>

      {/* Menu Detail Popup Modal */}
      {selectedPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FAF6F0] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#C9A84C] shadow-2xl flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#3F0B0B] to-[#6B1A1A] p-6 text-white flex items-start justify-between border-b border-[#C9A84C]/40 sticky top-0 z-10">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
                  Menu Specification
                </span>
                <h3 className="font-royal text-2xl font-bold text-[#F5E6B3]">
                  {selectedPkg.name}
                </h3>
                <p className="text-xs text-white/80 mt-0.5">{selectedPkg.tagline}</p>
                <div className="mt-2 text-sm font-bold text-[#E7C970]">
                  ₹{selectedPkg.pricePerPlate} / Plate (Min {selectedPkg.minGuests} Guests)
                </div>
              </div>
              <button
                onClick={() => setSelectedPkg(null)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Courses Breakdown */}
            <div className="p-6 space-y-6 flex-1">
              {selectedPkg.courses.map((course, idx) => (
                <div key={idx} className="bg-white rounded-xl p-4 border border-[#C9A84C]/25 shadow-sm">
                  <h4 className="font-royal text-base font-bold text-[#6B1A1A] pb-2 border-b border-black/5 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#C9A84C]" />
                    {course.category}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 text-xs text-[#4A3B32]">
                    {course.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] shrink-0" />
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Service Features Included */}
              <div className="bg-[#6B1A1A]/5 rounded-xl p-4 border border-[#6B1A1A]/20">
                <h4 className="text-xs uppercase font-bold text-[#6B1A1A] tracking-wider mb-2">
                  Complimentary Setup & Service:
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#3E2F28]">
                  {selectedPkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="p-4 bg-white border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-0 z-10">
              <div className="text-xs text-[#6B1A1A] font-semibold text-center sm:text-left">
                Need customized dish replacements? We customize freely!
              </div>
              <a
                href={getWhatsAppPackageUrl(selectedPkg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Customize & Book on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
