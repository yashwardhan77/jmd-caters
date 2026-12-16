-- =========================================================================
-- JMD Events & Caters: initial schema
-- Public visitors can read published content and submit enquiries.
-- Everything else needs a signed-in user listed in public.admin_users.
-- =========================================================================

-- ---------- helpers ----------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- admins ----------
-- Directors sign in with Supabase Auth. A user is an admin only if listed here.

create table public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  full_name  text not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- packages ----------

create table public.packages (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  tagline         text not null default '',
  price_per_plate integer not null check (price_per_plate >= 0),
  min_guests      integer not null default 100 check (min_guests > 0),
  category        text not null default 'wedding'
                  check (category in ('wedding', 'reception', 'birthday', 'corporate', 'traditional', 'custom')),
  image_url       text not null default '',
  courses         jsonb not null default '[]'::jsonb,  -- [{ "category": text, "items": [text] }]
  features        jsonb not null default '[]'::jsonb,  -- [text]
  is_popular      boolean not null default false,
  is_royal        boolean not null default false,
  active          boolean not null default true,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ---------- live food stalls (also the cost estimator's add-ons) ----------

create table public.live_counters (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  description     text not null default '',
  -- null = not offered as an add-on in the cost estimator
  price_per_plate integer check (price_per_plate >= 0),
  items           jsonb not null default '[]'::jsonb,  -- [text]
  image_url       text not null default '',
  popular         boolean not null default false,
  active          boolean not null default true,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ---------- gallery ----------

create table public.gallery (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  category    text not null default 'wedding'
              check (category in ('wedding', 'buffet', 'live-counters', 'desserts', 'outdoor', 'corporate')),
  image_url   text not null,
  description text not null default '',
  featured    boolean not null default false,
  active      boolean not null default true,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------- testimonials ----------

create table public.testimonials (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  location    text not null default '',
  event_type  text not null default '',
  guest_count integer check (guest_count > 0),
  rating      integer not null default 5 check (rating between 1 and 5),
  review      text not null,
  date_label  text not null default '',  -- shown as written, e.g. "January 2026"
  active      boolean not null default true,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------- FAQs ----------

create table public.faqs (
  id         uuid primary key default gen_random_uuid(),
  question   text not null,
  answer     text not null,
  active     boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- enquiries (booking leads) ----------

create table public.enquiries (
  id                 uuid primary key default gen_random_uuid(),
  name               text not null check (length(trim(name)) between 2 and 100),
  phone              text not null check (length(phone) between 7 and 20),
  email              text check (email is null or length(email) <= 200),
  event_type         text not null check (length(event_type) <= 100),
  event_date         date not null,
  guest_count        integer not null check (guest_count between 1 and 20000),
  package_preference text check (package_preference is null or length(package_preference) <= 100),
  venue_city         text not null default 'Jhalawar' check (length(venue_city) <= 150),
  message            text check (message is null or length(message) <= 2000),
  status             text not null default 'new'
                     check (status in ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  admin_notes        text not null default '',
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index enquiries_status_created_idx on public.enquiries (status, created_at desc);

-- ---------- business settings (exactly one row) ----------

create table public.settings (
  id               integer primary key default 1 check (id = 1),
  name             text not null,
  short_name       text not null,
  tagline          text not null default '',
  address          text not null default '',
  city             text not null default '',
  state            text not null default '',
  pincode          text not null default '',
  email            text not null default '',
  business_hours   text not null default '',
  primary_phone    text not null default '',
  primary_whatsapp text not null default '',  -- digits with country code, e.g. 918529717845
  contacts         jsonb not null default '[]'::jsonb,  -- [{ name, role, phone, phoneRaw, whatsapp }]
  service_areas    jsonb not null default '[]'::jsonb,  -- [text]
  event_types      jsonb not null default '[]'::jsonb,  -- [text], booking form choices
  experience_years integer not null default 0,
  events_completed text not null default '',
  rating           text not null default '',
  reviews_count    text not null default '',
  updated_at       timestamptz not null default now()
);

-- ---------- updated_at triggers ----------

create trigger packages_updated_at      before update on public.packages      for each row execute function public.set_updated_at();
create trigger live_counters_updated_at before update on public.live_counters for each row execute function public.set_updated_at();
create trigger gallery_updated_at       before update on public.gallery       for each row execute function public.set_updated_at();
create trigger testimonials_updated_at  before update on public.testimonials  for each row execute function public.set_updated_at();
create trigger faqs_updated_at          before update on public.faqs          for each row execute function public.set_updated_at();
create trigger enquiries_updated_at     before update on public.enquiries     for each row execute function public.set_updated_at();
create trigger settings_updated_at      before update on public.settings      for each row execute function public.set_updated_at();

-- =========================================================================
-- Row Level Security
-- =========================================================================

alter table public.admin_users   enable row level security;
alter table public.packages      enable row level security;
alter table public.live_counters enable row level security;
alter table public.gallery       enable row level security;
alter table public.testimonials  enable row level security;
alter table public.faqs          enable row level security;
alter table public.enquiries     enable row level security;
alter table public.settings      enable row level security;

-- Explicit grants; RLS below decides which rows each role can touch.
grant select on public.packages, public.live_counters, public.gallery,
                public.testimonials, public.faqs, public.settings to anon, authenticated;
grant insert (name, phone, email, event_type, event_date, guest_count,
              package_preference, venue_city, message) on public.enquiries to anon, authenticated;
grant select, insert, update, delete on public.packages, public.live_counters, public.gallery,
                public.testimonials, public.faqs, public.enquiries to authenticated;
grant select, update on public.settings to authenticated;
grant select on public.admin_users to authenticated;
-- Server-side code using the service role key (bypasses RLS, never sent to the browser).
grant all on public.admin_users, public.packages, public.live_counters, public.gallery,
             public.testimonials, public.faqs, public.enquiries, public.settings to service_role;

-- admin_users: admins can see the admin list; it is managed from the Supabase dashboard.
create policy "admins read admin list" on public.admin_users
  for select to authenticated using ((select public.is_admin()));

-- Content tables: the public sees active rows; admins see and change everything.
create policy "public reads active packages" on public.packages
  for select to anon, authenticated using (active or (select public.is_admin()));
create policy "admins write packages" on public.packages
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "public reads active live counters" on public.live_counters
  for select to anon, authenticated using (active or (select public.is_admin()));
create policy "admins write live counters" on public.live_counters
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "public reads active gallery" on public.gallery
  for select to anon, authenticated using (active or (select public.is_admin()));
create policy "admins write gallery" on public.gallery
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "public reads active testimonials" on public.testimonials
  for select to anon, authenticated using (active or (select public.is_admin()));
create policy "admins write testimonials" on public.testimonials
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "public reads active faqs" on public.faqs
  for select to anon, authenticated using (active or (select public.is_admin()));
create policy "admins write faqs" on public.faqs
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- Settings: public read, admins update. The single row is created by the seed.
create policy "public reads settings" on public.settings
  for select to anon, authenticated using (true);
create policy "admins update settings" on public.settings
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- Enquiries: anyone may submit a new one; only admins can read, update or delete.
create policy "anyone submits an enquiry" on public.enquiries
  for insert to anon, authenticated
  with check (status = 'new' and admin_notes = '');
create policy "admins read enquiries" on public.enquiries
  for select to authenticated using ((select public.is_admin()));
create policy "admins update enquiries" on public.enquiries
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admins delete enquiries" on public.enquiries
  for delete to authenticated using ((select public.is_admin()));

-- =========================================================================
-- Storage: public bucket for images; only admins can upload, replace or delete.
-- =========================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('jmd-media', 'jmd-media', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "admins upload media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'jmd-media' and (select public.is_admin()));
create policy "admins update media" on storage.objects
  for update to authenticated
  using (bucket_id = 'jmd-media' and (select public.is_admin()))
  with check (bucket_id = 'jmd-media' and (select public.is_admin()));
create policy "admins delete media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'jmd-media' and (select public.is_admin()));
