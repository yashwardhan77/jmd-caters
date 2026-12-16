"use client";

import { useState } from "react";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { submitEnquiry } from "@/lib/actions/enquiry";
import type { CateringPackage } from "@/types";
import { CheckCircle2, AlertCircle, Phone } from "lucide-react";

const inputClass =
  "w-full bg-white border border-black/15 rounded-md px-3 py-2.5 text-base text-[#1E1A1A] focus:border-[#6B1A1A] focus:ring-1 focus:ring-[#6B1A1A] focus:outline-none";
const labelClass = "block text-sm font-medium text-[#3B302B] mb-1";

export default function BookingForm({
  packages,
  initialMenu = "",
}: {
  packages: CateringPackage[];
  /** Package name to preselect, e.g. from "Ask for this menu". */
  initialMenu?: string;
}) {
  const settings = useSiteSettings();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: settings.eventTypes[0] ?? "",
    eventDate: "",
    guestCount: 250,
    packagePreference: packages.some((p) => p.name === initialMenu) ? initialMenu : "",
    venueCity: settings.city || "",
    message: "",
    website: "", // hidden spam trap
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const update = (field: keyof typeof formData, value: string | number) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.eventDate) {
      setErrorMsg("Please fill in your name, phone number and event date.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    try {
      const result = await submitEnquiry({
        name: formData.name,
        phone: formData.phone,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        guestCount: Number(formData.guestCount),
        packagePreference: formData.packagePreference,
        venueCity: formData.venueCity,
        message: formData.message,
        website: formData.website,
      });
      if (result.ok) setSubmitted(true);
      else setErrorMsg(result.error);
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMsg("Something went wrong. Please call or WhatsApp us instead.");
    } finally {
      setLoading(false);
    }
  };

  const whatsappUrl = () => {
    const text = `Namaste! I sent an enquiry on your website.
Name: ${formData.name}
Phone: ${formData.phone}
Event: ${formData.eventType}
Date: ${formData.eventDate}
Guests: ${formData.guestCount}
Menu: ${formData.packagePreference || "Not decided yet"}
Place: ${formData.venueCity}${formData.message ? `\nNotes: ${formData.message}` : ""}`;
    return `https://wa.me/${settings.primaryWhatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="book" className="py-16 sm:py-20 bg-[#F3ECE0] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">Tell us about your event</h2>
          <p className="mt-3 text-[#5C4D45] leading-relaxed">
            Send this form and we will call you back to talk about the menu and the price. Or call one of us
            directly:
          </p>
          <ul className="mt-6 divide-y divide-black/10 border-y border-black/10">
            {settings.contacts.map((c) => (
              <li key={c.name} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <div className="font-semibold text-[#1E1A1A]">{c.name}</div>
                  <div className="text-sm text-[#5C4D45]">{c.role}</div>
                </div>
                <div className="text-right text-sm font-semibold whitespace-nowrap">
                  <a href={`tel:${c.phoneRaw}`} className="flex items-center justify-end gap-1.5 text-[#6B1A1A]">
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
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 bg-white rounded-lg border border-black/10 p-5 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="mt-4 font-royal text-2xl font-bold text-[#3F0B0B]">Thank you, {formData.name}</h3>
              <p className="mt-2 text-[#5C4D45] max-w-md mx-auto">
                We have your enquiry for <strong>{formData.eventType}</strong> on <strong>{formData.eventDate}</strong>.
                We will call you on <strong>{formData.phone}</strong>.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-md bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold"
                >
                  Also send on WhatsApp
                </a>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-md border border-black/15 text-[#3B302B] font-semibold hover:bg-black/5"
                >
                  Send another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errorMsg && (
                <div role="alert" className="p-3 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm flex gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bf-name" className={labelClass}>Your name *</label>
                  <input id="bf-name" type="text" required autoComplete="name" value={formData.name}
                    onChange={(e) => update("name", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="bf-phone" className={labelClass}>Mobile number *</label>
                  <input id="bf-phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="10-digit mobile"
                    value={formData.phone} onChange={(e) => update("phone", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="bf-event" className={labelClass}>Occasion *</label>
                  <select id="bf-event" value={formData.eventType} onChange={(e) => update("eventType", e.target.value)} className={inputClass}>
                    {settings.eventTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="bf-date" className={labelClass}>Event date *</label>
                  <input id="bf-date" type="date" required value={formData.eventDate}
                    onChange={(e) => update("eventDate", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="bf-guests" className={labelClass}>Number of guests</label>
                  <input id="bf-guests" type="number" min={10} max={20000} step={10} value={formData.guestCount}
                    onChange={(e) => update("guestCount", Number(e.target.value))} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="bf-city" className={labelClass}>Town / venue</label>
                  <input id="bf-city" type="text" placeholder="e.g. Jhalawar, Kota" value={formData.venueCity}
                    onChange={(e) => update("venueCity", e.target.value)} className={inputClass} />
                </div>
              </div>

              <div>
                <label htmlFor="bf-package" className={labelClass}>Menu (optional)</label>
                <select id="bf-package" value={formData.packagePreference}
                  onChange={(e) => update("packagePreference", e.target.value)} className={inputClass}>
                  <option value="">Not decided yet</option>
                  {packages.map((p) => (
                    <option key={p.id} value={p.name}>{p.name} (₹{p.pricePerPlate} per plate)</option>
                  ))}
                </select>
              </div>

              {/* Hidden from people; spam bots fill it in */}
              <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                <label>
                  Website
                  <input type="text" tabIndex={-1} autoComplete="off" value={formData.website}
                    onChange={(e) => update("website", e.target.value)} />
                </label>
              </div>

              <div>
                <label htmlFor="bf-notes" className={labelClass}>Anything else? (optional)</label>
                <textarea id="bf-notes" rows={3} placeholder="Dishes you want, live counters, timing, budget..."
                  value={formData.message} onChange={(e) => update("message", e.target.value)} className={inputClass} />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3 rounded-md bg-[#6B1A1A] hover:bg-[#561414] text-white font-semibold disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send enquiry"}
              </button>
              <p className="text-xs text-[#5C4D45]">
                We use your number only to call you about this enquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
