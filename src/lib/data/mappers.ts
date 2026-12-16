import type {
  BusinessContact,
  CateringPackage,
  Enquiry,
  GalleryItem,
  LiveCounter,
  MenuCourse,
  SiteSettings,
  Testimonial,
} from "@/types";

/** Converts database rows (snake_case) into the app's types, and back. */

// Rows come from Supabase without generated types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

export const asStrings = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

const asCourses = (v: unknown): MenuCourse[] =>
  Array.isArray(v)
    ? v
        .filter((c) => c && typeof c.category === "string")
        .map((c) => ({ category: c.category, items: asStrings(c.items) }))
    : [];

/** Digits only, last 10: for tel: links. */
export const phoneRaw = (phone: string) => phone.replace(/\D/g, "").slice(-10);

/** Digits with country code 91: for wa.me links. */
export const whatsappNumber = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
};

export const toSettings = (d: Row): SiteSettings => ({
  name: d.name,
  shortName: d.short_name,
  tagline: d.tagline,
  address: d.address,
  city: d.city,
  state: d.state,
  pincode: d.pincode,
  email: d.email,
  businessHours: d.business_hours,
  primaryPhone: d.primary_phone,
  primaryPhoneRaw: phoneRaw(String(d.primary_phone)),
  primaryWhatsapp: d.primary_whatsapp,
  contacts: Array.isArray(d.contacts) ? (d.contacts as BusinessContact[]) : [],
  serviceAreas: asStrings(d.service_areas),
  eventTypes: asStrings(d.event_types),
  experienceYears: d.experience_years,
  eventsCompleted: d.events_completed,
  rating: d.rating,
  reviewsCount: d.reviews_count,
  heroImage: d.hero_image ?? "",
  aboutImage: d.about_image ?? "",
  teamImage: d.team_image ?? "",
  fssaiNumber: d.fssai_number ?? "",
  googleProfileUrl: d.google_profile_url ?? "",
});

export const toPackage = (d: Row): CateringPackage => ({
  id: d.id,
  name: d.name,
  tagline: d.tagline,
  pricePerPlate: d.price_per_plate,
  minGuests: d.min_guests,
  isPopular: d.is_popular,
  isRoyal: d.is_royal,
  category: d.category,
  image: d.image_url ?? "",
  courses: asCourses(d.courses),
  features: asStrings(d.features),
  active: d.active,
});

export const toLiveCounter = (d: Row): LiveCounter => ({
  id: d.id,
  title: d.title,
  description: d.description,
  pricePerPlate: d.price_per_plate ?? undefined,
  items: asStrings(d.items),
  image: d.image_url ?? "",
  popular: d.popular,
  active: d.active,
});

export const toGalleryItem = (d: Row): GalleryItem => ({
  id: d.id,
  title: d.title,
  category: d.category,
  imageUrl: d.image_url,
  description: d.description,
  featured: d.featured,
  active: d.active,
});

export const toTestimonial = (d: Row): Testimonial => ({
  id: d.id,
  name: d.name,
  location: d.location,
  eventType: d.event_type,
  guestCount: d.guest_count ?? undefined,
  rating: d.rating,
  review: d.review,
  date: d.date_label,
  active: d.active,
});

export const toEnquiry = (d: Row): Enquiry => ({
  id: d.id,
  name: d.name,
  phone: d.phone,
  email: d.email ?? "",
  eventType: d.event_type,
  eventDate: d.event_date,
  guestCount: d.guest_count,
  packagePreference: d.package_preference ?? "",
  venueCity: d.venue_city,
  message: d.message ?? "",
  status: d.status,
  adminNotes: d.admin_notes ?? "",
  createdAt: d.created_at,
});
