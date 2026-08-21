import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Heart, Crown, Cake, Building, Flame, Utensils } from "lucide-react";

export default function EventServices() {
  const services = [
    {
      id: "wedding",
      title: "Royal Wedding Banquets",
      description: "Grand multi-course culinary spreads in regal brass chafing dishes, live food stalls, VIP seated service, and custom menus for 200 to 5,000+ guests.",
      image: "/images/hero_wedding_catering.jpg",
      icon: Crown,
      tag: "Signature Specialty",
    },
    {
      id: "rajwada",
      title: "Authentic Rajwada Feasts",
      description: "Traditional pure desi ghee Dal Baati Churma, Ker Sangri, Gatte ki Sabzi, Lahsun Chutney & Jodhpuri Mirchi Vadas served with royal Mewari hospitality.",
      image: "/images/rajasthani_royal_feast.jpg",
      icon: Flame,
      tag: "Heritage Flavor",
    },
    {
      id: "live-theatres",
      title: "Live Cooking Theatres & Chaat",
      description: "Interactive chef stations: 5-flavor Pani Puri, Dahi Bhalla, Italian Pasta Bar, Tandoori Paneer Sizzlers, and live Jalebi Rabri counters.",
      image: "/images/live_chaat_counter.jpg",
      icon: Utensils,
      tag: "Crowd Favorite",
    },
    {
      id: "sangeet",
      title: "Sangeet & Cocktail Nights",
      description: "Vibrant mocktail bars, fusion finger foods, gourmet appetizers, and dynamic global cuisine stations tailored for youthful high-energy evenings.",
      image: "/images/outdoor_lawn_banquet.jpg",
      icon: Sparkles,
      tag: "Trendy & Modern",
    },
    {
      id: "dessert",
      title: "Royal Mithai & Dessert Lounge",
      description: "Extravagant sweet parlors featuring warm Moong Dal Halwa, Saffron Rasmalai, live Kesar Jalebis, Kulfi Falooda, and Banarasi Paan counters.",
      image: "/images/royal_dessert_spread.jpg",
      icon: Heart,
      tag: "Sweet Indulgence",
    },
    {
      id: "corporate",
      title: "Corporate & Community Galas",
      description: "Professional corporate buffet catering, conference high teas, annual banquets, and large-scale religious Mahaprasad with strict hygiene.",
      image: "/images/outdoor_lawn_banquet.jpg",
      icon: Building,
      tag: "Punctual & Flawless",
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B1A1A]/10 border border-[#C9A84C]/40 text-[#6B1A1A] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>Catering & Event Specializations</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3F0B0B]">
            Grand Culinary Experiences for <span className="text-gold-gradient">Every Occasion</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5A453A] leading-relaxed">
            Whether celebrating an auspicious wedding in Jhalawar or hosting a grand reception across Rajasthan,
            our bespoke menus ensure royal taste and seamless execution.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.id}
                className="royal-card rounded-2xl overflow-hidden group flex flex-col justify-between bg-white border border-[#C9A84C]/25"
              >
                {/* Image Container */}
                <div className="relative h-56 w-full overflow-hidden bg-stone-900">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-[#3D0C0C]/90 border border-[#C9A84C] text-[#F5E6B3] text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                      {svc.tag}
                    </span>
                  </div>

                  {/* Icon on Image bottom */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-9 h-9 rounded-lg bg-[#C9A84C] text-[#2A0808] flex items-center justify-center shadow-lg">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-royal text-lg font-bold text-white drop-shadow-md">
                      {svc.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                    {svc.description}
                  </p>

                  <div className="pt-2 border-t border-black/5 flex items-center justify-between">
                    <Link
                      href="/packages"
                      className="text-xs font-bold text-[#6B1A1A] hover:text-[#A67C1E] flex items-center gap-1 group/link transition-colors"
                    >
                      <span>Explore Packages</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>

                    <Link
                      href="/contact"
                      className="text-[11px] px-3 py-1 rounded-full bg-[#FAF6F0] hover:bg-[#6B1A1A] text-[#6B1A1A] hover:text-[#F5E6B3] border border-[#C9A84C]/30 transition-all font-semibold"
                    >
                      Book Event
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
