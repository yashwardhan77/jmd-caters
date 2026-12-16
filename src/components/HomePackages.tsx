import Link from "next/link";
import type { CateringPackage } from "@/types";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function HomePackages({ packages }: { packages: CateringPackage[] }) {
  if (packages.length === 0) return null;
  return (
    <section className="py-16 sm:py-20 bg-white border-y border-black/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">Menus and prices</h2>
            <p className="mt-2 text-[#5C4D45]">Per-plate prices for our standard menus. Any dish can be changed.</p>
          </div>
          <Link href="/packages" className="text-sm font-semibold text-[#6B1A1A] hover:underline">
            See the full menus →
          </Link>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`flex flex-col rounded-lg border p-5 ${
                pkg.isPopular ? "border-[#6B1A1A] ring-1 ring-[#6B1A1A]" : "border-black/10"
              }`}
            >
              {pkg.isPopular && (
                <span className="self-start mb-3 text-xs font-semibold text-[#6B1A1A] bg-[#6B1A1A]/10 px-2 py-0.5 rounded">
                  Most booked
                </span>
              )}
              <h3 className="font-royal text-xl font-bold text-[#3F0B0B]">{pkg.name}</h3>
              <p className="mt-1 text-sm text-[#5C4D45]">{pkg.tagline}</p>
              <p className="mt-4">
                <span className="text-2xl font-bold text-[#1E1A1A]">{rupees(pkg.pricePerPlate)}</span>
                <span className="text-sm text-[#5C4D45]"> per plate</span>
              </p>
              <p className="text-xs text-[#5C4D45]">Minimum {pkg.minGuests} guests</p>
              <ul className="mt-4 space-y-1.5 text-sm text-[#3B302B] flex-1">
                {pkg.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-[#C9A84C]" aria-hidden="true">
                      •
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={`/packages#${pkg.id}`}
                className="mt-5 text-sm font-semibold text-[#6B1A1A] hover:underline"
              >
                View full menu →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
