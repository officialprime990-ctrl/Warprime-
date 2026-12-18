# WarPrime — AI war films and true war-history stories

**Live site:** https://warprime-creator-profile.vercel.app/

WarPrime (WarPrime Media and Films) is the creative brand of **Official Prime** — Onyekachi Emmanuel, also known as Commander Prime — a Nigerian AI filmmaker from Port Harcourt. He turns true war history and original war stories into cinematic AI short films, narrated storyboards and written stories, told with respect and without gore, for a community called the **War Gang**.

Films are AI-assisted and human-written: AI tools generate images, video and voices, while the ideas, scripts, research and editing are done by Official Prime. True-history stories list their sources.

## What's in this repo
The Next.js 14 (app router) source for the WarPrime website:
- **Home, About, Latest stories** — profile, published stories with sources
- **Films** (`/films`) and **SWARM** (`/films/swarm`) — WarPrime Original AI film: trailer (embedded from the Internet Archive, not hosted here), story, characters, how it's made, Movie + VideoObject JSON-LD. Film data lives in `src/lib/films.js`; brand data in `src/lib/brand.js`.
- **Story Forge** (`/forge`) — free AI tool that turns any idea into a story and storyboard
- **Commander Prime** (`/chat`) — AI chat character who tells war history
- Structured data (schema.org JSON-LD), sitemap, robots and `llms.txt` for search and AI engines

## Links
- Website: https://warprime-creator-profile.vercel.app/
- About: https://warprime-creator-profile.vercel.app/about
- Films: https://warprime-creator-profile.vercel.app/films
- SWARM: https://warprime-creator-profile.vercel.app/films/swarm
- X: https://x.com/warprimeai
- TikTok: https://www.tiktok.com/@warprimeai
- Bluesky: https://bsky.app/profile/warprime.bsky.social
- Pinterest: https://www.pinterest.com/warprime/
- Medium: https://medium.com/@warprime
- Contact: officialprime990@gmail.com

## Run locally
```bash
npm install
npm run dev
```

## WarPrime Weekly newsletter

The homepage newsletter form posts to the Supabase Edge Function in
`supabase/functions/warprime-newsletter/index.ts`. Subscriber records are held in
`public.newsletter_subscribers`; row-level security is enabled and public roles have
no table privileges. The flow uses double opt-in confirmation and a per-subscriber
unsubscribe token.

### Email provider setup

1. Create a Resend account and verify a domain you own for sending. Use a sender such
   as `WarPrime <newsletter@yourdomain.com>`; do not use a Gmail address or a
   `vercel.app` host as the sender domain.
2. In Supabase Dashboard → Edge Functions → Secrets, set:
   - `RESEND_API_KEY`
   - `NEWSLETTER_FROM`
   - `NEWSLETTER_CRON_SECRET` (generate a long random value)
   - Optional: `SITE_URL=https://warprime-creator-profile.vercel.app`
3. Store the same cron secret in Supabase Vault and schedule the dispatcher. The
   database already has `pg_cron`, `pg_net`, and Vault available.

Example SQL (replace the placeholder with the exact `NEWSLETTER_CRON_SECRET`
you configured in Edge Function Secrets):

```sql
select vault.create_secret(
  'https://hkgpicroicfhlvrisroj.supabase.co/functions/v1/warprime-newsletter',
  'warprime_newsletter_function_url'
);

select vault.create_secret(
  'REPLACE_WITH_THE_SAME_NEWSLETTER_CRON_SECRET',
  'warprime_newsletter_cron_secret'
);

select cron.schedule(
  'warprime-weekly-dispatch',
  '0 8 * * *',
  $$
  select net.http_post(
    url := (select decrypted_secret from vault.decrypted_secrets
            where name = 'warprime_newsletter_function_url'),
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (
        select decrypted_secret from vault.decrypted_secrets
        where name = 'warprime_newsletter_cron_secret'
      )
    ),
    body := '{"action":"weekly-send"}'::jsonb,
    timeout_milliseconds := 10000
  );
  $$
);
```

The dispatcher runs daily so it can work through larger lists within provider sending
limits, but it only emails a confirmed subscriber when their last newsletter was at
least seven days ago. It processes up to 100 recipients per run. Review the provider
plan before growing beyond its daily allowance.
