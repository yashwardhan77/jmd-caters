import HeroSection from "@/components/HeroSection";
import HomeServices from "@/components/HomeServices";
import HomePackages from "@/components/HomePackages";
import HomeGallery from "@/components/HomeGallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialSlider from "@/components/TestimonialSlider";
import BookingForm from "@/components/BookingForm";
import { getGallery, getPackages, getSiteSettings, getTestimonials } from "@/lib/data/site";

export default async function Home() {
  const [settings, packages, gallery, testimonials] = await Promise.all([
    getSiteSettings(),
    getPackages(),
    getGallery(),
    getTestimonials(),
  ]);

  return (
    <>
      <HeroSection settings={settings} />
      <HomeServices />
      <HomePackages packages={packages} />
      <HomeGallery items={gallery} />
      <WhyChooseUs city={settings.city} />
      <TestimonialSlider testimonials={testimonials} settings={settings} />
      <BookingForm packages={packages} />
    </>
  );
}
