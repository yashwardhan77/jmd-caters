"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";
import BookingForm from "@/components/BookingForm";
import { BUSINESS_INFO, FAQS } from "@/lib/constants";
import { Phone, Mail, MapPin, MessageCircle, Clock, ChevronDown, Sparkles, HelpCircle } from "lucide-react";

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF6F0]">
      <Navbar />

      <main className="flex-grow">
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#240808] via-[#3D0C0C] to-[#240808] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#C9A84C] relative overflow-hidden text-center">
          <div className="max-w-4xl mx-auto space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#C9A84C]/50 text-[#F5E6B3] text-xs font-bold uppercase tracking-wider">
              <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>Get in Touch With Founders</span>
            </div>
            <h1 className="font-royal text-3xl sm:text-5xl font-bold text-[#F5E6B3]">
              Contact <span className="text-gold-gradient">JMD Events & Caters</span>
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
              We would love to hear about your dream celebration. Reach out directly to our founders
              or submit an enquiry for immediate consultation and customized quotes.
            </p>
          </div>
        </div>

        {/* Contact Info Cards */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS_INFO.contacts.map((contact) => (
              <div
                key={contact.name}
                className="royal-card bg-white rounded-2xl p-6 border-2 border-[#C9A84C]/40 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-[#6B1A1A]/10 text-[#6B1A1A] text-[10px] font-bold uppercase tracking-wider">
                      {contact.role}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#C9A84C]/20 flex items-center justify-center text-[#6B1A1A]">
                      <Phone className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-royal text-lg font-bold text-[#3F0B0B]">
                    {contact.name}
                  </h3>
                  <p className="text-xs text-[#7A5845]">
                    Direct consultation, booking schedules, and custom menu adjustments.
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-black/5 flex items-center gap-2">
                  <a
                    href={`tel:${contact.phoneRaw}`}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#6B1A1A] hover:bg-[#8E2626] text-[#F5E6B3] text-xs font-bold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{contact.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hello ${contact.name}! I want to discuss catering for our event.`)}`}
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

        {/* Booking Form Integration */}
        <div className="mt-12">
          <BookingForm />
        </div>

        {/* Location & Map Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-[#C9A84C]/30 shadow-xl">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6B1A1A] uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-[#C9A84C]" />
                <span>Visit Our Office & Tasting Kitchen</span>
              </div>
              <h2 className="font-royal text-2xl sm:text-3xl font-bold text-[#3F0B0B]">
                Housing Board Colony, Jhalawar
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#4A3B32]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0 mt-1" />
                  <span>
                    <strong>JMD Events & Caters Headquarters</strong>
                    <br />
                    Housing Board, Jhalawar, Rajasthan ?" 326001
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#C9A84C] shrink-0" />
                  <span>Operating Hours: 8:00 AM ?" 10:30 PM (All 7 Days)</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C9A84C] shrink-0" />
                  <span>Email: {BUSINESS_INFO.email}</span>
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#C9A84C]/25 text-xs text-[#6B1A1A]">
                <strong>Service Areas:</strong> Jhalawar, Kota, Bundi, Baran, Jhalrapatan, Bhawani Mandi, Aklera, Pirawa, Ramganj Mandi, and nearby areas across Rajasthan and Madhya Pradesh.
              </div>
            </div>

            {/* Map Embed or Visual Placeholder */}
            <div className="lg:col-span-7 h-72 sm:h-80 rounded-2xl overflow-hidden border-2 border-[#C9A84C]/30 shadow-inner bg-stone-100">
              <iframe
                title="JMD Events & Caters Jhalawar Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58012.37895232757!2d76.12646698943714!3d24.593798991668856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3965561be7bfd531%3A0x6b1008064d8ba986!2sJhalawar%2C%20Rajasthan%20326001!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="py-16 bg-[#FAF6F0] border-t border-[#C9A84C]/25">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B1A1A]/10 border border-[#C9A84C]/40 text-[#6B1A1A] text-xs font-bold uppercase tracking-wider mb-2">
                <HelpCircle className="w-3.5 h-3.5 text-[#C9A84C]" />
                <span>Got Questions?</span>
              </div>
              <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#3F0B0B]">
                Frequently Asked <span className="text-gold-gradient">Questions</span>
              </h2>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="royal-card rounded-xl bg-white border border-[#C9A84C]/30 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 font-royal font-bold text-sm sm:text-base text-[#3F0B0B] hover:text-[#6B1A1A] transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#C9A84C] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-[#4A3B32] leading-relaxed border-t border-black/5 pt-3 animate-in fade-in duration-200">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
