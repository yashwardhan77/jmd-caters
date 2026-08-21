import Image from "next/image";
import Link from "next/link";
import { LIVE_COUNTERS, BUSINESS_INFO } from "@/lib/constants";
import { Sparkles, Utensils, Check, MessageCircle, Flame } from "lucide-react";

export default function LiveCountersShowcase() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B1A1A]/10 border border-[#C9A84C]/40 text-[#6B1A1A] text-xs font-bold uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>Interactive Culinary Theatres</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3F0B0B]">
            Live Food Counters & <span className="text-gold-gradient">Gourmet Stalls</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5A453A] leading-relaxed">
            Elevate your wedding or party with high-energy live food stations where master chefs
            craft steaming, crunchy delicacies fresh in front of your guests.
          </p>
        </div>

        {/* 2x2 Grid of Live Counters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LIVE_COUNTERS.map((counter) => (
            <div
              key={counter.id}
              className="royal-card rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#C9A84C]/30 flex flex-col justify-between"
            >
              {/* Image Banner */}
              <div className="relative h-60 w-full overflow-hidden bg-stone-900">
                <Image
                  src={counter.image}
                  alt={counter.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                {counter.popular && (
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-[#C9A84C] text-[#240808] text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                      ★ Top Rated Live Stall
                    </span>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-royal text-xl sm:text-2xl font-bold text-[#F5E6B3] drop-shadow-md">
                    {counter.title}
                  </h3>
                </div>
              </div>

              {/* Description & Menu Items */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                  {counter.description}
                </p>

                {/* Items */}
                <div className="space-y-2 pt-2 border-t border-black/5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B1A1A] block">
                    Featured Offerings:
                  </span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {counter.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#35251E]">
                        <Check className="w-3.5 h-3.5 text-[#A67C1E] shrink-0 mt-0.5" />
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                  <span className="text-xs text-stone-500">Customizable with your package</span>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.primaryWhatsapp}?text=${encodeURIComponent(`Hello JMD Caters! I want to add the "${counter.title}" live counter to my event booking.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Inquire Stall</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
