import Image from "next/image";
import type { CateringPackage } from "@/types";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Full menus for the /packages page: every course and dish, plus what is included. */
export default function PackagesCatalog({
  packages,
  whatsapp,
}: {
  packages: CateringPackage[];
  whatsapp: string;
}) {
  const askUrl = (pkg: CateringPackage) =>
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(
      `Namaste! I want to ask about the "${pkg.name}" menu (₹${pkg.pricePerPlate} per plate).`
    )}`;

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {packages.map((pkg) => (
          <article
            key={pkg.id}
            id={pkg.id}
            className={`scroll-mt-24 bg-white rounded-lg border overflow-hidden ${
              pkg.isPopular ? "border-[#6B1A1A]" : "border-black/10"
            }`}
          >
            <div className={pkg.image ? "grid md:grid-cols-3" : ""}>
              {pkg.image && (
                <div className="relative aspect-video md:aspect-auto md:min-h-full bg-stone-200">
                  <Image src={pkg.image} alt={pkg.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
              )}
              <div className={`p-5 sm:p-7 ${pkg.image ? "md:col-span-2" : ""}`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    {pkg.isPopular && (
                      <span className="inline-block mb-2 text-xs font-semibold text-[#6B1A1A] bg-[#6B1A1A]/10 px-2 py-0.5 rounded">
                        Most booked
                      </span>
                    )}
                    <h2 className="font-royal text-2xl font-bold text-[#3F0B0B]">{pkg.name}</h2>
                    <p className="mt-1 text-[#5C4D45]">{pkg.tagline}</p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <div className="text-2xl font-bold text-[#1E1A1A]">
                      {rupees(pkg.pricePerPlate)}
                      <span className="text-sm font-normal text-[#5C4D45]"> per plate</span>
                    </div>
                    <div className="text-sm text-[#5C4D45]">Minimum {pkg.minGuests} guests</div>
                  </div>
                </div>

                <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-5">
                  {pkg.courses.map((course) => (
                    <div key={course.category}>
                      <h3 className="font-sans text-sm font-semibold uppercase tracking-wide text-[#6B1A1A]">
                        {course.category}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#3B302B] leading-relaxed">{course.items.join(" · ")}</p>
                    </div>
                  ))}
                </div>

                {pkg.features.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-black/10">
                    <h3 className="font-sans text-sm font-semibold text-[#1E1A1A]">Included</h3>
                    <ul className="mt-2 grid sm:grid-cols-2 gap-x-8 gap-y-1 text-sm text-[#3B302B]">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="text-[#C9A84C]" aria-hidden="true">
                            •
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`/contact?menu=${encodeURIComponent(pkg.name)}#book`}
                    className="px-5 py-2.5 rounded-md bg-[#6B1A1A] hover:bg-[#561414] text-white text-sm font-semibold"
                  >
                    Ask for this menu
                  </a>
                  <a
                    href={askUrl(pkg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-md border border-black/15 hover:bg-black/5 text-[#3B302B] text-sm font-semibold"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
