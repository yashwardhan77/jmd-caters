import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";
import WhyChooseUs from "@/components/WhyChooseUs";
import { BUSINESS_INFO } from "@/lib/constants";
import { Award, ShieldCheck, HeartHandshake, Phone, MessageCircle, Utensils, MapPin, Sparkles, ChefHat } from "lucide-react";

export default function AboutPage() {
  const founders = [
    {
      name: "Himmat Singh Hada",
      role: "Founder & Operations Director",
      phone: "+91 97722 31100",
      phoneRaw: "9772231100",
      whatsapp: "919772231100",
      bio: "Spearheads event logistics, grand kitchen setups, and on-time execution. With deep expertise in large-scale wedding management, Himmat Singh ensures seamless coordination for gatherings of up to 5,000+ guests.",
      initials: "HH",
    },
    {
      name: "Vijay Singh Hada",
      role: "Co-Founder & Event Head",
      phone: "+91 85297 17845",
      phoneRaw: "8529717845",
      whatsapp: "918529717845",
      bio: "Leads client relations, menu curation, and bespoke dining concepts. Vijay Singh personally consults with families to craft personalized multi-cuisine and royal traditional menus tailored to their celebrations.",
      initials: "VH",
    },
    {
      name: "Ajay Singh Khinchi",
      role: "Co-Founder & Catering Manager",
      phone: "+91 72328 24480",
      phoneRaw: "7232824480",
      whatsapp: "917232824480",
      bio: "Oversees culinary authenticity, live cooking theatres, and service staff grooming. Ajay Singh guarantees that every dish meets the highest standards of pure desi ghee flavour and hygiene.",
      initials: "AK",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF6F0]">
      <Navbar />

      <main className="flex-grow">
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#240808] via-[#3D0C0C] to-[#240808] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#C9A84C] relative overflow-hidden text-center">
          <div className="max-w-4xl mx-auto space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#C9A84C]/50 text-[#F5E6B3] text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>Our Story & Leadership</span>
            </div>
            <h1 className="font-royal text-3xl sm:text-5xl font-bold text-[#F5E6B3]">
              About <span className="text-gold-gradient">JMD Events & Caters</span>
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
              Founded on the timeless traditions of Rajasthani hospitality (Atithi Devo Bhava),
              we bring unforgettable dining experiences to life across Rajasthan.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative h-96 sm:h-[460px] rounded-2xl overflow-hidden border-2 border-[#C9A84C] shadow-2xl">
                <Image
                  src="/images/hero_wedding_catering.jpg"
                  alt="JMD Caters Royal Setup"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="font-royal text-2xl font-bold text-[#F5E6B3]">
                    15+ Years of Royal Hospitality
                  </div>
                  <p className="text-xs text-white/80 mt-1">
                    Based in Housing Board, Jhalawar ?" Serving across Rajasthan & MP
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6B1A1A] uppercase tracking-wider">
                <ChefHat className="w-4 h-4 text-[#C9A84C]" />
                <span>The Spirit of Royal Taste</span>
              </div>

              <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#3F0B0B] leading-tight">
                Where Traditional Mewari Heritage Meets Modern Catering Excellence
              </h2>

              <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                JMD Events & Caters was established with a singular vision: to elevate wedding and event
                catering into an art form. Rooted in Jhalawar, Rajasthan, our culinary journey is built
                on honest ingredients, authentic pure desi ghee recipes, and impeccable royal presentation.
              </p>

              <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                From authentic Dal Baati Churma cooked according to generational recipes to cutting-edge
                live cooking stations (Italian Pasta, Woodfired Pizza, Chaat Bazaar, Saffron Dessert Bars),
                we craft every menu with passion, precision, and unconditional devotion to guest satisfaction.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white border border-[#C9A84C]/30 shadow-sm">
                  <div className="font-royal text-2xl font-bold text-[#6B1A1A]">850+</div>
                  <div className="text-xs text-[#7A5845] font-semibold mt-0.5">Events Hosted</div>
                </div>
                <div className="p-4 rounded-xl bg-white border border-[#C9A84C]/30 shadow-sm">
                  <div className="font-royal text-2xl font-bold text-[#6B1A1A]">100%</div>
                  <div className="text-xs text-[#7A5845] font-semibold mt-0.5">Pure Vegetarian</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founders / Leadership Profile Cards */}
        <section className="py-16 bg-white border-y border-[#C9A84C]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B1A1A]/10 border border-[#C9A84C]/40 text-[#6B1A1A] text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
                <span>Our Leadership Team</span>
              </div>
              <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#3F0B0B]">
                Meet The Founders Behind <span className="text-gold-gradient">JMD Caters</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#5A453A]">
                Our founders actively supervise every wedding and celebration on the ground.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {founders.map((founder) => (
                <div
                  key={founder.name}
                  className="royal-card rounded-2xl p-6 bg-[#FAF6F0] border-2 border-[#C9A84C]/30 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Avatar Badge */}
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6B1A1A] to-[#3F0B0B] border-2 border-[#C9A84C] text-[#F5E6B3] flex items-center justify-center font-royal text-xl font-bold shadow-md">
                        {founder.initials}
                      </div>
                      <div>
                        <h3 className="font-royal text-lg font-bold text-[#3F0B0B]">
                          {founder.name}
                        </h3>
                        <p className="text-[11px] text-[#A67C1E] font-bold uppercase tracking-wider">
                          {founder.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-[#4A3B32] leading-relaxed">
                      {founder.bio}
                    </p>
                  </div>

                  {/* Direct Contact Buttons */}
                  <div className="pt-5 mt-4 border-t border-black/5 flex items-center gap-2">
                    <a
                      href={`tel:${founder.phoneRaw}`}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#6B1A1A] hover:bg-[#8E2626] text-[#F5E6B3] text-xs font-bold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{founder.phone}</span>
                    </a>
                    <a
                      href={`https://wa.me/${founder.whatsapp}?text=${encodeURIComponent(`Hello ${founder.name}! I want to discuss catering for our upcoming event.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                      aria-label="WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <WhyChooseUs />
      </main>

      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
