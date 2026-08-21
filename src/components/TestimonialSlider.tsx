import { INITIAL_TESTIMONIALS } from "@/lib/constants";
import { Star, Quote, MapPin, Sparkles } from "lucide-react";

export default function TestimonialSlider() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B1A1A]/10 border border-[#C9A84C]/40 text-[#6B1A1A] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>Honorable Client Testimonials</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3F0B0B]">
            Loved by Families Across <span className="text-gold-gradient">Rajasthan</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A453A]">
            Read how we brought royal hospitality and unforgettable flavors to our clients’ most cherished family celebrations.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INITIAL_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="royal-card rounded-2xl p-6 bg-[#FAF6F0] border border-[#C9A84C]/30 flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                {/* Quote icon & Rating */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-yellow-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#C9A84C]/40 group-hover:text-[#C9A84C] transition-colors" />
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-[#3E2F28] italic leading-relaxed">
                  "{item.review}"
                </p>
              </div>

              {/* Author info */}
              <div className="pt-4 mt-4 border-t border-black/5">
                <div className="font-royal font-bold text-sm text-[#6B1A1A]">
                  {item.name}
                </div>
                <div className="text-[11px] font-medium text-[#A67C1E] mt-0.5">
                  {item.eventType}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-1">
                  <MapPin className="w-3 h-3 text-[#C9A84C]" />
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
