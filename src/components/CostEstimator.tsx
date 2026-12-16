"use client";

import { useMemo, useState } from "react";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import type { CateringPackage, LiveCounter } from "@/types";
import { Check } from "lucide-react";

const rupees = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

/** Rough budget calculator: package rates and add-on prices come from the database. */
export default function CostEstimator({
  packages,
  counters,
}: {
  packages: CateringPackage[];
  counters: LiveCounter[];
}) {
  const settings = useSiteSettings();
  const tiers = useMemo(() => [...packages].sort((a, b) => a.pricePerPlate - b.pricePerPlate), [packages]);
  const addons = useMemo(() => counters.filter((c) => c.pricePerPlate != null), [counters]);

  const [guests, setGuests] = useState(300);
  const [tierId, setTierId] = useState((tiers.find((p) => p.isPopular) ?? tiers[0])?.id ?? "");
  const [selected, setSelected] = useState<string[]>([]);

  const tier = tiers.find((p) => p.id === tierId) ?? tiers[0];
  if (!tier) return null;

  const addonsPerPlate = selected.reduce((sum, id) => sum + (addons.find((a) => a.id === id)?.pricePerPlate ?? 0), 0);
  const perPlate = tier.pricePerPlate + addonsPerPlate;
  const total = perPlate * guests;
  const belowMinimum = guests < tier.minGuests;

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const whatsappUrl = () => {
    const names = selected.map((id) => addons.find((a) => a.id === id)?.title).filter(Boolean).join(", ");
    const msg = `Namaste! I used the budget calculator on your website.
Menu: ${tier.name} (₹${tier.pricePerPlate} per plate)
Live counters: ${names || "None"}
Guests: ${guests}
Estimate: ${rupees(perPlate)} per plate, about ${rupees(total)} in total.
Please tell me the final price.`;
    return `https://wa.me/${settings.primaryWhatsapp}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="estimator" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">Estimate your budget</h2>
        <p className="mt-2 text-[#5C4D45] max-w-2xl">
          A rough figure to help you plan. The final price depends on the menu you choose, the venue and the date.
        </p>

        <div className="mt-8 grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 bg-white rounded-lg border border-black/10 p-5 sm:p-7 space-y-8">
            <div>
              <label htmlFor="est-guests" className="flex justify-between text-sm font-semibold text-[#1E1A1A]">
                <span>Number of guests</span>
                <span className="text-[#6B1A1A]">{guests}</span>
              </label>
              <input
                id="est-guests"
                type="range"
                min={50}
                max={2500}
                step={25}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-3 w-full accent-[#6B1A1A]"
              />
              <div className="flex justify-between text-xs text-[#5C4D45]">
                <span>50</span>
                <span>2,500</span>
              </div>
            </div>

            <fieldset>
              <legend className="text-sm font-semibold text-[#1E1A1A]">Menu</legend>
              <div className="mt-3 grid sm:grid-cols-2 gap-3">
                {tiers.map((p) => (
                  <label
                    key={p.id}
                    className={`flex justify-between gap-3 p-3.5 rounded-md border cursor-pointer ${
                      tierId === p.id ? "border-[#6B1A1A] bg-[#6B1A1A]/5" : "border-black/10 hover:border-black/25"
                    }`}
                  >
                    <span className="flex gap-2.5">
                      <input
                        type="radio"
                        name="est-tier"
                        checked={tierId === p.id}
                        onChange={() => setTierId(p.id)}
                        className="mt-1 accent-[#6B1A1A]"
                      />
                      <span>
                        <span className="block font-semibold text-[#1E1A1A]">{p.name}</span>
                        <span className="block text-xs text-[#5C4D45]">Min. {p.minGuests} guests</span>
                      </span>
                    </span>
                    <span className="text-sm font-semibold text-[#1E1A1A] whitespace-nowrap">₹{p.pricePerPlate}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {addons.length > 0 && (
              <fieldset>
                <legend className="text-sm font-semibold text-[#1E1A1A]">Add live counters (optional)</legend>
                <div className="mt-3 grid sm:grid-cols-2 gap-2">
                  {addons.map((a) => {
                    const on = selected.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => toggle(a.id)}
                        aria-pressed={on}
                        className={`flex items-center justify-between gap-3 p-3 rounded-md border text-left ${
                          on ? "border-[#6B1A1A] bg-[#6B1A1A]/5" : "border-black/10 hover:border-black/25"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`w-4 h-4 rounded border flex items-center justify-center ${
                              on ? "bg-[#6B1A1A] border-[#6B1A1A] text-white" : "border-black/30"
                            }`}
                          >
                            {on && <Check className="w-3 h-3" />}
                          </span>
                          <span className="text-sm text-[#1E1A1A]">{a.title}</span>
                        </span>
                        <span className="text-sm text-[#5C4D45] whitespace-nowrap">+₹{a.pricePerPlate}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
          </div>

          <div className="bg-[#3F0B0B] text-white rounded-lg p-5 sm:p-7 lg:sticky lg:top-24">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-white/70">{tier.name}</dt>
                <dd>₹{tier.pricePerPlate}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-white/70">Live counters ({selected.length})</dt>
                <dd>+₹{addonsPerPlate}</dd>
              </div>
              <div className="flex justify-between gap-3 pt-2 border-t border-white/15 font-semibold">
                <dt>Per plate</dt>
                <dd>{rupees(perPlate)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-white/70">Guests</dt>
                <dd>× {guests}</dd>
              </div>
            </dl>
            <div className="mt-5 pt-5 border-t border-white/15">
              <div className="text-sm text-white/70">Estimated total</div>
              <div className="font-royal text-3xl font-bold text-[#FBF3E0]">{rupees(total)}</div>
              {belowMinimum && (
                <p className="mt-2 text-xs text-[#E7C970]">
                  {tier.name} needs at least {tier.minGuests} guests. For fewer guests, ask us for a custom menu.
                </p>
              )}
              <p className="mt-2 text-xs text-white/60">Taxes and venue setup are discussed separately. Final price confirmed after we talk.</p>
            </div>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block text-center px-5 py-3 rounded-md bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold"
            >
              Send this estimate on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
