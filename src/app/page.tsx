import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EventServices from "@/components/EventServices";
import FeaturedPackages from "@/components/FeaturedPackages";
import LiveCountersShowcase from "@/components/LiveCountersShowcase";
import CostEstimator from "@/components/CostEstimator";
import WhyChooseUs from "@/components/WhyChooseUs";
import GalleryGrid from "@/components/GalleryGrid";
import TestimonialSlider from "@/components/TestimonialSlider";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <EventServices />
        <CostEstimator />
        <FeaturedPackages />
        <LiveCountersShowcase />
        <WhyChooseUs />
        <GalleryGrid limit={6} />
        <TestimonialSlider />
        <BookingForm />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
