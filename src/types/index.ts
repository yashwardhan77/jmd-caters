export interface BusinessContact {
  name: string;
  role: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  bio?: string;
}

/** Business details shown across the public site (the `settings` table). */
export interface SiteSettings {
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  email: string;
  businessHours: string;
  primaryPhone: string;
  /** Last 10 digits of primaryPhone, for tel: links. */
  primaryPhoneRaw: string;
  /** Digits with country code, for wa.me links. */
  primaryWhatsapp: string;
  contacts: BusinessContact[];
  serviceAreas: string[];
  eventTypes: string[];
  experienceYears: number;
  eventsCompleted: string;
  rating: string;
  reviewsCount: string;
  /** Photo URLs; empty string = not set. */
  heroImage: string;
  aboutImage: string;
  teamImage: string;
  /** 14-digit FSSAI licence number; empty = not shown. */
  fssaiNumber: string;
  /** Link to the Google Business profile / reviews; empty = not shown. */
  googleProfileUrl: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface MenuItem {
  name: string;
  description?: string;
  isSpecial?: boolean;
}

export interface MenuCourse {
  category: string;
  items: string[];
}

export interface CateringPackage {
  id: string;
  name: string;
  tagline: string;
  pricePerPlate: number;
  minGuests: number;
  isPopular?: boolean;
  isRoyal?: boolean;
  category: 'wedding' | 'reception' | 'birthday' | 'corporate' | 'traditional' | 'custom';
  image: string;
  courses: MenuCourse[];
  features: string[];
  active: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'wedding' | 'buffet' | 'live-counters' | 'desserts' | 'outdoor' | 'corporate';
  imageUrl: string;
  description?: string;
  featured?: boolean;
  active?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  eventType: string;
  guestCount?: number;
  rating: number;
  review: string;
  date: string;
  active?: boolean;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  packagePreference?: string;
  venueCity: string;
  message?: string;
  status: 'new' | 'contacted' | 'confirmed' | 'completed' | 'cancelled';
  adminNotes?: string;
  createdAt: string;
}

export interface LiveCounter {
  id: string;
  title: string;
  description: string;
  pricePerPlate?: number;
  items: string[];
  image: string;
  popular?: boolean;
  active?: boolean;
}

