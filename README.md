# Knightstark Technologies — Business Website

Premium Next.js website for **https://www.yslabs.xyz** — the Knightstark Technologies business
site (rebranded from YS Labs on 1 Jan 2027; domain still yslabs.xyz) (websites, ERP, CRM, custom web apps, AI chatbots & WhatsApp automation,
software development). Built for Yash Sharma, Indore.

> This site serves the **root** of yslabs.xyz only. The YS Store lives at
> `/store`, Staff Manager at `/staffmanager/`, Life Game at `/lifegame` and
> MathMitra at `/MathMitra` — those are served by the existing WorkLedger
> deployment and must be proxied to it via `vercel.json` rewrites (see
> "Deploy" below). This repo intentionally contains **no** store code.

## Design

Researched from 2026 Awwwards-winning agency sites before building:

- **Dark editorial / obsidian theme** — ground `#0A0A0B`, warm off-white ink
  `#F4F1EA`, hairline 1px borders, film-grain overlay. Deliberately **nothing
  like the store** (which is light purple).
- **One bold accent** — acid lime `#D4FF3F` (NOT purple), used only for
  actions and highlights.
- **Type does the work** — Bricolage Grotesque (display) + Instrument Serif
  italic (accent words) + Inter (body) + JetBrains Mono (labels/meta), all via
  `next/font/google`. Display type up to ~8.5rem, tight tracking.
- **Motion with meaning** — framer-motion staggered line reveals in the hero,
  scroll reveals (≤700ms), hover micro-interactions, dual counter-running
  marquees, magnetic-feeling buttons. No heavy video, no images at all — the
  whole page is type + CSS, so it stays fast on phones.

Sections: sticky nav · animated hero · marquee strips · services (6) ·
our work (Life Game, MathMitra, Staff Manager — real links) ·
process (4 honest steps) · about · contact · footer.

**No fake data anywhere** — no fake testimonials, clients, stats, or prices.
Every claim on the site is real.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (must pass before pushing)
```

## Deploy (Vercel)

1. Create a **new Vercel project** from `yash-sharmax/yslabs-website`,
   framework **Next.js**, root directory `/`.
2. Move the `yslabs.xyz` domain from the old WorkLedger project to this one.
3. In this project's `vercel.json`, add rewrites proxying the paths this repo
   does **not** serve to the old WorkLedger deployment's `.vercel.app` URL
   (find it in the Vercel dashboard: old project → Settings → Domains):
   - `/store`, `/store/:path*` → old deployment
   - `/staffmanager`, `/staffmanager/:path*` → old deployment
   - `/lifegame`, `/lifegame/:path*` → old deployment (or keep the existing
     rewrite to `https://lifegame-psi.vercel.app/lifegame`)
   - `/MathMitra`, `/MathMitra/:path*` → old deployment (or keep the existing
     rewrite to `https://maths-formula-flutter.vercel.app/MathMitra`)
   - `/MathMitra/api/:path*` and `/math-formula-sheet-m1/api/:path*` → keep
     the existing rewrite to
     `https://maths-formula-sheet-nu.vercel.app/math-formula-sheet-m1/api/:path*`
   - Keep the old redirects too: `/app.html` → `/store/app.html`,
     `/auth.html` → `/store/auth.html`, `/admin*` → `/store/admin/`,
     `/workledger*` → `/staffmanager*`, `/store.html` → `/store`,
     `/MathMitra-app*` → `/MathMitra`
4. Deploy. Verify live: `/` shows this site, `/store` shows the store hub,
   `/staffmanager/`, `/lifegame`, `/MathMitra` all still work.
