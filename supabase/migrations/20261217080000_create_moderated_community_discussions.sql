create table if not exists public.community_discussions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic text not null check (topic in ('Creative AI','Story Lab','Business ideas','Film making','AI and learning','Community')),
  title text not null check (char_length(title) between 5 and 140),
  body text not null check (char_length(body) between 20 and 2500),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists community_discussions_public_feed_idx
  on public.community_discussions (created_at desc) where status = 'approved';
alter table public.community_discussions enable row level security;
revoke all on public.community_discussions from anon, authenticated;
grant select on public.community_discussions to anon, authenticated;
grant insert on public.community_discussions to authenticated;
drop policy if exists "Public can read approved community discussions" on public.community_discussions;
create policy "Public can read approved community discussions"
  on public.community_discussions for select to anon, authenticated using (status = 'approved');
drop policy if exists "Signed-in members can submit community discussions" on public.community_discussions;
create policy "Signed-in members can submit community discussions"
  on public.community_discussions for insert to authenticated
  with check ((select auth.uid()) = user_id and status = 'pending');
comment on table public.community_discussions is
  'WarPrime moderated community discussion submissions. New posts remain pending until approved by staff.';
