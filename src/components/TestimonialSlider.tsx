import type { SiteSettings, Testimonial } from "@/types";
import { Star } from "lucide-react";

/**
 * Customer reviews. Shown only when there are real reviews (added in admin)
 * or a Google profile link to send visitors to.
 */
export default function TestimonialSlider({
  testimonials,
  settings,
}: {
  testimonials: Testimonial[];
  settings: SiteSettings;
}) {
  const google = settings.googleProfileUrl;
  if (testimonials.length === 0 && !google) return null;

  return (
    <section className="py-16 sm:py-20 bg-white border-y border-black/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">What our customers say</h2>
          {google && (
            <a
              href={google}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#6B1A1A] hover:underline"
            >
              {settings.rating
                ? `★ ${settings.rating} on Google${settings.reviewsCount ? ` (${settings.reviewsCount} reviews)` : ""} →`
                : "Read our reviews on Google →"}
            </a>
          )}
        </div>

        {testimonials.length > 0 && (
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <figure key={t.id} className="rounded-lg border border-black/10 p-6 flex flex-col">
                <div className="flex gap-0.5" aria-label={`${t.rating} out of 5`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < t.rating ? "fill-[#C9A84C] text-[#C9A84C]" : "text-black/15"}`}
                    />
                  ))}
                </div>
                <blockquote className="mt-3 text-[#3B302B] leading-relaxed flex-1">{t.review}</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-[#1E1A1A]">{t.name}</span>
                  <span className="text-[#5C4D45]">
                    {[t.eventType, t.location, t.date].filter(Boolean).map((x) => ` · ${x}`)}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
