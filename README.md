# Southline One — Parent Landing (v3 Source)

Next.js 15 (App Router) · TypeScript · plain CSS (no Tailwind dependency required to run).
Static-first. Bilingual EN/ES hardcoded. No DB, no CMS, no backend.

## Run locally
    npm install
    npm run dev        # http://localhost:3000/en  and  /es
    npm run build && npm start   # production build

## Routes
- /en  and  /es  (generateStaticParams -> both prerender as static HTML)
- /robots.txt, /sitemap.xml auto-generated

## What is verified
- Typecheck clean (npx tsc --noEmit)
- Production build clean; /en and /es prerender as static HTML (SSG)
- Exactly one <h1> per localized page, server-rendered (crawler-visible)
- Canonical -> production domain; hreflang en/es/x-default; OG + Twitter on production domain
- Organization JSON-LD present
- No horizontal overflow at 375 / 430 / 768 / 1024 / 1440
- Keyboard focus visible; reduced-motion honored (CSS)
- Southline One hero image integrated and optimized as WebP
- 1200x630 Southline One Open Graph image integrated at `/og.jpg`
- Site-specific favicon available through `/icon.svg`
- Root `/` redirects to `/en`
- Next.js patched from 15.1.0 to 15.1.11

## BEFORE PRODUCTION (do on P520 in Claude Code)
1. Phase 1 repo audit — decide new route in existing infra vs standalone (doc says new route preferred).
2. Replace lib/content.ts `routes` placeholders (#grow, #google, #studio, tel/sms/wa) with REAL
   destinations + real phone/WhatsApp numbers discovered in the audit. NO dead URLs.
3. Swap the SITE constant if the final domain differs; `/public/og.jpg` is already 1200x630.
4. If existing stack uses Tailwind + a bilingual/i18n system, port content.ts into it rather than
   shipping this standalone CSS. Reuse existing analytics conventions for CTA events.
5. Keep Showcase/staging noindex after launch.
6. Confirm footer service-area line is acceptable for public display (no residential address).

## Files
- app/[lang]/page.tsx    localized page + metadata + hreflang + JSON-LD
- app/layout.tsx         root
- app/globals.css        all styling + responsive + reduced-motion
- app/robots.ts, app/sitemap.ts
- components/Landing.tsx  server component (page body)
- components/Header.tsx   client (menu + lang toggle)
- components/SnapLinkDemo.tsx  client (tap -> profile demo)
- lib/content.ts          EN/ES dictionary + route registry
- lib/tokens.ts           palette reference
