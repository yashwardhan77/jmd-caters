import { ShieldCheck, UtensilsCrossed, Clock, Award, Users, Sparkles, HeartHandshake } from "lucide-react";

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: Award,
      title: "15+ Years Culinary Legacy",
      description: "Over 850+ grand weddings and royal banquets executed flawlessly across Jhalawar, Kota, and Hadoti.",
    },
    {
      icon: ShieldCheck,
      title: "100% Pure Veg & Ultra-Hygienic",
      description: "Prepared using branded AGMARK / FSSAI cooking oils, pure desi ghee, filtered RO water, and sanitized kitchenware.",
    },
    {
      icon: UtensilsCrossed,
      title: "Royal Brass & Copper Chafing",
      description: "Magnificent presentation with traditional embossed brass platters, floral canopies, and luxury buffet setups.",
    },
    {
      icon: Clock,
      title: "Punctual & Flawless Execution",
      description: "Zero delay guarantee. Hot food served at the exact auspicious Muhurat with abundant quantities.",
    },
    {
      icon: Users,
      title: "Trained Uniformed Waitstaff",
      description: "Courteous, polite, and professionally groomed service captains and servers ensuring VIP treatment for every guest.",
    },
    {
      icon: HeartHandshake,
      title: "100% Transparent Pricing",
      description: "No hidden charges. Clear per-plate estimates, customizable menu alternatives, and flexible payment milestones.",
    },
  ];

  return (
    <section className="py-20 bg-[#2E0909] text-white relative overflow-hidden">
      {/* Decorative Golden Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-[#C9A84C]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#C9A84C]/50 text-[#F5E6B3] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>The JMD Caters Promise</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5E6B3]">
            Why Celebrations in Rajasthan <span className="text-gold-gradient">Trust JMD Caters</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
            Led personally by Himmat Singh Hada, Vijay Singh Hada, and Ajay Singh Khinchi, we treat
            your event with the same devotion and grandeur as our own family’s celebration.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#3D0C0C]/80 border border-[#C9A84C]/30 hover:border-[#C9A84C] transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#C9A84C]/10 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C9A84C] to-[#8E6319] text-[#240808] flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-royal text-lg font-bold text-[#F5E6B3] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
