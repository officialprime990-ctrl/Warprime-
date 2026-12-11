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
