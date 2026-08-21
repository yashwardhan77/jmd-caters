import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";
import GalleryGrid from "@/components/GalleryGrid";
import { Camera, Sparkles } from "lucide-react";

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF6F0]">
      <Navbar />

      <main className="flex-grow">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-[#240808] via-[#3D0C0C] to-[#240808] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#C9A84C] relative overflow-hidden text-center">
          <div className="max-w-4xl mx-auto space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#C9A84C]/50 text-[#F5E6B3] text-xs font-bold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>Event Photo Portfolio</span>
            </div>
            <h1 className="font-royal text-3xl sm:text-5xl font-bold text-[#F5E6B3]">
              Royal Celebrations & <span className="text-gold-gradient">Catering Gallery</span>
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
              Witness the majesty of real weddings, palace lawn banquets, traditional Rajwada feasts,
              and live food counter presentations curated by JMD Events & Caters.
            </p>
          </div>
        </div>

        {/* Full Gallery Grid with all categories and lightbox */}
        <GalleryGrid />
      </main>

      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
