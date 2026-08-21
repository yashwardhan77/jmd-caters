"use client";

import Link from "next/link";
import Image from "next/image";
import { BUSINESS_INFO } from "@/lib/constants";
import { Sparkles, Utensils, MessageCircle, Phone, Award, ShieldCheck, ChevronRight, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative min-h-[90vh] lg:min-h-[92vh] flex items-center bg-[#240808] overflow-hidden">
      {/* Background Image with luxury dark gradient overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_wedding_catering.jpg"
          alt="Royal Wedding Catering JMD Events & Caters"
          fill
          priority
          className="object-cover object-center opacity-35 scale-105 animate-in fade-in zoom-in-105 duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#240808] via-[#2A0808]/90 to-[#3F0B0B]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#240808] via-transparent to-transparent" />
      </div>

      {/* Decorative Golden Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#C9A84C]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#8E2626]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & Action (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Royal Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#3D0C0C]/90 border border-[#C9A84C] text-[#F5E6B3] text-xs sm:text-sm font-semibold shadow-lg backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-[#C9A84C]" />
              <span>Rajasthan’s Premier Luxury Catering & Events</span>
              <div className="flex items-center gap-0.5 text-yellow-400 pl-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-400" />
                ))}
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="font-royal text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight">
              Crafting <span className="text-gold-gradient">Royal Flavours</span> & Unforgettable Celebrations
            </h1>

            {/* Subheading */}
            <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl font-light leading-relaxed">
              From grand royal wedding banquets to authentic Mewari Dal Baati feasts & vibrant live
              chaat streets. JMD Caters delivers culinary excellence, regal hospitality, and pure vegetarian
              indulgence across Jhalawar, Kota, and Rajasthan.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/packages"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5E6B3] to-[#C9A84C] text-[#2A0808] font-bold text-sm uppercase tracking-wider shadow-xl hover:shadow-[#C9A84C]/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Utensils className="w-4 h-4 text-[#2A0808]" />
                <span>Explore Menu Packages</span>
              </Link>

              <a
                href="#estimator"
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-[#C9A84C]/60 text-[#F5E6B3] font-semibold text-sm tracking-wide backdrop-blur-md hover:border-[#C9A84C] transition-all"
              >
                <span>Calculate Plate Cost</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.primaryWhatsapp}?text=${encodeURIComponent("Hello JMD Caters! I want to book catering for my upcoming wedding / event.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-600 text-white font-semibold text-sm tracking-wide border border-emerald-400/40 shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </a>
            </div>

            {/* Direct Owner Quick Contact Badges */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3 text-xs text-white/70">
              <span className="text-[#C9A84C] font-semibold">Speak to Event Directors:</span>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_INFO.contacts.map((c) => (
                  <a
                    key={c.name}
                    href={`tel:${c.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#330A0A] hover:bg-[#4D1010] border border-[#C9A84C]/30 text-white hover:text-[#F5E6B3] transition-colors"
                  >
                    <Phone className="w-3 h-3 text-[#C9A84C]" />
                    <span className="font-medium">{c.name.split(" ")[0]}</span>
                    <span className="text-[10px] text-[#C9A84C]">{c.phone}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Royal Spotlight Showcase Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Outer Golden Glow Border */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#C9A84C] via-[#F5E6B3] to-[#8E2626] opacity-40 blur-sm" />

              <div className="relative rounded-2xl bg-[#2E0909] border border-[#C9A84C]/50 p-6 sm:p-7 shadow-2xl text-white space-y-5">
                {/* Header of Card */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#C9A84C] p-0.5 bg-[#1a0505]">
                      <Image
                        src="/logo.png"
                        alt="JMD Caters"
                        width={48}
                        height={48}
                        className="object-cover rounded-full"
                      />
                    </div>
                    <div>
                      <h3 className="font-royal text-lg font-bold text-[#F5E6B3]">
                        JMD Events & Caters
                      </h3>
                      <p className="text-xs text-[#E7C970]">Housing Board, Jhalawar (Raj.)</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-900/80 border border-emerald-500/50 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                    Pure Veg
                  </span>
                </div>

                {/* Service Highlights */}
                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center text-[#F5E6B3] shrink-0">
                      👑
                    </div>
                    <div>
                      <div className="font-bold text-[#F5E6B3]">Royal Wedding & Banquet Feasts</div>
                      <div className="text-xs text-white/70">50 to 5,000+ guest capacity with authentic brass chafing presentation.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center text-[#F5E6B3] shrink-0">
                      🥘
                    </div>
                    <div>
                      <div className="font-bold text-[#F5E6B3]">Rajwada Dal Baati Churma Specialty</div>
                      <div className="text-xs text-white/70">Pure Desi Ghee preparation, 3 types of Churma, Gatte & Ker Sangri.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center text-[#F5E6B3] shrink-0">
                      🎪
                    </div>
                    <div>
                      <div className="font-bold text-[#F5E6B3]">Live Food Theatres & Chaat Street</div>
                      <div className="text-xs text-white/70">Pani Puri 5 flavors, Italian Pasta Bar, Jalebi Rabri, Sizzlers & Paan.</div>
                    </div>
                  </div>
                </div>

                {/* Quick Booking Call-to-action in card */}
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#C9A84C] hover:bg-[#DFBF68] text-[#240808] font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
                  >
                    <span>Book Your Auspicious Date</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Statistics Strip */}
        <div className="mt-14 pt-8 border-t border-[#C9A84C]/20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="font-royal text-3xl sm:text-4xl font-extrabold text-[#F5E6B3]">850+</div>
            <div className="text-xs text-[#E7C970] font-medium uppercase tracking-wider mt-1">
              Events Catered
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="font-royal text-3xl sm:text-4xl font-extrabold text-[#F5E6B3]">15+</div>
            <div className="text-xs text-[#E7C970] font-medium uppercase tracking-wider mt-1">
              Years of Culinary Mastery
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="font-royal text-3xl sm:text-4xl font-extrabold text-[#F5E6B3]">100%</div>
            <div className="text-xs text-[#E7C970] font-medium uppercase tracking-wider mt-1">
              Pure Veg & Hygiene
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="font-royal text-3xl sm:text-4xl font-extrabold text-[#F5E6B3]">5,000+</div>
            <div className="text-xs text-[#E7C970] font-medium uppercase tracking-wider mt-1">
              Max Guest Capacity
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
