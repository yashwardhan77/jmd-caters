"use client";

import { useState } from "react";
import { EVENT_TYPES, BUSINESS_INFO } from "@/lib/constants";
import { createEnquiry } from "@/lib/supabase/api";
import { Send, CheckCircle2, AlertCircle, Phone, Calendar, Users, MapPin, Sparkles, Utensils } from "lucide-react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: EVENT_TYPES[0],
    eventDate: "",
    guestCount: 250,
    packagePreference: "Royal Gold Wedding Feast",
    venueCity: "Jhalawar",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.eventDate) {
      setErrorMsg("Please fill in your name, phone number, and event date.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      await createEnquiry({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        guestCount: Number(formData.guestCount),
        packagePreference: formData.packagePreference,
        venueCity: formData.venueCity,
        message: formData.message,
      });

      setSubmitted(true);
    } catch (err: any) {
      console.error("Submission error:", err);
      setErrorMsg("Something went wrong. Please call or WhatsApp us directly.");
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppSubmissionUrl = () => {
    const text = `Namaste JMD Caters!
I submitted a booking enquiry on your website:

👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
🎊 Event: ${formData.eventType}
📅 Date: ${formData.eventDate}
👥 Guests: ${formData.guestCount}
🍽️ Package: ${formData.packagePreference}
📍 City / Venue: ${formData.venueCity}
📝 Message: ${formData.message || "Looking forward to your quote!"}`;

    return `https://wa.me/${BUSINESS_INFO.primaryWhatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="book" className="py-20 bg-gradient-to-b from-[#2E0909] to-[#1E0505] text-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#C9A84C]/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#6B1A1A]/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text & Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#C9A84C]/50 text-[#F5E6B3] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>Book Your Auspicious Date</span>
            </div>

            <h2 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5E6B3] leading-tight">
              Let’s Make Your Event <span className="text-gold-gradient">Grand & Delicious</span>
            </h2>

            <p className="text-sm text-white/80 leading-relaxed font-light">
              Submit your event details below to receive a personalized menu quotation and book a free
              tasting session. Our founders personally review and execute every celebration.
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-3 pt-2">
              <div className="text-xs uppercase font-bold text-[#C9A84C] tracking-wider">
                Direct Contact Lines:
              </div>
              {BUSINESS_INFO.contacts.map((c) => (
                <div
                  key={c.name}
                  className="p-3 rounded-xl bg-[#3D0C0C]/90 border border-[#C9A84C]/30 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-[#F5E6B3]">{c.name}</div>
                    <div className="text-[11px] text-white/60">{c.role}</div>
                  </div>
                  <a
                    href={`tel:${c.phoneRaw}`}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-3 h-3" />
                    <span>Call</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF6F0] text-[#1E1A1A] rounded-2xl p-6 sm:p-10 shadow-2xl border-2 border-[#C9A84C] relative">
              {submitted ? (
                <div className="text-center py-10 space-y-5 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-royal text-2xl font-bold text-[#3F0B0B]">
                      Thank You, {formData.name}!
                    </h3>
                    <p className="text-sm text-[#5A453A] max-w-md mx-auto">
                      Your booking enquiry for <strong>{formData.eventType}</strong> on{" "}
                      <strong>{formData.eventDate}</strong> has been received by JMD Caters.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#6B1A1A]/10 border border-[#C9A84C]/40 text-xs text-[#6B1A1A] max-w-md mx-auto">
                    We will call you on <strong>{formData.phone}</strong> shortly to discuss the menu customization and sample tasting.
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppSubmissionUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg"
                    >
                      <Send className="w-4 h-4" />
                      <span>Notify Instantly on WhatsApp</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold"
                    >
                      Submit Another Query
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-black/10 pb-3 mb-2">
                    <h3 className="font-royal text-xl sm:text-2xl font-bold text-[#3F0B0B]">
                      Get A Free Catering Quote
                    </h3>
                    <p className="text-xs text-[#6B1A1A]/80">
                      Fill out this quick form & receive instant customized menu options.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-red-100 border border-red-300 text-red-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Grid fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#6B1A1A] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Vikram Singh"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border border-gray-300 rounded-xl p-2.5 text-xs text-black focus:border-[#6B1A1A] focus:outline-none shadow-sm"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#6B1A1A] mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 98290XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white border border-gray-300 rounded-xl p-2.5 text-xs text-black focus:border-[#6B1A1A] focus:outline-none shadow-sm"
                      />
                    </div>

                    {/* Event Type */}
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#6B1A1A] mb-1">
                        Event Occasion *
                      </label>
                      <select
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        className="w-full bg-white border border-gray-300 rounded-xl p-2.5 text-xs text-black focus:border-[#6B1A1A] focus:outline-none shadow-sm"
                      >
                        {EVENT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Event Date */}
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#6B1A1A] mb-1">
                        Event Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.eventDate}
                        onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                        className="w-full bg-white border border-gray-300 rounded-xl p-2.5 text-xs text-black focus:border-[#6B1A1A] focus:outline-none shadow-sm"
                      />
                    </div>

                    {/* Expected Guests */}
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#6B1A1A] mb-1">
                        Expected Guests
                      </label>
                      <input
                        type="number"
                        min="50"
                        max="10000"
                        step="25"
                        value={formData.guestCount}
                        onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
                        className="w-full bg-white border border-gray-300 rounded-xl p-2.5 text-xs text-black focus:border-[#6B1A1A] focus:outline-none shadow-sm"
                      />
                    </div>

                    {/* City / Venue */}
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#6B1A1A] mb-1">
                        City / Venue Location
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Jhalawar / Kota / Bundi"
                        value={formData.venueCity}
                        onChange={(e) => setFormData({ ...formData, venueCity: e.target.value })}
                        className="w-full bg-white border border-gray-300 rounded-xl p-2.5 text-xs text-black focus:border-[#6B1A1A] focus:outline-none shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Message / Special Requirements */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#6B1A1A] mb-1">
                      Menu Preferences & Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Want authentic Dal Baati counter, live Italian pasta and dessert stall for 500 guests..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl p-2.5 text-xs text-black focus:border-[#6B1A1A] focus:outline-none shadow-sm"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#6B1A1A] via-[#8E2626] to-[#6B1A1A] hover:bg-[#8E2626] text-[#F5E6B3] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:shadow-[#6B1A1A]/40 transition-all disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>{loading ? "Submitting Booking..." : "Request Free Quote & Callback"}</span>
                    </button>
                  </div>

                  <p className="text-center text-[11px] text-gray-500 pt-1">
                    🔒 Your contact details are 100% confidential. No spam guaranteed.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
