import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";
import SiteSettingsProvider from "@/components/SiteSettingsProvider";
import { getSiteSettings } from "@/lib/data/site";
import { SITE_URL } from "@/lib/site-url";

/** Shared frame for every public page: header, footer, WhatsApp button and business settings. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  // Business details for search engines (Google local results).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: settings.name,
    description: settings.tagline,
    url: SITE_URL,
    telephone: settings.primaryPhone,
    email: settings.email || undefined,
    servesCuisine: ["Rajasthani", "North Indian", "Vegetarian"],
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address.split(",")[0],
      addressLocality: settings.city,
      addressRegion: settings.state,
      postalCode: settings.pincode,
      addressCountry: "IN",
    },
    areaServed: settings.serviceAreas,
    sameAs: settings.googleProfileUrl ? [settings.googleProfileUrl] : undefined,
  };

  return (
    <SiteSettingsProvider settings={settings}>
      <div className="flex flex-col min-h-screen bg-[#FAF6F0]">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppFloating />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </div>
    </SiteSettingsProvider>
  );
}
