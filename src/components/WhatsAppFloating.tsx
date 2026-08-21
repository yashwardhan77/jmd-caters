"use client";

import { useState } from "react";
import { BUSINESS_INFO } from "@/lib/constants";
import { MessageCircle, Phone, X, ChevronUp, Sparkles, Send } from "lucide-react";

export default function WhatsAppFloating() {
  const [isOpen, setIsOpen] = useState(false);
  const [quickEvent, setQuickEvent] = useState("Wedding");
  const [quickGuests, setQuickGuests] = useState("300");

  const generateWhatsAppUrl = (whatsappNumber: string) => {
    const text = `Namaste! I am visiting your website and want to inquire about catering services for a ${quickEvent} with approx ${quickGuests} guests. Please share menu options and price estimate.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Floating Popup Modal */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-[#2A0808] border-2 border-[#C9A84C] rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#4A0E0E] to-[#6B1A1A] p-4 text-white border-b border-[#C9A84C]/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-royal text-sm font-bold text-[#F5E6B3]">
                  JMD Caters WhatsApp
                </h4>
                <p className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Online ?" Instant Reply
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10"
              aria-label="Close WhatsApp chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 bg-[#1F0505] text-xs">
            <div className="p-2.5 rounded-lg bg-[#380C0C] border border-[#C9A84C]/25 text-white/90">
              <p className="font-medium text-[#F5E6B3] flex items-center gap-1 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
                Planning an Event in Rajasthan?
              </p>
              <p className="text-white/75 text-[11px]">
                Chat directly with our event directors for customized menu packages, live counter options & best rates.
              </p>
            </div>

            {/* Quick selectors */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] uppercase font-bold text-[#C9A84C] block mb-1">
                  Event Type
                </label>
                <select
                  value={quickEvent}
                  onChange={(e) => setQuickEvent(e.target.value)}
                  className="w-full bg-[#2A0808] border border-white/20 rounded-md p-1.5 text-white text-xs focus:border-[#C9A84C] focus:outline-none"
                >
                  <option value="Wedding">Wedding</option>
                  <option value="Reception / Sangeet">Reception / Sangeet</option>
                  <option value="Birthday Party">Birthday Party</option>
                  <option value="Griha Pravesh">Griha Pravesh</option>
                  <option value="Corporate Dinner">Corporate Dinner</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-[#C9A84C] block mb-1">
                  Estimated Guests
                </label>
                <select
                  value={quickGuests}
                  onChange={(e) => setQuickGuests(e.target.value)}
                  className="w-full bg-[#2A0808] border border-white/20 rounded-md p-1.5 text-white text-xs focus:border-[#C9A84C] focus:outline-none"
                >
                  <option value="100 to 250">100 - 250 Guests</option>
                  <option value="250 to 500">250 - 500 Guests</option>
                  <option value="500 to 1000">500 - 1,000 Guests</option>
                  <option value="1000+">1,000+ Guests</option>
                </select>
              </div>
            </div>

            {/* Select Contact Owner */}
            <div className="pt-2 border-t border-white/10 space-y-1.5">
              <div className="text-[10px] uppercase tracking-wider text-[#C9A84C] font-bold">
                Choose Event Manager to Chat:
              </div>

              {BUSINESS_INFO.contacts.map((contact) => (
                <a
                  key={contact.name}
                  href={generateWhatsAppUrl(contact.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 rounded-lg bg-[#2E0A0A] hover:bg-emerald-950/60 border border-[#C9A84C]/30 hover:border-emerald-500 transition-all group"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-700/60 flex items-center justify-center text-emerald-300 text-xs font-bold">
                      {contact.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-white group-hover:text-emerald-300">
                        {contact.name}
                      </div>
                      <div className="text-[10px] text-white/50">{contact.phone}</div>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                    <Send className="w-3 h-3" />
                    Chat
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl hover:shadow-emerald-500/50 border-2 border-white/40 transition-all duration-300 transform hover:scale-105 active:scale-95"
        aria-label="Open WhatsApp live inquiry"
      >
        <div className="relative">
          <MessageCircle className="w-6 h-6 fill-white" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-300 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-400 rounded-full" />
        </div>
        <span className="font-bold text-xs sm:text-sm tracking-wide hidden sm:inline">
          {isOpen ? "Close Chat" : "Inquire on WhatsApp"}
        </span>
        <ChevronUp
          className={`w-4 h-4 transition-transform duration-300 hidden sm:inline ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>
  );
}
