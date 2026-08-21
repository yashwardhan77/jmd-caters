"use client";

import { useState, useMemo } from "react";
import { BUSINESS_INFO } from "@/lib/constants";
import { Calculator, Sparkles, Check, Send, ChevronRight, Utensils, Users, Award, ShieldCheck } from "lucide-react";

interface AddonOption {
  id: string;
  name: string;
  price: number;
  description: string;
}

const ADDONS: AddonOption[] = [
  { id: "chaat", name: "Chaat Bazaar Live Counter", price: 60, description: "5-Flavor Pani Puri, Dahi Bhalla, Aloo Tikki" },
  { id: "pasta", name: "Italian Live Pasta Bar", price: 50, description: "Alfredo, Arrabbiata, Pink Sauce with Toppings" },
  { id: "mocktail", name: "Royal Mocktail & Drinks Lounge", price: 40, description: "Virgin Mojito, Blue Lagoon, Kesariya Thandai" },
  { id: "jalebi", name: "Live Jalebi with Thick Rabri", price: 45, description: "Piping hot thin jalebis with saffron malai rabri" },
  { id: "tandoor", name: "Live Tandoor & Paneer Sizzlers", price: 65, description: "Paneer Angara Tikka, Stuffed Mushrooms, Chaap" },
  { id: "paan", name: "Royal Banarasi Paan Station", price: 20, description: "Meetha Paan, Chocolate Paan & Mouth Fresheners" },
];

export default function CostEstimator() {
  const [eventType, setEventType] = useState("Grand Wedding");
  const [guests, setGuests] = useState<number>(350);
  const [tier, setTier] = useState<"silver" | "rajwada" | "gold" | "diamond">("gold");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["chaat", "jalebi"]);

  const tierDetails = {
    silver: { name: "Silver Grand Buffet", basePrice: 450, icon: "🥈" },
    rajwada: { name: "Rajwada Dal Baati Royal Feast", basePrice: 550, icon: "👑" },
    gold: { name: "Royal Gold Wedding Feast", basePrice: 650, icon: "✨" },
    diamond: { name: "Imperial Diamond Grandeur", basePrice: 950, icon: "💎" },
  };

  const currentTier = tierDetails[tier];

  const addonsTotalPerPlate = useMemo(() => {
    return selectedAddons.reduce((sum, id) => {
      const addon = ADDONS.find((a) => a.id === id);
      return sum + (addon ? addon.price : 0);
    }, 0);
  }, [selectedAddons]);

  const pricePerPlate = currentTier.basePrice + addonsTotalPerPlate;
  const totalBudget = pricePerPlate * guests;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const getWhatsAppEstimateUrl = () => {
    const selectedAddonNames = selectedAddons
      .map((id) => ADDONS.find((a) => a.id === id)?.name)
      .filter(Boolean)
      .join(", ");

    const msg = `Namaste JMD Caters!
I calculated an estimated catering quote on your website:

🎊 Event: ${eventType}
👥 Guests: ${guests}
🍽️ Package Tier: ${currentTier.name} (₹${currentTier.basePrice}/plate)
🎪 Live Stalls / Addons: ${selectedAddonNames || "None"}
💰 Estimated Per Plate: ${formatCurrency(pricePerPlate)}
💵 Total Est. Budget: ${formatCurrency(totalBudget)}

Please verify menu availability and provide the best final quote.`;

    return `https://wa.me/${BUSINESS_INFO.primaryWhatsapp}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="estimator" className="py-20 bg-gradient-to-b from-[#FAF6F0] to-[#F3ECE0] relative overflow-hidden">
      {/* Decorative ornaments */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A84C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#6B1A1A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B1A1A]/10 border border-[#C9A84C]/40 text-[#6B1A1A] text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>Interactive Plate & Budget Calculator</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3F0B0B]">
            Plan Your Event <span className="text-gold-gradient">Catering Budget</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A3B32] leading-relaxed">
            Customize your package, guest count, and live stations in real-time to get an instant
            transparent price breakdown.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Configuration Panel (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-[#C9A84C]/30 space-y-7">
            {/* Step 1: Event Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1A1A] mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#6B1A1A] text-[#F5E6B3] flex items-center justify-center text-xs">1</span>
                Select Occasion / Event
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {["Grand Wedding", "Reception / Sangeet", "Rajwada Feast", "Birthday Party", "Griha Pravesh", "Corporate Dinner"].map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEventType(type)}
                      className={`p-2.5 rounded-xl text-xs font-semibold text-center transition-all border ${
                        eventType === type
                          ? "bg-[#6B1A1A] text-[#F5E6B3] border-[#C9A84C] shadow-md scale-[1.02]"
                          : "bg-[#FAF6F0] text-[#3F0B0B] border-black/5 hover:border-[#C9A84C]/50 hover:bg-white"
                      }`}
                    >
                      {type}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Step 2: Guest Count Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#6B1A1A] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#6B1A1A] text-[#F5E6B3] flex items-center justify-center text-xs">2</span>
                  Number of Guests: <span className="text-[#A67C1E] font-extrabold text-base">{guests} Persons</span>
                </label>
                <span className="text-xs text-[#6B1A1A]/70 flex items-center gap-1 font-medium">
                  <Users className="w-3.5 h-3.5" />
                  Min: 50 | Max: 3,000+
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="2500"
                step="25"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-2.5 bg-[#E8DEC8] rounded-lg appearance-none cursor-pointer accent-[#6B1A1A]"
              />
              <div className="flex justify-between text-[11px] text-[#6B1A1A]/60 font-semibold mt-1">
                <span>50 Guests</span>
                <span>500 Guests</span>
                <span>1,000 Guests</span>
                <span>2,500+ Guests</span>
              </div>
            </div>

            {/* Step 3: Base Package Tier */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1A1A] mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#6B1A1A] text-[#F5E6B3] flex items-center justify-center text-xs">3</span>
                Choose Menu Package Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    { key: "silver", name: "Silver Buffet", price: 450, desc: "Classic 20+ dishes with 1 live stall" },
                    { key: "rajwada", name: "Rajwada Feast", price: 550, desc: "Authentic Dal Baati Churma & Mewari items" },
                    { key: "gold", name: "Royal Gold Feast", price: 650, desc: "Most popular: 35+ items, 2 live counters" },
                    { key: "diamond", name: "Diamond Grandeur", price: 950, desc: "Luxury multi-cuisine, 4 live theatres" },
                  ] as const
                ).map((item) => (
                  <div
                    key={item.key}
                    onClick={() => setTier(item.key)}
                    className={`p-3.5 rounded-xl cursor-pointer border-2 transition-all flex flex-col justify-between ${
                      tier === item.key
                        ? "bg-[#FAF1E4] border-[#C9A84C] shadow-md ring-1 ring-[#C9A84C]"
                        : "bg-white border-black/10 hover:border-[#C9A84C]/40"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-royal text-sm font-bold text-[#3F0B0B]">{item.name}</div>
                        <div className="text-[11px] text-[#6B1A1A]/70">{item.desc}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-extrabold text-[#6B1A1A]">₹{item.price}</span>
                        <span className="text-[10px] text-gray-500 block">/plate</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 4: Add Live Counters & Stalls */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1A1A] mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#6B1A1A] text-[#F5E6B3] flex items-center justify-center text-xs">4</span>
                Select Additional Live Food Counters (Optional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ADDONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-xl cursor-pointer border transition-all flex items-center justify-between ${
                        isChecked
                          ? "bg-[#6B1A1A]/5 border-[#6B1A1A] text-[#3F0B0B]"
                          : "bg-[#FAF6F0] border-black/5 hover:border-black/20 text-[#6B1A1A]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                            isChecked
                              ? "bg-[#6B1A1A] border-[#6B1A1A] text-[#F5E6B3]"
                              : "border-gray-400 bg-white"
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold">{addon.name}</div>
                          <div className="text-[10px] text-gray-500 line-clamp-1">{addon.description}</div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-[#A67C1E]">+₹{addon.price}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Summary Card (5 Cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="royal-card-dark rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A84C]/20 rounded-full blur-2xl" />

              <div className="flex items-center justify-between pb-4 border-b border-[#C9A84C]/30">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#E7C970] font-bold">
                    Estimated Quotation
                  </span>
                  <h3 className="font-royal text-xl font-bold text-[#F5E6B3]">
                    {eventType}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C] flex items-center justify-center text-[#F5E6B3]">
                  <Utensils className="w-5 h-5" />
                </div>
              </div>

              {/* Price Calculation Breakdown */}
              <div className="py-6 space-y-3.5 text-xs text-white/80">
                <div className="flex justify-between items-center">
                  <span>Guest Count</span>
                  <span className="font-semibold text-white">{guests} Persons</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Base Package ({currentTier.name})</span>
                  <span className="font-semibold text-white">₹{currentTier.basePrice} / plate</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Selected Live Counters ({selectedAddons.length})</span>
                  <span className="font-semibold text-[#E7C970]">+₹{addonsTotalPerPlate} / plate</span>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-between items-center text-sm">
                  <span className="font-bold text-white">Estimated Rate per Plate</span>
                  <span className="font-royal text-lg font-bold text-[#F5E6B3]">
                    ₹{pricePerPlate} <span className="text-xs font-normal text-white/60">/ plate</span>
                  </span>
                </div>

                {/* Grand Total Highlight */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#4A0E0E] to-[#6B1A1A] border border-[#C9A84C]/50 text-center my-4">
                  <div className="text-[11px] text-[#E7C970] uppercase font-bold tracking-wider mb-1">
                    Total Estimated Event Budget
                  </div>
                  <div className="font-royal text-3xl sm:text-4xl font-extrabold text-[#F5E6B3]">
                    {formatCurrency(totalBudget)}
                  </div>
                  <div className="text-[10px] text-white/60 mt-1">
                    *Taxes & venue setup customized per requirements
                  </div>
                </div>

                {/* Inclusions */}
                <div className="space-y-1.5 pt-2 text-[11px] text-white/70">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Includes Royal Crockery, Cutlery & Buffet Stalls</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Uniformed Kitchen Chefs, Waitstaff & Station Captains</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>100% Pure Vegetarian & Mineral RO Water Setup</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <a
                  href={getWhatsAppEstimateUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg hover:shadow-emerald-600/40 transition-all group"
                >
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  <span>Send Quote to WhatsApp</span>
                </a>

                <a
                  href={`tel:${BUSINESS_INFO.primaryPhoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-[#C9A84C]/40 text-[#F5E6B3] text-xs font-semibold tracking-wide transition-all"
                >
                  <span>Talk with Vijay Singh Hada ({BUSINESS_INFO.primaryPhone})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
