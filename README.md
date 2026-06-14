# Binary Feed — Website

A daily newspaper for AI builders. Verified workflows, prompts, and code — reproduced before published.

**Live:** TBD (`binaryfeed.ai` once domain is registered)
**Stack:** Astro 5 · Tailwind CSS · TypeScript · Vercel

---

## Why this stack

| Need | Why Astro wins |
|---|---|
| **SEO-first** | Static-by-default, zero JS shipped to the client unless asked. Perfect Lighthouse out of the box. |
| **Content site** | Native Content Collections + typed frontmatter for kits = zero CMS lock-in. |
| **Future SEM landing pages** | Per-page islands; we add interactivity only where the funnel needs it. |
| **Newsroom feel** | View Transitions + reveal-on-scroll without React/Framer overhead. |
| **Migration cost** | Astro accepts React, Vue, Svelte, Solid components later if we need them. |

---

## Run

```bash
nvm use            # Node 20
npm install
npm run dev        # http://localhost:4321
```

```bash
npm run build      # static dist/
npm run preview    # preview production build locally
```

## Project layout

```
binary-feed-website/
├── astro.config.mjs       # site URL, integrations, prefetch, view transitions
├── tailwind.config.mjs    # paper palette, editorial typography, animation keyframes
├── tsconfig.json          # strict mode + @/, @components/, @layouts/, @assets/ aliases
├── public/
│   ├── logo.svg           # newspaper → particles, electric green on black
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── styles/global.css  # paper grain, drop caps, smallcaps, reveal observer styles
│   ├── layouts/
│   │   └── BaseLayout.astro       # SEO meta, JSON-LD, fonts, View Transitions, reveal init
│   ├── components/
│   │   ├── Masthead.astro         # animated newspaper nameplate
│   │   ├── Ticker.astro           # endless wire-service ribbon
│   │   ├── HeroLead.astro         # above-the-fold lead story (8/12 + 4/12 grid)
│   │   ├── EditorsNote.astro      # 3-column editorial column with drop cap
│   │   ├── PinterestGrid.astro    # masonry build cards w/ halftone + reveal stagger
│   │   ├── SubscribeBlock.astro   # classifieds-style email capture
│   │   └── Footer.astro
│   ├── content/
│   │   ├── config.ts              # Verified Build collection schema (typed)
│   │   └── kits/
│   │       └── 042-meeting-notes-to-linear.md
│   └── pages/
│       ├── index.astro            # the front page
│       └── rss.xml.ts             # auto RSS from kits collection
└── package.json
```

## Adding a kit

Drop a markdown file into `src/content/kits/`:

```yaml
---
number: '043'
title: '...'
excerpt: '...'
publishedAt: 2026-06-15
category: 'Workflow'
tools: ['Cursor', 'Claude']
cost: 'Free'
timeCost: '8 min setup'
reproductionStatus: 'reproduced'
sourcePlatform: 'github'
sourceUrl: 'https://github.com/...'
sourceAuthor: '@author-handle'
license: 'MIT'
repoUrl: 'https://github.com/binary-feed/builds/...'
---

Body in markdown.
```

The schema is defined in `src/content/config.ts` and is type-checked at build time.

## SEO checklist (built in)

- [x] Per-page `<title>` and `<meta description>`
- [x] Canonical URLs
- [x] Open Graph + Twitter card meta
- [x] Sitemap (`@astrojs/sitemap`) at `/sitemap-index.xml`
- [x] RSS feed at `/rss.xml`
- [x] JSON-LD `Organization` schema in base layout
- [x] `robots.txt` with sitemap reference
- [x] Static HTML (no JS hydration cost for crawlers)
- [x] Prefetch on viewport (faster perceived navigation)
- [x] Reduced-motion + print stylesheets

For SEM/paid landing pages, duplicate `pages/index.astro` and tune the hero copy + canonical per campaign.

## Deploy

```bash
npm i -g vercel
vercel link
vercel --prod
```

Or push to GitHub and connect the repo at vercel.com.

## What's intentionally not here yet

- Build detail pages (`/builds/[number]`) — wire in once content schema is live in production
- Newsletter API endpoint — `/api/subscribe` posts somewhere; we'll wire it to beehiiv via webhook in week 2
- Analytics — add Plausible or Vercel Analytics in week 1 of production
- Search — when we hit ~30 kits, add Pagefind (static, ships with Astro)
