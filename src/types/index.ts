export interface BusinessContact {
  name: string;
  role: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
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

export interface BusinessSettings {
  name: string;
  tagline: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  email: string;
  primaryPhone: string;
  primaryWhatsapp: string;
  contacts: BusinessContact[];
  adminPasscode: string;
}
