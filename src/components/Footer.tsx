import Link from "next/link";
import Image from "next/image";
import { BUSINESS_INFO } from "@/lib/constants";
import { Phone, Mail, MapPin, MessageCircle, Clock, ShieldCheck, Heart, ChefHat, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#240808] text-white/80 border-t-2 border-[#C9A84C] relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#C9A84C_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#C9A84C] bg-[#1a0505] p-0.5 shadow-lg">
                <Image
                  src="/logo.png"
                  alt="JMD Events & Caters"
                  width={56}
                  height={56}
                  className="object-cover w-full h-full rounded-full"
                />
              </div>
              <div>
                <h3 className="font-royal text-xl font-bold text-[#F5E6B3] tracking-wide">
                  JMD EVENTS & CATERS
                </h3>
                <p className="text-xs text-[#E7C970] font-medium tracking-wider uppercase">
                  Royal Rajasthani Hospitality
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Jhalawar’s premier catering & event dining service. Transforming weddings,
              receptions, and private celebrations into unforgettable royal feasts with authentic
              taste and immaculate hygiene.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs text-[#E7C970]">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Pure Vegetarian & FSSAI Approved Ingredients</span>
            </div>
          </div>

          {/* Column 2: Quick Links & Services */}
          <div>
            <h4 className="font-royal text-base font-bold text-[#F5E6B3] uppercase tracking-wider mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-[#C9A84C]" />
              Event Cuisines & Menus
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/packages" className="hover:text-[#F5E6B3] transition-colors flex items-center justify-between group">
                  <span>Royal Wedding Feast</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#C9A84C] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#F5E6B3] transition-colors flex items-center justify-between group">
                  <span>Rajwada Dal Baati Churma</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#C9A84C] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#F5E6B3] transition-colors flex items-center justify-between group">
                  <span>Live Chaat & Street Food Lounge</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#C9A84C] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#F5E6B3] transition-colors flex items-center justify-between group">
                  <span>Italian & Multi-Cuisine Buffets</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#C9A84C] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#F5E6B3] transition-colors flex items-center justify-between group">
                  <span>Photo Portfolio Gallery</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#C9A84C] transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F5E6B3] transition-colors flex items-center justify-between group">
                  <span>About Our Founders</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#C9A84C] transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Leadership & Direct Contacts */}
          <div>
            <h4 className="font-royal text-base font-bold text-[#F5E6B3] uppercase tracking-wider mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C9A84C]" />
              Event Directors
            </h4>
            <div className="space-y-3">
              {BUSINESS_INFO.contacts.map((contact) => (
                <div key={contact.name} className="p-2.5 rounded-lg bg-[#330A0A] border border-[#C9A84C]/25 text-xs">
                  <div className="font-semibold text-[#F5E6B3] flex items-center justify-between">
                    <span>{contact.name}</span>
                    <span className="text-[10px] text-[#C9A84C] uppercase tracking-wider">{contact.role.split("&")[0]}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-white/90">
                    <a href={`tel:${contact.phoneRaw}`} className="font-mono hover:text-emerald-400 flex items-center gap-1">
                      <Phone className="w-3 h-3 text-[#C9A84C]" />
                      {contact.phone}
                    </a>
                    <a
                      href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hello " + contact.name + "! I want to inquire about catering services for my event.")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 text-[11px]"
                    >
                      <MessageCircle className="w-3 h-3" />
                      Chat
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Location & Operating Hours */}
          <div className="space-y-3">
            <h4 className="font-royal text-base font-bold text-[#F5E6B3] uppercase tracking-wider mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C9A84C]" />
              Headquarters
            </h4>
            <div className="text-xs sm:text-sm text-white/80 space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                <span>
                  <strong>JMD Events & Caters</strong>
                  <br />
                  Housing Board Colony,
                  <br />
                  Jhalawar, Rajasthan ?" 326001
                </span>
              </p>

              <p className="flex items-center gap-2 text-xs">
                <Clock className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
                <span>Open Everyday: 8:00 AM ?" 10:30 PM</span>
              </p>

              <div className="pt-2">
                <div className="text-[11px] font-bold text-[#C9A84C] uppercase tracking-wider mb-1">
                  Catering Service Coverage:
                </div>
                <p className="text-xs text-white/70">
                  Jhalawar, Kota, Baran, Bundi, Jhalrapatan, Bhawani Mandi, Aklera, and nearby districts.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/admin/login"
                  className="inline-flex items-center gap-1 text-[11px] text-[#C9A84C]/60 hover:text-[#C9A84C] transition-colors"
                >
                  Admin Portal Login ??
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>
            © {new Date().getFullYear()} JMD Events & Caters, Jhalawar. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-[#E7C970]/80">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>for Royal Celebrations in Rajasthan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
