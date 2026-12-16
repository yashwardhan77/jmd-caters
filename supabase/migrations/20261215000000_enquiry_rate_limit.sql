-- =========================================================================
-- Enquiries only arrive through the website's server.
--
-- Before: anyone holding the public (publishable) key could insert enquiries
-- straight into the database, skipping the website's checks and spam trap.
-- Now the server inserts them with the secret key, after validating them and
-- applying per-visitor and per-phone limits.
-- =========================================================================

drop policy if exists "anyone submits an enquiry" on public.enquiries;
revoke insert on public.enquiries from anon, authenticated;

-- Hashed visitor IP (never the raw IP), used only to limit repeat submissions.
alter table public.enquiries add column if not exists ip_hash text;

create index if not exists enquiries_phone_created_idx on public.enquiries (phone, created_at desc);
create index if not exists enquiries_ip_created_idx on public.enquiries (ip_hash, created_at desc);
