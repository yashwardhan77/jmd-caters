import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import type { SiteSettings } from "@/types";

const FALLBACK_PHOTO = "/images/hero_wedding_catering.jpg";

const joinNames = (names: string[]) =>
  names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

export default function HeroSection({ settings }: { settings: SiteSettings }) {
  const towns = settings.serviceAreas.slice(0, 4).join(", ");
  const owners = joinNames(settings.contacts.map((c) => c.name));
  const facts = [
    settings.experienceYears > 0 && `${settings.experienceYears}+ years`,
    settings.eventsCompleted && `${settings.eventsCompleted} events`,
    "Pure veg kitchen",
    "Owners on site",
  ].filter(Boolean) as string[];

  return (
    <section className="bg-[#3F0B0B] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <p className="text-sm text-[#E7C970]">
            Pure veg caterers · {settings.city}, {settings.state}
          </p>
          <h1 className="mt-3 font-royal text-4xl sm:text-5xl font-bold leading-tight text-[#FBF3E0]">
            Wedding and function catering in {settings.city}
          </h1>
          <p lang="hi" className="mt-3 text-lg text-white/85">
            शादी हो या कोई भी समारोह, खाने की ज़िम्मेदारी हमारी।
          </p>
          <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
            Dal baati churma, live chaat and full wedding buffets, for small family functions and big
            weddings. A family business run by {owners}, catering in {towns} and nearby towns.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Link
              href="#book"
              className="inline-flex justify-center items-center px-6 py-3 rounded-md bg-[#C9A84C] hover:bg-[#d8b95c] text-[#2A0808] font-semibold"
            >
              Get a quote
            </Link>
            <a
              href={`tel:${settings.primaryPhoneRaw}`}
              className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-md border border-white/30 hover:bg-white/10 text-white font-semibold"
            >
              <Phone className="w-4 h-4" />
              Call {settings.primaryPhone}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-black/30">
          <Image
            src={settings.heroImage || FALLBACK_PHOTO}
            alt={`Food served by ${settings.name}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
