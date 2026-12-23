import Link from "next/link";
import { getSiteSettings } from "@/lib/data/site";

const links = [
  { name: "Menus & prices", href: "/packages" },
  { name: "Photos", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default async function Footer() {
  const settings = await getSiteSettings();
  return (
    <footer className="bg-[#2A0808] text-white/70 text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="font-royal text-lg font-bold text-[#FBF3E0]">{settings.name}</div>
          <p className="mt-2 leading-relaxed">{settings.tagline}.</p>
          <p className="mt-3 leading-relaxed">{settings.address}</p>
          <p className="mt-1">{settings.businessHours}</p>
          {settings.email && (
            <a href={`mailto:${settings.email}`} className="mt-1 block hover:text-white">
              {settings.email}
            </a>
          )}
        </div>

        <div>
          <div className="font-semibold text-white">Call us</div>
          <ul className="mt-3 space-y-2">
            {settings.contacts.map((c) => (
              <li key={c.name}>
                <a href={`tel:${c.phoneRaw}`} className="hover:text-white">
                  {c.name}
                  <span className="block text-[#E7C970]">{c.phone}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-semibold text-white">Pages</div>
          <ul className="mt-3 space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
            {settings.googleProfileUrl && (
              <li>
                <a href={settings.googleProfileUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Google reviews
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <div className="font-semibold text-white">Where we cater</div>
          <p className="mt-3 leading-relaxed">{settings.serviceAreas.join(", ")} and nearby towns.</p>
          {settings.fssaiNumber && <p className="mt-3">FSSAI licence no. {settings.fssaiNumber}</p>}
        </div>
      </div>

      <div className="border-t border-white/10">
        {/* Extra space at the bottom on phones keeps these links above the browser's
            toolbar and clear of the round WhatsApp button. */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-24 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/50">
          <span>
            © {new Date().getFullYear()} {settings.name}, {settings.city}
          </span>
          {/* Big enough to tap with a thumb (at least 44px high). */}
          <Link
            href="/admin/login"
            className="self-start sm:self-auto inline-flex items-center min-h-11 px-4 -mx-4 sm:mx-0 sm:px-3 rounded-md text-sm text-white/60 hover:text-white/90 hover:bg-white/5 active:bg-white/10"
          >
            Staff login
          </Link>
        </div>
      </div>
    </footer>
  );
}
