import Image from "next/image";
import type { LiveCounter } from "@/types";

/** Live counters that can be added to any menu, with the add-on price per plate. */
export default function LiveCountersShowcase({ counters }: { counters: LiveCounter[] }) {
  if (counters.length === 0) return null;
  return (
    <section className="py-12 sm:py-16 bg-white border-y border-black/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">Live counters</h2>
        <p className="mt-2 text-[#5C4D45] max-w-2xl">
          Cooked fresh in front of your guests. Add any of these to a menu; the price is added per plate.
        </p>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {counters.map((c) => (
            <div key={c.id} className="rounded-lg border border-black/10 overflow-hidden flex flex-col">
              {c.image && (
                <div className="relative aspect-video bg-stone-200">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-sans text-base font-semibold text-[#1E1A1A]">{c.title}</h3>
                <p className="mt-1 text-sm text-[#5C4D45]">{c.description}</p>
                <p className="mt-3 text-sm text-[#3B302B] flex-1">{c.items.join(" · ")}</p>
                <p className="mt-4 text-sm font-semibold text-[#6B1A1A]">
                  {c.pricePerPlate != null ? `+ ₹${c.pricePerPlate} per plate` : "Price on request"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
