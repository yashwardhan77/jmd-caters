-- Supabase Storage only deletes files the user is also allowed to read (SELECT).
-- Without this policy, deleting a photo from the admin console returned "ok" but
-- removed nothing, so replaced and removed photos stayed in the bucket.
-- Visitors still see photos through the public bucket URL, which needs no policy.
create policy "admins read media" on storage.objects
  for select to authenticated
  using (bucket_id = 'jmd-media' and (select public.is_admin()));
