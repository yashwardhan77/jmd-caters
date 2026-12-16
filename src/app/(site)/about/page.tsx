import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import WhyChooseUs from "@/components/WhyChooseUs";
import { getSiteSettings } from "@/lib/data/site";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "About us",
  description: "A family-run pure veg catering business from Housing Board, Jhalawar.",
};

const initials = (name: string) => {
  const words = name.split(" ").filter(Boolean);
  return (words[0]?.[0] ?? "") + (words.length > 1 ? words[words.length - 1][0] : "");
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const names = settings.contacts.map((c) => c.name);
  const owners = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0] ?? "";

  return (
    <>
      <PageHeader
        title="About us"
        intro={`A family-run catering business from ${settings.address.split(",")[0]}, ${settings.city}.`}
      />

      <section className="py-12 sm:py-16">
        <div className={`max-w-6xl mx-auto px-4 sm:px-6 grid gap-10 items-start ${settings.aboutImage ? "lg:grid-cols-2" : ""}`}>
          <div className="max-w-2xl space-y-4 text-[#3B302B] leading-relaxed text-base sm:text-lg">
            <p>
              {settings.name} is run by {owners}.
              {settings.experienceYears > 0 &&
                ` For more than ${settings.experienceYears} years we have been cooking for weddings and functions in ${settings.city} and the towns around it, from small family functions to big weddings.`}
            </p>
            <p>
              We cook only vegetarian food. Our speciality is Rajasthani food: dal baati churma, gatte, ker sangri
              and churma made in desi ghee. Most weddings today also want chaat, pasta and tandoor counters, so we
              run those too.
            </p>
            <p>
              You talk to one of us from the first call, and one of us is at the event to look after the kitchen
              and the serving.
            </p>
          </div>
          {settings.aboutImage && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-stone-200">
              <Image src={settings.aboutImage} alt={`${settings.name} at work`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white border-y border-black/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">The people you will talk to</h2>

          {settings.teamImage && (
            <div className="mt-8 relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden rounded-lg bg-stone-200">
              <Image src={settings.teamImage} alt={owners} fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
            </div>
          )}

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {settings.contacts.map((c) => (
              <div key={c.name} className="rounded-lg border border-black/10 p-6 flex flex-col">
                <div className="flex items-center gap-3">
                  <span
                    className="w-12 h-12 rounded-full bg-[#3F0B0B] text-[#FBF3E0] flex items-center justify-center font-semibold"
                    aria-hidden="true"
                  >
                    {initials(c.name)}
                  </span>
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-[#1E1A1A]">{c.name}</h3>
                    <p className="text-sm text-[#5C4D45]">{c.role}</p>
                  </div>
                </div>
                {c.bio && <p className="mt-4 text-[#3B302B] leading-relaxed flex-1">{c.bio}</p>}
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  <a href={`tel:${c.phoneRaw}`} className="flex items-center gap-1.5 text-[#6B1A1A]">
                    <Phone className="w-4 h-4" />
                    {c.phone}
                  </a>
                  <a
                    href={`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(`Namaste ${c.name} ji, I want to ask about catering for an event.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#128C7E]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs city={settings.city} />
    </>
  );
}
