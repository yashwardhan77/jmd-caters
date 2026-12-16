# JMD Events & Caters: Project Documentation

Website and admin console for **JMD Events & Caters**, a wedding and event caterer in Jhalawar, Rajasthan.
Visitors browse packages, live food stalls and photos, estimate a budget and send booking enquiries.
The directors manage all of it from the admin console at `/admin`.

---

## 1. Business details

These are stored in the database (`settings` table) and edited under **Admin → Business Settings**. The values below are the starting content.

| Detail | Value |
| :--- | :--- |
| Business name | JMD Events & Caters (JMD Caters) |
| Address | Housing Board Colony, Jhalawar, Rajasthan 326001 |
| Hours | 8:00 AM – 10:30 PM, all 7 days |
| Email | jmdcatersjhalawar@gmail.com |
| Main phone / WhatsApp | +91 85297 17845 |
| Directors | Himmat Singh Hada (+91 97722 31100), Vijay Singh Hada (+91 85297 17845), Ajay Singh Khinchi (+91 72328 24480) |

**Content rules.** The site copy is plain and specific on purpose: no claims that cannot be backed up, and no stock or AI-generated photos presented as real events. The five photos in `public/images/` are placeholders; replace them with real event photos in the admin (Gallery, and Settings → Website Photos).

---

## 2. Technology

| Part | Choice |
| :--- | :--- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS 4; maroon `#3F0B0B` / `#6B1A1A`, gold `#C9A84C` (accents only), cream `#FAF6F0`; Playfair Display for headings, Plus Jakarta Sans for text |
| Database, logins, images | Supabase (PostgreSQL, Auth, Storage bucket `jmd-media`) |
| Email alerts | Any SMTP account via `nodemailer` (e.g. Gmail with an App Password) |
| Hosting | Vercel, deploying from GitHub `main` |

Note for developers: this Next.js version differs from older ones. Middleware is now `src/proxy.ts`, error pages receive `retry` (not `reset`), and the bundled docs in `node_modules/next/dist/docs/` are the reference.

---

## 3. How it works

```
Visitor ──► Public pages (server-rendered, cached) ──► Supabase, read-only key, only "active" rows
   │
   └─► Booking form ──► submitEnquiry (server) ──► checks + limits ──► Supabase (secret key)
                                                     └─► email to the team (after the reply)

Director ──► /admin ──► proxy (session cookie) ──► console layout: must be in admin_users
                 └─► admin Server Actions ──► check admin again ──► Supabase as that user (RLS checks again)
                                                └─► refresh the public site cache
```

- **Public pages** load everything from the database on the server (`src/lib/data/site.ts`). Results are cached and tagged `site-content`; every admin change clears that tag, so the site updates at once. As a safety net the cache also renews every hour.
- **Business settings** reach client components through `SiteSettingsProvider` (`useSiteSettings()`).
- **Nothing is hard-coded** any more: packages, stalls, photos, reviews, FAQs, phone numbers, address, hours, service areas, event types and homepage figures all come from the database.

### Folder map

```
src/
  proxy.ts                      keeps admin sessions fresh; sends visitors without a session to /admin/login
  app/
    layout.tsx                  fonts, global SEO metadata
    error.tsx                   last-resort error screen
    robots.ts, sitemap.ts       search engines (admin is excluded)
    (site)/                     public website (URL has no "(site)")
      layout.tsx                loads settings; header, footer, WhatsApp button
      page.tsx, packages/, gallery/, about/, contact/
      error.tsx                 friendly error if a page's content cannot load
    admin/
      layout.tsx                noindex for search engines
      login/page.tsx            email + password sign-in
      (console)/                protected pages (URL has no "(console)")
        layout.tsx              server check: only admins; "new enquiries" badge
        page.tsx                dashboard
        enquiries/ packages/ live-counters/ gallery/ testimonials/ settings/ account/
  components/                   public UI pieces; components/admin/AdminShell.tsx is the console frame
  lib/
    data/site.ts                public, cached reads
    data/mappers.ts             database rows <-> app types
    actions/enquiry.ts          booking form submission
    actions/admin.ts            every admin read and change
    actions/auth.ts             sign in, sign out, change password
    auth/admin.ts               "who is the signed-in admin?" checks
    supabase/server.ts          session client (server)
    supabase/browser.ts         session client (browser, image uploads only)
    supabase/service.ts         secret-key client (server only)
    supabase/storage.ts         image upload to the jmd-media bucket
    images/presets.ts           crop shape and size per section
    images/process.ts           crop, shrink and convert photos in the browser
    notify.ts                   enquiry email
    site-url.ts                 public site address
  types/index.ts
supabase/
  migrations/                   database structure, applied in order
  seed.sql                      starting content
scripts/
  db.mjs                        migrate / seed / status
  add-admin.mjs                 give someone admin access
```

---

## 4. Database

| Table | Holds | Public can |
| :--- | :--- | :--- |
| `packages` | menu packages with courses and features | read active rows |
| `live_counters` | live food stalls; a price makes the stall an add-on in the cost estimator | read active rows |
| `gallery` | photos | read active rows |
| `testimonials` | customer reviews | read active rows |
| `faqs` | contact page questions | read active rows |
| `settings` | one row of business details | read |
| `enquiries` | booking leads, status, team notes, hashed visitor IP | nothing |
| `admin_users` | who may use the admin console | nothing |

Every content table has `active` ("Show on website") and `sort_order`.

### Security model

- **Row Level Security** is on for every table. Admin rights come from the `is_admin()` function: the signed-in user must be listed in `admin_users`.
- **Enquiries** can only be created by the website's server (`submitEnquiry`), never directly with the public key. The server validates every field, has a hidden spam trap, and allows at most **3 enquiries per phone per day** and **5 per visitor per hour**. Visitor IPs are stored only as one-way hashes.
- **Admin actions** check the admin on the server, and the database checks again.
- **Images:** anyone can view the `jmd-media` bucket; only admins can upload or delete. JPG, PNG, WebP or AVIF, 5 MB at most (uploads are compressed in the browser first, see Photo uploads). Admin forms only accept images from `/images/…` or this bucket.
- **Keys:** the publishable key is public by design. The secret key and database URL are server-only and must never be committed or exposed to the browser.

---

## 5. Admin console (`/admin`)

| Page | What it does |
| :--- | :--- |
| Dashboard | Totals and the latest enquiries |
| Booking Inquiries | Search (including notes), filter by status, change status, team notes, call, WhatsApp reply in the admin's own name, delete. The sidebar shows how many are "new". |
| Menu Packages | Add, edit, hide or delete packages; course builder; optional photo (cards show a photo only when one is uploaded) |
| Live Food Stalls | Same for live counters; leave the price empty to keep a counter out of the cost estimator |
| Photo Gallery | Upload photos with category and caption; delete |
| Testimonials | Add, edit, hide or delete reviews. Only add real reviews (with the customer's permission); the section is hidden when there are none and no Google link |
| Business Settings | Name, contacts, hours, address, directors and bios, homepage / About / team photos, FSSAI licence number (footer), Google profile link (reviews link, map button), Google rating (shown only with the link), homepage figures, service areas, event types |
| My Account | Change your own password |

**Photo uploads:** choosing a photo opens a crop window fixed to the section's shape. The browser then shrinks it and saves it as WebP (or JPEG), so phone photos of 10 MB+ upload as a few hundred KB. Only the photo's link is stored in the database; the file itself goes to the `jmd-media` bucket. The website cards use the same shapes, so the cropped frame is exactly what visitors see.

| Section | Shape | Saved size (at most) | Bucket folder |
| :--- | :--- | :--- | :--- |
| Photo Gallery | 4:3 | 1600 × 1200 | `gallery/` |
| Menu Packages | 16:9 | 1600 × 900 | `packages/` |
| Live Food Stalls | 16:9 | 1600 × 900 | `stalls/` |
| Website photos (Settings) | 4:3 | 1600 × 1200 | `general/` |

Small photos are never enlarged; if the cropped area is under 1000 px wide the crop window warns that it may look blurry. Formats the browser can't open (often iPhone HEIC in Chrome) get a clear message. Originals up to 40 MB are accepted. Deleting a package, stall or photo removes the database entry but not yet the file in the bucket.

**Logins:** each director has a personal email + password (Supabase Auth). Add someone with:

```bash
npm run admin:add -- someone@example.com "Full Name"
```

This prints a temporary password once; they change it under **My Account**. To remove access, delete their row from `admin_users` (or the user) in the Supabase dashboard.

---

## 6. Local development

```bash
npm install
cp .env.local.example .env.local      # then fill in the values
npm run db:migrate                      # create tables (new database only)
npm run db:seed                         # starting content (empty database only)
npm run admin:add -- you@example.com "Your Name"
npm run dev                             # http://localhost:3000
```

Other commands: `npm run db:status`, `npm run build`, `npm run lint`.

### Environment variables

| Name | Where to find it | Secret? |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → Data API | no |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API Keys | no |
| `SUPABASE_SECRET_KEY` | Supabase → API Keys → Secret keys | **yes** |
| `SUPABASE_DB_URL` | Supabase → Connect → Session pooler (password percent-encoded: `@`→`%40`, `#`→`%23`) | **yes**, only needed for the db scripts |
| `NEXT_PUBLIC_SITE_URL` | the site's public address, e.g. `https://jmdcaters.com` | no |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | email account; for Gmail use `smtp.gmail.com`, `465`, the address, and an App Password | `SMTP_PASS` is |
| `NOTIFY_EMAILS` | comma-separated list of who receives enquiry emails | no |

Without the SMTP values, enquiry emails are skipped (enquiries are still saved and shown in the admin console).

---

## 7. Going live

Use a **separate Supabase project** for the live site, so test data never mixes with real customers.

1. Create the Supabase project: region **South Asia (Mumbai)**, use **Generate a password**. Leave "Grant API access to new tables automatically" **off**; turn "Enable RLS on new tables automatically" **on**.
2. Put its values in `.env.production.local` (same names as `.env.local`), then run:
   ```bash
   node --env-file=.env.production.local scripts/db.mjs migrate
   node --env-file=.env.production.local scripts/db.mjs seed
   node --env-file=.env.production.local scripts/add-admin.mjs vijaysinghhada88@gmail.com "Vijay Singh Hada"
   ```
3. In Supabase → Authentication → Sign In / Providers, turn **off** "Allow new users to sign up" (admins are only added with the script).
4. Gmail App Password for enquiry emails: on the Gmail account turn on 2-Step Verification, then create one at https://myaccount.google.com/apppasswords.
5. In Vercel → Project → Settings → Environment Variables, add every variable from section 6 **except** `SUPABASE_DB_URL`, with the live values and `NEXT_PUBLIC_SITE_URL` set to the real domain.
6. Push to `main`. Vercel builds and deploys. The build reads the database, so the variables must exist before the first push. If they are missing the build stops with "Supabase is not configured"; add them, then **Redeploy** (saving variables does not start a new build).
7. Check: open the site, send a test enquiry, see it in `/admin/enquiries` and in the email inbox, then delete it.

**Server region.** `vercel.json` runs the server code in the same region as the database, so admin pages and enquiries are fast. It is `hnd1` (Tokyo) while the site uses the Tokyo project `jmd-caters-dev`. When you move to the Mumbai project, change it to `bom1`.

**After an admin change.** Saving in the admin panel updates the data at once. On Vercel the first visit to a page after a change would still get the old copy while the new one is built, so the save also opens every public page once in the background; visitors then see the change.

---

*Last updated 16 December 2026.*
