create extension if not exists pg_net;

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'unsubscribed')),
  confirmation_token_hash text unique,
  confirmation_expires_at timestamptz,
  unsubscribe_token text unique,
  consented_at timestamptz not null default now(),
  consent_text_version text not null default 'warprime-weekly-v1',
  consent_source text not null default 'website',
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  confirmation_sent_at timestamptz,
  last_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint newsletter_email_length check (char_length(email) between 5 and 254),
  constraint newsletter_email_lowercase check (email = lower(btrim(email)))
);

create unique index if not exists newsletter_subscribers_email_unique
  on public.newsletter_subscribers (email);

create index if not exists newsletter_subscribers_active_idx
  on public.newsletter_subscribers (status, created_at)
  where status = 'active';

alter table public.newsletter_subscribers enable row level security;

revoke all on table public.newsletter_subscribers from anon, authenticated;
grant all on table public.newsletter_subscribers to service_role;
