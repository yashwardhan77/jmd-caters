"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { Phone, Menu as MenuIcon, X, MapPin, Clock } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menus & prices", href: "/packages" },
  { name: "Photos", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const settings = useSiteSettings();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top strip: address and hours (desktop only) */}
      <div className="hidden md:block bg-[#2A0808] text-white/75 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
            {settings.address}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#C9A84C]" />
            {settings.businessHours}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#3F0B0B] border-b border-black/20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
            <Image
              src="/logo.png"
              alt=""
              width={44}
              height={44}
              className="w-11 h-11 rounded-full border border-[#C9A84C]/60 bg-[#240808]"
              loading="eager"
            />
            <span className="leading-tight">
              <span className="block font-royal text-lg font-bold text-[#F5E6B3]">{settings.name}</span>
              <span className="block text-[11px] text-white/60">Pure veg caterers · {settings.city}</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-3 py-2 rounded-md text-sm transition-colors ${
                    active ? "text-white font-semibold bg-white/10" : "text-white/75 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${settings.primaryPhoneRaw}`}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm text-white/90 hover:text-white"
            >
              <Phone className="w-4 h-4 text-[#C9A84C]" />
              {settings.primaryPhone}
            </a>
            <Link
              href="/contact#book"
              className="hidden sm:inline-flex px-4 py-2 rounded-md bg-[#C9A84C] hover:bg-[#d8b95c] text-[#2A0808] text-sm font-semibold"
            >
              Get a quote
            </Link>
            <a
              href={`tel:${settings.primaryPhoneRaw}`}
              className="sm:hidden p-2.5 rounded-md bg-white/10 text-white"
              aria-label={`Call ${settings.primaryPhone}`}
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2.5 rounded-md bg-white/10 text-white"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-white/10 bg-[#3F0B0B] px-4 pb-5">
            <nav className="flex flex-col py-2" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`py-3 border-b border-white/10 text-base ${
                    pathname === link.href ? "text-white font-semibold" : "text-white/80"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="pt-3 space-y-2 text-sm">
              {settings.contacts.map((c) => (
                <a
                  key={c.name}
                  href={`tel:${c.phoneRaw}`}
                  className="flex items-center justify-between py-2 text-white/85"
                >
                  <span>{c.name}</span>
                  <span className="flex items-center gap-1.5 text-[#E7C970]">
                    <Phone className="w-3.5 h-3.5" />
                    {c.phone}
                  </span>
                </a>
              ))}
              <Link
                href="/contact#book"
                onClick={() => setOpen(false)}
                className="mt-2 block text-center py-3 rounded-md bg-[#C9A84C] text-[#2A0808] font-semibold"
              >
                Get a quote
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
