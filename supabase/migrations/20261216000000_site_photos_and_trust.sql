-- Photos for the homepage / About page, and trust details shown on the site.
-- Empty string means "not set": the site then falls back or hides the item.
alter table public.settings
  add column if not exists hero_image text not null default '',
  add column if not exists about_image text not null default '',
  add column if not exists team_image text not null default '',
  add column if not exists fssai_number text not null default '',
  add column if not exists google_profile_url text not null default '';

alter table public.settings
  add constraint settings_fssai_number_check
    check (fssai_number = '' or fssai_number ~ '^[0-9]{14}$');
