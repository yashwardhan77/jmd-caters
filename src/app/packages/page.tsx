"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";
import CostEstimator from "@/components/CostEstimator";
import { INITIAL_PACKAGES, BUSINESS_INFO } from "@/lib/constants";
import { CateringPackage } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Utensils, Check, Eye, X, Send, Crown, Users, ChefHat, Filter } from "lucide-react";

export default function PackagesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activePkg, setActivePkg] = useState<CateringPackage | null>(null);

  const categories = [
    { key: "all", label: "All Packages" },
    { key: "wedding", label: "Royal Weddings" },
    { key: "traditional", label: "Rajwada Feasts" },
    { key: "birthday", label: "Parties & Anniversaries" },
  ];

  const filteredPackages = selectedCategory === "all"
    ? INITIAL_PACKAGES
    : INITIAL_PACKAGES.filter((p) => p.category === selectedCategory);

  const getWhatsAppPackageUrl = (pkg: CateringPackage) => {
    const text = `Namaste JMD Caters! I want to inquire about the "${pkg.name}" (₹${pkg.pricePerPlate}/plate) package. Please send full menu catalog and price options.`;
    return `https://wa.me/${BUSINESS_INFO.primaryWhatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF6F0]">
      <Navbar />

      <main className="flex-grow">
        {/* Page Banner */}
        <div className="bg-gradient-to-r from-[#240808] via-[#3D0C0C] to-[#240808] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#C9A84C] relative overflow-hidden text-center">
          <div className="max-w-4xl mx-auto space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#C9A84C]/50 text-[#F5E6B3] text-xs font-bold uppercase tracking-wider">
              <Crown className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>Royal Dining & Menu Selection</span>
            </div>
            <h1 className="font-royal text-3xl sm:text-5xl font-bold text-[#F5E6B3]">
              Catering Packages & <span className="text-gold-gradient">Curated Menus</span>
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
              Explore our transparently priced catering packages. Every menu can be personalized
              with custom gravies, royal live counters, and regional delicacies.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setSelectedCategory(c.key)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all ${
                  selectedCategory === c.key
                    ? "bg-[#6B1A1A] text-[#F5E6B3] shadow-lg scale-105 border border-[#C9A84C]"
                    : "bg-white text-[#4A3B32] border border-black/10 hover:border-[#C9A84C]/60"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Package Cards */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="royal-card rounded-2xl overflow-hidden bg-white border-2 border-[#C9A84C]/30 flex flex-col justify-between"
              >
                {/* Image & Price Header */}
                <div className="relative h-56 w-full overflow-hidden bg-stone-900">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                  {pkg.isPopular && (
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#C9A84C] text-[#240808] text-[10px] font-extrabold uppercase shadow">
                      ★ Most Popular
                    </span>
                  )}
                  {pkg.isRoyal && !pkg.isPopular && (
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#6B1A1A] text-[#F5E6B3] text-[10px] font-bold uppercase border border-[#C9A84C] shadow">
                      👑 Royal Specialty
                    </span>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <h3 className="font-royal text-2xl font-bold text-white drop-shadow-md">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-[#E7C970] mt-0.5">{pkg.tagline}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-royal text-2xl font-extrabold text-[#F5E6B3]">
                        ₹{pkg.pricePerPlate}
                      </div>
                      <div className="text-[10px] text-white/70">per plate (Min {pkg.minGuests} pax)</div>
                    </div>
                  </div>
                </div>

                {/* Courses Preview */}
                <div className="p-6 space-y-5 flex-1">
                  <div className="space-y-4">
                    {pkg.courses.map((course, cIdx) => (
                      <div key={cIdx} className="border-b border-black/5 pb-3">
                        <div className="font-royal text-sm font-bold text-[#6B1A1A] mb-1.5 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
                          {course.category}
                        </div>
                        <div className="flex flex-wrap gap-1.5 text-xs text-[#4A3B32]">
                          {course.items.map((it, itIdx) => (
                            <span
                              key={itIdx}
                              className="px-2.5 py-1 rounded-md bg-[#FAF6F0] border border-black/5 text-[11px] font-medium"
                            >
                              {it}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Included Services */}
                  <div className="p-3.5 rounded-xl bg-[#6B1A1A]/5 border border-[#6B1A1A]/20 text-xs">
                    <span className="font-bold text-[#6B1A1A] uppercase tracking-wider block mb-2">
                      Package Inclusions:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-stone-700">
                      {pkg.features.map((f, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="text-[11px]">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-5 bg-[#FAF6F0] border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    onClick={() => setActivePkg(pkg)}
                    className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#6B1A1A]/30 text-[#6B1A1A] text-xs font-bold hover:bg-[#6B1A1A] hover:text-white transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Menu Details</span>
                  </button>

                  <a
                    href={getWhatsAppPackageUrl(pkg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider shadow transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Inquire & Book on WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Cost Estimator Integration */}
        <CostEstimator />
      </main>

      {/* Menu Detail Popup Modal */}
      {activePkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FAF6F0] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#C9A84C] shadow-2xl flex flex-col">
            <div className="bg-gradient-to-r from-[#3F0B0B] to-[#6B1A1A] p-6 text-white flex items-start justify-between border-b border-[#C9A84C]/40 sticky top-0 z-10">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">
                  Menu Specification
                </span>
                <h3 className="font-royal text-2xl font-bold text-[#F5E6B3]">
                  {activePkg.name}
                </h3>
                <p className="text-xs text-white/80 mt-0.5">{activePkg.tagline}</p>
                <div className="mt-2 text-sm font-bold text-[#E7C970]">
                  ₹{activePkg.pricePerPlate} / Plate (Min {activePkg.minGuests} Guests)
                </div>
              </div>
              <button
                onClick={() => setActivePkg(null)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6 flex-1">
              {activePkg.courses.map((course, idx) => (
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
            </div>

            <div className="p-4 bg-white border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-0 z-10">
              <div className="text-xs text-[#6B1A1A] font-semibold">
                Free customization on dish replacements.
              </div>
              <a
                href={getWhatsAppPackageUrl(activePkg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Customize on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
