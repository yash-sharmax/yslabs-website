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

## Design (v4 — corporate redesign, branch `redesign-corporate`, NOT live yet)

Premium corporate design from a detailed spec (ChatGPT draft, user-approved
to build): clean white `#FFFFFF` + light-grey `#F5F7FA` foundation, deep navy
`#101827` sections, blue `#2563EB` + cyan `#06B6D4` accents (sparingly).
Sora (headings) + Inter (body) via `next/font/google`.

- **Logo** — the real YS mark. `public/ys-mark-dark.png` (black Y + purple/blue
  S, transparent) for light backgrounds; `public/ys-mark.png` (off-white Y)
  for navy sections and the footer.
- **Sections (homepage, in order)** — Nav · Hero ("Technology That Moves Your
  Business Forward." + interactive 3D digital core) · Company Introduction ·
  Services (8 cards) · Featured Technology Experience (AI / Automation /
  Connected Systems) · How We Work (4 stages) · Featured Projects (the 4 real
  products only) · Why Choose Us · Contact / CTA (enquiry form → WhatsApp) ·
  Footer.
- **Pages** — `/`, `/about`, `/services`, `/services/[slug]` (8 detail pages),
  `/work`, `/contact`, `/privacy`, `/terms`. All share nav/footer.
- **3D, kept light** — React Three Fiber hero core (metallic icosahedron,
  wireframe shell, glowing inner core, glass panels, data nodes, ~220
  particles; DPR capped at 1.5, no shadows, render loop pauses off-screen).
  GSAP ScrollTrigger dollies the camera toward the core on scroll. Lenis
  smooth scrolling on pointer-fine desktop only. Mobile / touch /
  prefers-reduced-motion / no-WebGL gets a lightweight SVG core fallback.
  Framer Motion for UI reveals only. Transform + opacity only.
- **Content** — all copy in `src/lib/content.ts` (single source of truth, the
  later admin panel will edit it via Supabase/API). No invented clients,
  testimonials, statistics or achievements anywhere.

## Design history

- **v3 (live on `main`)** — dark purple "We Build Digital Experiences" site
  (see git history / branches `backup/v2-live-2026-12-09`,
  `redesign-v3`). The v3 design notes below describe that live version.

The design follows Yash's UI mockup and his YS logo (black Y + purple/blue
gradient S in a hexagon):

- **Dark theme** — ground `#0A0A0B`, warm off-white ink `#F4F1EA`, hairline
  1px borders, STATIC blueprint grid + static violet glow orbs. The
  background does not move — the site is built light on purpose so it runs
  smoothly on low-end phones.
- **Purple accent** — violet `#8B5CF6` → indigo `#6366F1` gradient, used for
  actions, highlights, glows and the static "EXPERIENCES" headline gradient.
- **Type does the work** — Anton (giant condensed display) + Inter (body) +
  JetBrains Mono (labels/meta), all via `next/font/google`. Display type up
  to ~9.5rem, uppercase, tight leading.
- **Light motion only** — fast logo preloader (~1.5s max, the YS mark
  assembles from two halves, wordmark letters stagger in), staggered hero
  line reveals, simple CSS opacity fades on scroll, CSS-only hover (lift,
  glow, shine sweeps on buttons), and ONE slow CSS marquee that pauses on
  hover. No Lenis, no custom cursor, no magnetic buttons, no 3D tilt, no
  film grain, no drifting orbs, no animated background lines, no mousemove
  listeners anywhere. Only transform and opacity are animated.
  `prefers-reduced-motion` disables the motion.
- **The YS logo** lives at `public/ys-mark.png` (transparent PNG processed
  from Yash's logo: Y recoloured off-white for the dark theme, purple/blue S
  gradient kept). It appears in the preloader (`LogoIntro`), nav and footer
  (`LogoMark`, with a CSS-only hover scale + glow), and as
  the favicon (`src/app/icon.png`).

Sections: preloader · sticky nav · hero (with Strategy /
Engineering / Design pillar cards + live stats) · one marquee strip · 01 About ·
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
