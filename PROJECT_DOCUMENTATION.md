# 👑 JMD Events & Caters — Complete Project Documentation

> **Official Website & Admin Management Portal for JMD Events & Caters, Jhalawar, Rajasthan.**
> *Crafting Unforgettable Flavors & Royal Celebrations Across Rajasthan & Hadoti.*

---

## 📌 1. Business & Leadership Overview

| Detail | Information |
| :--- | :--- |
| **Business Name** | **JMD Events & Caters** (*JMD Caters*) |
| **Headquarters** | Housing Board Colony, Jhalawar, Rajasthan — 326001 |
| **Operating Hours** | 8:00 AM – 10:30 PM (All 7 Days) |
| **Official Email** | `jmdcatersjhalawar@gmail.com` |
| **Primary Booking Phone**| `+91 85297 17845` |
| **Primary WhatsApp** | `+91 85297 17845` |
| **Coverage Areas** | Jhalawar, Kota, Bundi, Baran, Jhalrapatan, Bhawani Mandi, Aklera, Ramganj Mandi, and across Rajasthan & MP border |
| **Founders & Directors** | **Himmat Singh Hada** (`+91 97722 31100`) — *Operations & Logistics*<br>**Vijay Singh Hada** (`+91 85297 17845`) — *Event Head & Client Relations*<br>**Ajay Singh Khinchi** (`+91 72328 24480`) — *Catering Manager & Culinary Quality* |

---

## 🎨 2. Design System & Brand Palette

A royal Rajasthani heritage aesthetic combined with modern luxury:

* **Primary Royal Maroon:** `#6B1A1A` (Rich Burgundy-Wine)
* **Dark Maroon Backgrounds:** `#240808` / `#380D0D`
* **Royal Accent Gold:** `#C9A84C` (Warm Royal Gold)
* **Light Gold Shimmer:** `#F5E6B3` / `#E7C970`
* **Cream Background:** `#FAF6F0`
* **Typography:**
  * **Headings:** Google Serif (`Playfair Display`)
  * **Body & UI:** `Plus Jakarta Sans`

---

## 🚀 3. Technology Stack

* **Framework:** Next.js 16 (App Router, Turbopack)
* **Frontend:** React 19, TypeScript
* **Styling:** Tailwind CSS 4, Custom Royal Gradients, Glassmorphism, CSS Animations
* **Icons:** `lucide-react`
* **Database & Storage:** Supabase (PostgreSQL + `jmd-media` Storage Bucket)
* **Fallback Architecture:** Unified local storage fallback ensures 100% functionality even when offline or before Supabase credentials are added.
* **Hosting & CI/CD:** Vercel Global CDN + GitHub (`yashwardhan77/jmd-caters`)

---

## 📂 4. Project Structure

```
d:\jmd-caters\
├── public/
│   ├── images/                     # High-res generated photography assets
│   │   ├── hero_wedding_catering.jpg
│   │   ├── rajasthani_royal_feast.jpg
│   │   ├── live_chaat_counter.jpg
│   │   ├── royal_dessert_spread.jpg
│   │   └── outdoor_lawn_banquet.jpg
│   └── logo.png                    # Royal golden crest logo
├── src/
│   ├── app/
│   │   ├── page.tsx                # Homepage
│   │   ├── layout.tsx              # Root layout + SEO Meta + Google Fonts
│   │   ├── globals.css             # Theme tokens, custom scrollbar & gold utilities
│   │   ├── packages/page.tsx       # Dedicated Packages & Menu Catalog
│   │   ├── gallery/page.tsx        # Photo Portfolio & Lightbox Viewer
│   │   ├── about/page.tsx          # About Us & Founders' Profiles
│   │   ├── contact/page.tsx        # Contact, Map & FAQ Accordion
│   │   └── admin/
│   │       ├── login/page.tsx      # Admin PIN/Password Authentication
│   │       ├── layout.tsx          # Admin Sidebar Navigation
│   │       ├── page.tsx            # Dashboard KPI Metrics & Recent Leads
│   │       ├── enquiries/page.tsx  # Booking Enquiries Console & WhatsApp reply
│   │       ├── packages/page.tsx   # Menu Package Builder & Course Editor
│   │       ├── live-counters/page.tsx # Live Food Stalls & Add-ons Customizer
│   │       ├── gallery/page.tsx    # Gallery Manager with Supabase Bucket Upload
│   │       ├── testimonials/page.tsx # Customer Review Manager
│   │       └── settings/page.tsx   # Business Contacts & PIN Settings
│   ├── components/
│   │   ├── Navbar.tsx              # Royal Sticky Header + Owner Call Dropdown
│   │   ├── Footer.tsx              # Rich Footer + Contact Cards + Service Areas
│   │   ├── HeroSection.tsx         # Hero with Royal Gold Headline & Trust Stats
│   │   ├── CostEstimator.tsx       # Real-time Plate & Event Budget Calculator
│   │   ├── EventServices.tsx       # Specialization Showcase Cards
│   │   ├── FeaturedPackages.tsx    # Package Cards with Detailed Menu Modal
│   │   ├── LiveCountersShowcase.tsx # Live Theatres (Chaat, Pasta, Baati, Desserts)
│   │   ├── WhyChooseUs.tsx         # 6 Pillars of Trust & Hygiene
│   │   ├── GalleryGrid.tsx         # Filterable Photo Grid + Lightbox Modal
│   │   ├── TestimonialSlider.tsx   # 5-Star Customer Reviews
│   │   ├── BookingForm.tsx         # Instant Event Booking Form + WhatsApp Sync
│   │   └── WhatsAppFloating.tsx    # Interactive Floating Multi-Director Chat
│   ├── lib/
│   │   ├── constants.ts            # Default business data, packages & FAQs
│   │   └── supabase/
│   │       ├── client.ts           # Supabase Browser Client
│   │       ├── storage.ts          # Bucket File Upload Utility (jmd-media)
│   │       └── api.ts              # Unified Database & Fallback Storage API
│   └── types/
│       └── index.ts                # TypeScript Interfaces
├── supabase/
│   └── schema.sql                  # Complete PostgreSQL Database & Storage Schema
├── .env.local.example              # Environment variables template
└── PROJECT_DOCUMENTATION.md        # Master documentation (this file)
```

---

## 🌟 5. Key Features & How They Work

### 🎯 A. Interactive Plate & Budget Cost Estimator
* **Location:** Homepage (`#estimator`) & Menu Packages page.
* **Customer Controls:**
  1. **Event Type:** Grand Wedding, Sangeet/Reception, Rajwada Feast, Birthday, Corporate.
  2. **Guest Slider:** Interactive range from **50 to 2,500+ guests**.
  3. **Package Tier:**
     * *Silver Grand Buffet* (₹450 / plate)
     * *Rajwada Dal Baati Royal Feast* (₹550 / plate)
     * *Royal Gold Wedding Feast* (₹650 / plate)
     * *Imperial Diamond Grandeur* (₹950 / plate)
  4. **Optional Live Food Stalls:** Check/uncheck Chaat (+₹60), Italian Pasta (+₹50), Jalebi Rabri (+₹45), Tandoor Sizzlers (+₹65), Mocktails (+₹40), Banarasi Paan (+₹20).
* **Output:** Displays real-time estimated per-plate cost, total event budget, and has a **1-Click "Send Quote to WhatsApp"** button pre-filled with the exact calculation breakdown.

---

### 👑 B. Menu Packages & Modal Inspection
* **Location:** `/packages` and `/`
* Each package shows pricing, guest minimums, inclusions, and course categories.
* **Interactive Menu Modal:** Clicking *"View Detailed Menu"* opens a breakdown of all courses:
  * Welcome Drinks & Starters
  * Main Course Royale
  * Live Cooking Stalls
  * Salads & Accompaniments
  * Royal Desserts
* Customers can click *"Customize on WhatsApp"* to swap dishes directly with the event managers.

---

### 📸 C. Photo Portfolio & Fullscreen Lightbox
* **Location:** `/gallery` and `/`
* **Filter Tabs:** All Photos, Royal Weddings, Buffet Spread, Live Food Stalls, Dessert Parlour, Palace Banquets.
* **Fullscreen Lightbox Modal:** Clicking any photo displays high-res images with event captions and an *"Inquire This Setup"* button.

---

### 📞 D. Multi-Director Quick Connect Suite
* **Navbar "Call Owners" Dropdown:** Direct 1-click calling to Himmat Singh Hada, Vijay Singh Hada, or Ajay Singh Khinchi.
* **Interactive Floating WhatsApp Widget:** Bottom-right floating widget with quick event/guest dropdown and direct selector to chat with any of the 3 directors.

---

### 🛡️ E. Complete Admin Management Portal (`/admin`)
* **Login URL:** `/admin/login`
* **Default Passcode / PIN:** `7777` *(customizable in `/admin/settings`)*
* **Admin Features:**
  1. **Dashboard (`/admin`):** Live KPI cards for total leads, confirmed bookings, active menus, and recent inquiries.
  2. **Booking Inquiries (`/admin/enquiries`):** Search, filter by status (*New*, *Contacted*, *Confirmed*, *Completed*), 1-click WhatsApp client reply, call button, and delete.
  3. **Menu Packages (`/admin/packages`):** Add/edit package pricing, min guests, and use the **Dynamic Course Builder** to add courses and dish tags. Direct file upload to Supabase bucket.
  4. **Live Food Stalls (`/admin/live-counters`):** Customize live food counters, per-plate rates, dish items, and photos.
  5. **Photo Gallery (`/admin/gallery`):** Upload new event photos directly to the Supabase Storage bucket with category tags and captions.
  6. **Testimonials (`/admin/testimonials`):** Add, edit, or delete customer reviews.
  7. **Business Profile & Settings (`/admin/settings`):** Update business name, tagline, address, director phone numbers, and change the Admin PIN.

---

## 🗄️ 6. Supabase Database & Storage Setup Guide

The project includes an all-in-one setup SQL file located at [`supabase/schema.sql`](file:///d:/jmd-caters/supabase/schema.sql).

### How to link your live Supabase backend:
1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** tab in your Supabase dashboard.
3. Paste the contents of `supabase/schema.sql` and click **Run**.
   * *This creates the 6 database tables (`packages`, `live_counters`, `gallery`, `testimonials`, `enquiries`, `settings`), enables Row Level Security (RLS), and sets up the public storage bucket `jmd-media`.*
4. Copy your project credentials from **Project Settings → API**:
   * `Project URL`
   * `anon public key`
5. Add them to your `.env.local` or **Vercel Environment Variables**:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```

---

## 🛠️ 7. Local Development & Deployment

### Run Locally:
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production Build Verification
npm run build
```

### GitHub & Vercel Deployment:
* **GitHub Repository:** [https://github.com/yashwardhan77/jmd-caters](https://github.com/yashwardhan77/jmd-caters)
* **Vercel Deployment:** Connected to the GitHub `main` branch. Any future `git push origin main` triggers an automatic zero-downtime deployment.

---

## 🔑 8. Quick Reference Card

* **Admin Portal URL:** `https://your-domain.vercel.app/admin/login`
* **Admin Default PIN:** `7777`
* **Primary Phone:** `8529717845`
* **WhatsApp:** `918529717845`
* **Supabase Storage Bucket Name:** `jmd-media`
* **SQL Schema File:** `supabase/schema.sql`

---

*Documentation compiled on August 22, 2026 for JMD Events & Caters.*
