# YS Labs — Business Website

Premium Next.js website for **https://www.yslabs.xyz** — the YS Labs business
site (websites, ERP, CRM, custom web apps, AI chatbots & WhatsApp automation,
software development). Built for Yash Sharma, Indore.

> This site serves the **root** of yslabs.xyz only. The YS Store lives at
> `/store`, Staff Manager at `/staffmanager/`, Life Game at `/lifegame` and
> MathMitra at `/MathMitra` — those are served by other deployments and are
> proxied to them via `vercel.json` rewrites. This repo intentionally contains
> **no** store code. Do not touch `vercel.json` — it carries all redirects and
> rewrites.

## Design (v3 — "We Build Digital Experiences")

The design follows Yash's UI mockup and his YS logo (black Y + purple/blue
gradient S in a hexagon):

- **Dark theme** — ground `#0A0A0B`, warm off-white ink `#F4F1EA`, hairline
  1px borders, animated blueprint grid + drifting violet glow orbs + animated
  film grain. The background visibly moves.
- **Purple accent** — violet `#8B5CF6` → indigo `#6366F1` gradient, used for
  actions, highlights, glows and the "EXPERIENCES" headline shimmer.
- **Type does the work** — Anton (giant condensed display) + Inter (body) +
  JetBrains Mono (labels/meta), all via `next/font/google`. Display type up
  to ~9.5rem, uppercase, tight leading.
- **Motion everywhere** — logo preloader (the YS mark assembles from two
  halves, glow pulse, shine sweep, wordmark letters stagger) with a curtain
  reveal; staggered hero line reveals; scroll reveals on every section;
  magnetic buttons; custom cursor (dot + ring, pointer:fine only); Lenis
  smooth scrolling; tilt + spotlight cards; hover shine sweeps on buttons;
  marquees that pause on hover. `prefers-reduced-motion` disables the motion.
- **The YS logo** lives at `public/ys-mark.png` (transparent PNG processed
  from Yash's logo: Y recoloured off-white for the dark theme, purple/blue S
  gradient kept). It appears in the preloader (`LogoIntro`), nav and footer
  (`LogoMark`, with cursor-following 3D tilt + glow + shine on hover), and as
  the favicon (`src/app/icon.png`).

Sections: preloader · sticky nav · animated hero (with Strategy /
Engineering / Design pillar cards + live stats) · marquee strips · 01 About ·
02 Our work (YS Store, Life Game, MathMitra, Staff Manager — real links) ·
03 Services (6 real services) · 04 Contact · footer.

**No fake data anywhere** — no fake testimonials, clients, stats, or prices.
Every claim on the site is real. The word "Weapons" appears nowhere on the
site by Yash's decision; the headline is "WE BUILD DIGITAL EXPERIENCES".

## Admin-ready (not static)

All site content — services, work items, contact details, stats, nav links,
hero copy — lives in **`src/lib/content.ts`, the single source of truth**.
Components render from it and contain no hardcoded copy.

The admin panel (built later) will edit this data via Supabase / API and
replace this file as the source. Until then, edit content in
`src/lib/content.ts` and the whole site updates.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (must pass before pushing)
```

## Deploy (Vercel)

The project is `yslabs-website` in the MATRIX Vercel team, already serving
`www.yslabs.xyz` (production) with `yslabs.xyz` redirecting to it. Branch
deploys get preview URLs automatically.

- `main` = live production site. **Do not push to main without Yash saying
  deploy.**
- `redesign-v3` = the v3 rebuild branch. Push it to preview, verify the
  preview URL, and only merge/deploy when Yash approves.

Verify on a preview URL: `/` shows the new design, `/store` shows the store
hub, `/staffmanager/`, `/lifegame`, `/MathMitra` all still work.
