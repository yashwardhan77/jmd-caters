import { BusinessContact, CateringPackage, GalleryItem, LiveCounter, Testimonial } from "@/types";

export const BUSINESS_INFO = {
  name: "JMD Events & Caters",
  shortName: "JMD Caters",
  tagline: "Crafting Unforgettable Flavors & Royal Celebrations",
  experienceYears: 15,
  eventsCompleted: "850+",
  rating: "4.9",
  reviewsCount: "320+",
  address: "Housing Board Colony, Jhalawar, Rajasthan 326001",
  city: "Jhalawar",
  state: "Rajasthan",
  pincode: "326001",
  email: "jmdcatersjhalawar@gmail.com",
  serviceAreas: ["Jhalawar", "Kota", "Bundi", "Baran", "Jhalrapatan", "Aklera", "Bhawani Mandi", "Across Rajasthan & MP Border"],
  contacts: [
    {
      name: "Himmat Singh Hada",
      role: "Founder & Operations Director",
      phone: "+91 97722 31100",
      phoneRaw: "9772231100",
      whatsapp: "919772231100",
    },
    {
      name: "Vijay Singh Hada",
      role: "Co-Founder & Event Head",
      phone: "+91 85297 17845",
      phoneRaw: "8529717845",
      whatsapp: "918529717845",
    },
    {
      name: "Ajay Singh Khinchi",
      role: "Co-Founder & Catering Manager",
      phone: "+91 72328 24480",
      phoneRaw: "7232824480",
      whatsapp: "917232824480",
    },
  ] as BusinessContact[],
  primaryPhone: "+91 85297 17845",
  primaryPhoneRaw: "8529717845",
  primaryWhatsapp: "918529717845",
};

export const INITIAL_PACKAGES: CateringPackage[] = [
  {
    id: "pkg-silver-delight",
    name: "Silver Grand Buffet",
    tagline: "Ideal for Birthdays, Anniversaries & Pre-Wedding Gatherings",
    pricePerPlate: 450,
    minGuests: 100,
    category: "birthday",
    image: "/images/live_chaat_counter.jpg",
    features: [
      "1 Welcome Drink & 2 Appetizers",
      "2 Paneer & Seasonal Main Dishes",
      "Dal Tadka & Steamed Basmati Rice",
      "Assorted Indian Breads (Tandoori Roti, Naan)",
      "1 Live Chaat Counter included",
      "1 Traditional Hot Dessert + Ice Cream",
      "Full Buffet Setup & Service Staff",
    ],
    courses: [
      {
        category: "Welcome Drinks & Starters",
        items: ["Fresh Mint Lemonade", "Hara Bhara Kabab", "Crispy Paneer Finger", "Tomato Soup with Croutons"],
      },
      {
        category: "Main Course",
        items: ["Paneer Butter Masala", "Mix Veg Kolhapuri", "Dal Fry Tadka", "Jeera Basmati Rice", "Butter Naan & Tandoori Roti", "Boondi Raita"],
      },
      {
        category: "Salads & Accompaniments",
        items: ["Green Salad Platter", "Papad Roasted & Fried", "Mint Chutney", "Mix Pickle"],
      },
      {
        category: "Desserts",
        items: ["Hot Gulab Jamun", "Vanilla Ice Cream with Chocolate Sauce"],
      },
    ],
    active: true,
  },
  {
    id: "pkg-royal-gold",
    name: "Royal Gold Wedding Feast",
    tagline: "Our Most Popular Wedding & Reception Package",
    pricePerPlate: 650,
    minGuests: 150,
    isPopular: true,
    category: "wedding",
    image: "/images/hero_wedding_catering.jpg",
    features: [
      "2 Welcome Mocktails & 4 Starters",
      "Paneer Lababdar & Shahi Kofta Curry",
      "Dal Makhani slow-cooked for 12 hours",
      "Dum Pulao & Kashmiri Pulao",
      "2 Live Counters (Chaat + Pasta/Tandoor)",
      "Choice of 2 Premium Desserts + Kulfi",
      "Royal Brass & Copper Chafing Dish Presentation",
      "Uniformed Waitstaff & Station Managers",
    ],
    courses: [
      {
        category: "Welcome Beverages",
        items: ["Blue Lagoon Mocktail", "Kesariya Thandai", "Hot Almond Badam Milk"],
      },
      {
        category: "Appetizers & Starters",
        items: ["Paneer Tikka Angara", "Cheese Corn Balls", "Veg Spring Rolls", "Crispy Corn Salt & Pepper"],
      },
      {
        category: "Live Counters",
        items: ["Pani Puri (5 Flavors)", "Dahi Bhalla Papdi Chaat", "Live Italian Pasta Station"],
      },
      {
        category: "Main Course Royale",
        items: ["Shahi Paneer / Paneer Lababdar", "Malai Kofta in White Gravy", "Dum Aloo Kashmiri", "Dal Makhani Amritsari", "Kashmiri Pulao & Peas Rice", "Butter Naan, Laccha Paratha, Missi Roti"],
      },
      {
        category: "Royal Desserts",
        items: ["Saffron Rasmalai", "Crispy Jalebi with Rabri", "Matka Kulfi Falooda"],
      },
    ],
    active: true,
  },
  {
    id: "pkg-rajasthani-rajwada",
    name: "Rajwada Dal Baati Royal Feast",
    tagline: "Authentic Heritage Flavours of Mewar & Hadoti",
    pricePerPlate: 550,
    minGuests: 100,
    isRoyal: true,
    category: "traditional",
    image: "/images/rajasthani_royal_feast.jpg",
    features: [
      "100% Pure Desi Ghee Preparation",
      "Authentic Baati (Plain & Masala Baati)",
      "Panchmel Dal & 3 Kinds of Churma (Gulab, Dryfruit, Plain)",
      "Rajasthani Gatte ki Sabzi & Ker Sangri Royale",
      "Mirchi Kutta, Garlic Chutney & Jodhpuri Mirchi Vada",
      "Traditional Kansa / Brass Thali or Buffet Setup",
      "Traditional Welcome Turban & Tilak",
    ],
    courses: [
      {
        category: "Welcome & Traditional Bites",
        items: ["Masala Chhaas (Buttermilk)", "Jodhpuri Mirchi Vada", "Moong Dal Mini Kachori", "Poha Cutlet"],
      },
      {
        category: "Signature Heritage Main",
        items: ["Desi Ghee Baati (Plain & Kaju Masala Baati)", "Rajasthani Panchmel Dal", "Churma Trio (Mawa Churma, Besan Churma, Rose Churma)", "Ker Sangri with Dry Fruits", "Gatte ki Curry", "Kadhi Pakoda", "Jeera Rice"],
      },
      {
        category: "Chutneys & Sides",
        items: ["Lahsun ki Lal Chutney", "Mirchi Kutta", "Papad Mangodi", "Roasted Bikaneri Papad", "Desi Ghee Pots on Tables"],
      },
      {
        category: "Heritage Sweets",
        items: ["Moong Dal Halwa in Pure Ghee", "Ghevar with Mawa Topping", "Makhan Bada / Balushahi"],
      },
    ],
    active: true,
  },
  {
    id: "pkg-diamond-grandeur",
    name: "Imperial Diamond Grandeur",
    tagline: "Extravagant Multi-Cuisine Buffet for Mega Weddings & VIP Galas",
    pricePerPlate: 950,
    minGuests: 200,
    isRoyal: true,
    category: "wedding",
    image: "/images/royal_dessert_spread.jpg",
    features: [
      "Extensive 55+ Item Multi-Cuisine Spread",
      "4 Live Interactive Cooking Theatres",
      "International Italian, Mexican & Oriental Station",
      "Exotic Paneer, Mushroom & Soya Chaap Specialties",
      "Luxury Dessert Lounge with 6 Varieties",
      "VIP Table Service & Dedicated Captains",
      "Ambient Copper Chafing, Flower Decor & Menu Stands",
    ],
    courses: [
      {
        category: "Luxury Welcome Lounge",
        items: ["Virgin Mojito", "Strawberry Bliss Mocktail", "Kesar Badam Kheer Shots", "Fresh Fruit Punch"],
      },
      {
        category: "Global Appetizers",
        items: ["Paneer Malai Tikka", "Tandoori Stuffed Mushroom", "Dragon Potato Crisps", "Cheese Jalapeno Poppers", "Hara Bhara Kebab with Mint Dips"],
      },
      {
        category: "4 Live Cooking Theatres",
        items: ["Chaat Bazaar (Pani Puri 6 waters, Sev Puri, Aloo Tikki Sizzler)", "Woodfired Pizza & Pasta Live Bar", "Tandoor Live Roti & Naan Counter", "South Indian Live Dosa & Appam Corner"],
      },
      {
        category: "Gourmet Main Course",
        items: ["Paneer Pasanda in Rich Tomato Gravy", "Kaju Curry / Makhana Cashew Royale", "Soya Chaap Masala Gravy", "Dal Bukhara Slow Smoked", "Hyderabadi Veg Biryani with Mirchi Salan", "Assorted Gourmet Breads"],
      },
      {
        category: "Grand Dessert Parlour",
        items: ["Warm Moong Dal Halwa", "Angoori Rasmalai", "Live Jalebi with Laccha Rabri", "Hot Walnut Brownie with Ice Cream", "Assorted Dry Fruit Kaju Katli", "Paan Shots Station"],
      },
    ],
    active: true,
  },
];

export const LIVE_COUNTERS: LiveCounter[] = [
  {
    id: "chaat-bazaar",
    title: "Chaat Bazaar & Street Delicacies",
    description: "Crowd favorite live station featuring crunchy snacks prepared fresh in front of your guests with sweet & tangy chutneys.",
    items: [
      "Pani Puri / Golgappe with 5 artisanal flavored waters (Hing, Pudina, Khatta Meetha, Garlic, Lemon)",
      "Delhi Style Aloo Tikki with Chhole & curd drizzle",
      "Banarasi Dahi Papdi & Dahi Bhalla with pomegranate pearls",
      "Pav Bhaji Sizzler with butter toasted pav",
      "Crispy Matar Kulcha counter",
    ],
    image: "/images/live_chaat_counter.jpg",
    popular: true,
  },
  {
    id: "italian-pasta",
    title: "Live Italian & Pasta Lounge",
    description: "Chef-operated live pasta station customized with guest choice of pastas, fresh vegetables, cheeses, and signature sauces.",
    items: [
      "Penne & Fusilli in Creamy Alfredo White Sauce",
      "Spicy Arrabbiata Red Sauce Pasta",
      "Pink Sauce Fusion with exotic herbs",
      "Garlic Bread with melting mozzarella",
      "Thin Crust Mini Pizzas baked on site",
    ],
    image: "/images/outdoor_lawn_banquet.jpg",
  },
  {
    id: "rajasthani-dal-baati",
    title: "Rajwada Live Baati & Ghee Station",
    description: "Traditional live clay oven baked baatis dipped in aromatic pure desi ghee with hot dal and multiple churma varieties.",
    items: [
      "Freshly baked Masala Baati & Plain Baati",
      "Piping hot Panchmel Dal",
      "Warm Mawa Churma & Gulab Churma",
      "Kadhi & Mirchi Kutta served in clay handis",
    ],
    image: "/images/rajasthani_royal_feast.jpg",
    popular: true,
  },
  {
    id: "dessert-parlor",
    title: "Royal Dessert & Sweet Station",
    description: "A showstopping dessert arena with live hot jalebis dipped in saffron syrup, rich rabri, warm halwas, and ice creams.",
    items: [
      "Live Thin Crispy Jalebi with Thick Malai Rabri",
      "Saffron Infused Rasmalai with Pistachios",
      "Shahi Moong Dal Halwa in Pure Desi Ghee",
      "Hot Gulab Jamun with Kesar syrup",
      "Artisanal Kulfi & Ice Cream Parlour",
      "Live Banarasi Paan Corner",
    ],
    image: "/images/royal_dessert_spread.jpg",
    popular: true,
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Royal Palace Wedding Buffet",
    category: "wedding",
    imageUrl: "/images/hero_wedding_catering.jpg",
    description: "Magnificent golden buffet setup at a luxury destination wedding with floral canopies and brass chafing dishes.",
    featured: true,
  },
  {
    id: "gal-2",
    title: "Authentic Rajwada Feast",
    category: "buffet",
    imageUrl: "/images/rajasthani_royal_feast.jpg",
    description: "Traditional Rajasthani thali featuring Dal Baati Churma, Gatte ki Sabzi, and pure desi ghee delicacies.",
    featured: true,
  },
  {
    id: "gal-3",
    title: "The Chaat Street Live Counter",
    category: "live-counters",
    imageUrl: "/images/live_chaat_counter.jpg",
    description: "Vibrant live snack counter with fresh Pani Puri, Dahi Bhalla, and Aloo Tikki prepared live.",
    featured: true,
  },
  {
    id: "gal-4",
    title: "Grand Mithai & Dessert Lounge",
    category: "desserts",
    imageUrl: "/images/royal_dessert_spread.jpg",
    description: "Tiered brass platters loaded with Rasmalai, Jalebi Rabri, Moong Dal Halwa, and Kaju Katli.",
    featured: true,
  },
  {
    id: "gal-5",
    title: "Illuminated Palace Lawn Dining",
    category: "outdoor",
    imageUrl: "/images/outdoor_lawn_banquet.jpg",
    description: "Evening fairy lit royal lawn setup with round banquet tables and live food pavilions.",
    featured: true,
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Raghavendra Rathore",
    location: "Jhalawar, Rajasthan",
    eventType: "Royal Wedding (1200 Guests)",
    guestCount: 1200,
    rating: 5,
    review: "JMD Events & Caters managed my son's wedding banquet seamlessly. The Dal Baati Churma and the Live Chaat counter were the talk of the town! Vijay Singh ji and Himmat Singh ji ensured every guest was attended to with royal warmth.",
    date: "January 2026",
  },
  {
    id: "test-2",
    name: "Dr. Arvind Sharma",
    location: "Kota, Rajasthan",
    eventType: "Daughter's Reception (800 Guests)",
    guestCount: 800,
    rating: 5,
    review: "The presentation, taste, and staff hygiene exceeded our highest expectations. The hot Jalebi Rabri counter was a massive hit! Superb coordination by Ajay Singh ji and team.",
    date: "December 2025",
  },
  {
    id: "test-3",
    name: "Sanjay Singhal",
    location: "Housing Board, Jhalawar",
    eventType: "Griha Pravesh & Mahaprasad (350 Guests)",
    guestCount: 350,
    rating: 5,
    review: "Pure vegetarian, authentic taste, and 100% on-time service. JMD Caters is undoubtedly the #1 catering service in Jhalawar and Hadoti region.",
    date: "November 2025",
  },
  {
    id: "test-4",
    name: "Meenakshi Chouhan",
    location: "Jhalrapatan, Rajasthan",
    eventType: "Silver Anniversary Banquet (250 Guests)",
    guestCount: 250,
    rating: 5,
    review: "From the welcome drinks to the dessert buffet, every dish was fresh, delicious, and beautifully arranged. Very reasonable rates for such high-end luxury service!",
    date: "February 2026",
  },
];

export const EVENT_TYPES = [
  "Grand Wedding & Reception",
  "Ring Ceremony / Sangeet / Mehendi",
  "Birthday Party & Kids Celebration",
  "Anniversary Gala",
  "Griha Pravesh & Religious Mahaprasad",
  "Corporate Conference & Annual Dinner",
  "Destination Wedding Catering",
  "VIP Dinner / High Tea Party",
];

export const FAQS = [
  {
    question: "How far in advance should we book JMD Caters for an event?",
    answer: "For grand weddings and peak auspicious dates (Shubh Muhurat), we recommend booking 1 to 3 months in advance. For birthdays, corporate events, and smaller celebrations, a 1 to 2 week notice is usually sufficient.",
  },
  {
    question: "Do you cater outside Jhalawar?",
    answer: "Yes! We cater across Jhalawar, Kota, Bundi, Baran, Jhalrapatan, Ramganj Mandi, Bhawani Mandi, and nearby areas across Rajasthan and the Madhya Pradesh border.",
  },
  {
    question: "Can we customize the food menu and add live stalls?",
    answer: "Absolutely! Every menu is 100% customizable. You can mix and match cuisines, add live Chaat, Italian Pasta, Tandoor Sizzlers, Mocktail Bars, and customized Sweet Stations according to your budget and guest preferences.",
  },
  {
    question: "What hygiene and quality standards do you follow?",
    answer: "We use only premium brand ingredients, AGMARK / FSSAI certified cooking oils and pure desi ghee, filtered RO water for all preparations, and our kitchen staff wears food safety gear (caps, gloves, aprons).",
  },
  {
    question: "What is your minimum guest count requirement?",
    answer: "Our packages start from a minimum of 50 guests for small parties up to 5,000+ guests for mega royal weddings and community feasts.",
  },
  {
    question: "Do you provide tasting sessions before finalizing the booking?",
    answer: "Yes, for wedding and large banquet bookings (300+ guests), we are delighted to arrange a sample tasting session upon appointment.",
  },
];
