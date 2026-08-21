"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BUSINESS_INFO } from "@/lib/constants";
import { Phone, MessageCircle, Menu as MenuIcon, X, MapPin, ChevronDown, Sparkles, Utensils } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [callDropdownOpen, setCallDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu & Packages", href: "/packages" },
    { name: "Photo Gallery", href: "/gallery" },
    { name: "About Us", href: "/about" },
    { name: "Contact & Booking", href: "/contact" },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#2A0808] text-[#E7C970] text-xs sm:text-sm py-2 px-4 border-b border-[#C9A84C]/30 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-[#C9A84C] text-[#2A0808]">
              Royal Catering
            </span>
            <span className="flex items-center gap-1 opacity-90">
              <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
              Housing Board, Jhalawar, Rajasthan (Serving Across Rajasthan & MP)
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="hidden md:inline text-white/80">Direct Booking Contacts:</span>
            <div className="flex items-center gap-3">
              <a
                href={`tel:${BUSINESS_INFO.primaryPhoneRaw}`}
                className="hover:text-white transition-colors flex items-center gap-1 font-semibold"
              >
                <Phone className="w-3 h-3 text-[#C9A84C]" />
                {BUSINESS_INFO.primaryPhone}
              </a>
              <span className="text-[#C9A84C]/40">|</span>
              <a
                href={`https://wa.me/${BUSINESS_INFO.primaryWhatsapp}?text=${encodeURIComponent("Hello JMD Caters! I want to inquire about catering services for my upcoming event.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1 text-emerald-400 font-medium"
              >
                <MessageCircle className="w-3 h-3" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#3F0B0B]/95 backdrop-blur-md shadow-xl border-b border-[#C9A84C]/40 py-2.5"
            : "bg-[#4A0E0E] border-b border-[#C9A84C]/30 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-[#C9A84C] shadow-md group-hover:scale-105 transition-transform bg-[#240808] flex items-center justify-center p-0.5">
                <Image
                  src="/logo.png"
                  alt="JMD Events & Caters"
                  width={56}
                  height={56}
                  className="object-cover w-full h-full rounded-full"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-royal text-xl sm:text-2xl font-bold tracking-wide text-[#F5E6B3] group-hover:text-white transition-colors">
                  JMD CATERS
                </span>
                <span className="text-[10px] sm:text-[11px] tracking-widest text-[#E7C970]/90 uppercase font-medium">
                  Events & Royal Catering
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-md text-sm font-medium transition-all relative ${
                      isActive
                        ? "text-[#F5E6B3] font-semibold"
                        : "text-white/90 hover:text-[#F5E6B3] hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#C9A84C] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Call Owners Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setCallDropdownOpen(!callDropdownOpen)}
                  onBlur={() => setTimeout(() => setCallDropdownOpen(false), 250)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-[#C9A84C]/40 text-white text-xs font-semibold tracking-wide transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>Call Owners</span>
                  <ChevronDown className="w-3 h-3 text-[#C9A84C]" />
                </button>

                {callDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-[#2A0808] border border-[#C9A84C]/50 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C9A84C] border-b border-white/10 mb-1">
                      Direct Contact Numbers
                    </div>
                    {BUSINESS_INFO.contacts.map((contact) => (
                      <a
                        key={contact.name}
                        href={`tel:${contact.phoneRaw}`}
                        className="flex flex-col px-3 py-2 rounded-lg hover:bg-white/10 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-white font-medium text-xs group-hover:text-[#F5E6B3]">
                            {contact.name}
                          </span>
                          <span className="text-emerald-400 text-[10px] font-bold">CALL NOW</span>
                        </div>
                        <span className="text-[#C9A84C] text-[11px] font-mono">{contact.phone}</span>
                        <span className="text-white/50 text-[10px]">{contact.role}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Get Quote / Book Now CTA */}
              <Link
                href="/contact"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#D4AF37] via-[#F5E6B3] to-[#C9A84C] text-[#2A0808] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg hover:shadow-[#C9A84C]/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#2A0808]" />
                <span>Get Free Quote</span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href="/contact"
                className="sm:hidden flex items-center px-2.5 py-1.5 rounded-md bg-[#C9A84C] text-[#2A0808] text-xs font-bold"
              >
                Quote
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-white/10 text-[#F5E6B3] hover:bg-white/20 border border-[#C9A84C]/40"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#2F0909] border-t border-[#C9A84C]/30 px-4 pt-3 pb-6 space-y-3">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#6B1A1A] text-[#F5E6B3] font-bold border-l-4 border-[#C9A84C]"
                        : "text-white/90 hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2">
              <div className="text-[11px] uppercase tracking-wider text-[#C9A84C] font-bold px-1">
                Call Our Event Managers:
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {BUSINESS_INFO.contacts.map((c) => (
                  <a
                    key={c.name}
                    href={`tel:${c.phoneRaw}`}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-[#3D0C0C] border border-[#C9A84C]/30 text-white text-xs"
                  >
                    <div>
                      <div className="font-semibold text-[#F5E6B3]">{c.name}</div>
                      <div className="text-[11px] text-white/70">{c.phone}</div>
                    </div>
                    <span className="px-2 py-1 rounded bg-emerald-700 text-white text-[10px] font-bold">
                      CALL
                    </span>
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={`https://wa.me/${BUSINESS_INFO.primaryWhatsapp}?text=${encodeURIComponent("Hello JMD Caters! I want to inquire about catering services for my upcoming event.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#C9A84C] text-[#2A0808] text-xs font-bold uppercase tracking-wider"
                >
                  <Utensils className="w-4 h-4" />
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
