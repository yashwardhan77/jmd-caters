import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import BookingForm from "@/components/BookingForm";
import BookingFormFromUrl from "@/components/BookingFormFromUrl";
import FaqAccordion from "@/components/FaqAccordion";
import { getFaqs, getPackages, getSiteSettings } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp or send an enquiry for wedding and function catering.",
};

export default async function ContactPage() {
  const [settings, faqs, packages] = await Promise.all([getSiteSettings(), getFaqs(), getPackages()]);
  const mapQuery = encodeURIComponent(`${settings.name}, ${settings.address}`);

  return (
    <>
      <PageHeader
        title="Contact us"
        intro="Call or WhatsApp any of us, or send the form below and we will call you back."
      />

      <Suspense fallback={<BookingForm packages={packages} />}>
        <BookingFormFromUrl packages={packages} />
      </Suspense>

      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">Common questions</h2>
            <div className="mt-6">
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
          <div>
            <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">Find us</h2>
            <p className="mt-2 text-[#5C4D45]">
              {settings.address}
              <br />
              {settings.businessHours}
              {settings.email && (
                <>
                  <br />
                  <a href={`mailto:${settings.email}`} className="text-[#6B1A1A]">
                    {settings.email}
                  </a>
                </>
              )}
            </p>
            <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-lg border border-black/10 bg-stone-200">
              <iframe
                title={`Map: ${settings.name}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 text-sm font-semibold">
              <a
                href={settings.googleProfileUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6B1A1A] hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
            <p className="mt-6 text-sm text-[#5C4D45]">
              <span className="font-semibold text-[#1E1A1A]">Where we cater: </span>
              {settings.serviceAreas.join(", ")} and nearby towns.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
