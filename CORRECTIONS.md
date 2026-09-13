# Southline One Landing — 17 Corrections Status

## v3 asset and launch update
- Added a service-led Southline One hero photograph at `public/southline-one-hero.webp`.
- Added the branded 1200x630 social card at `public/og.jpg`.
- Added a Southline One favicon at `app/icon.svg`.
- Added a root-domain redirect from `/` to `/en`.
- Updated Next.js from 15.1.0 to the patched 15.1.11 release line.
- Rebuilt successfully after all changes.

Applied to the Next.js/TypeScript source (not the .jsx prototype, which was
visual-only). Verified by typecheck + lint + production build + Playwright.

## Closed in code (verified here)
1.  "use client" — Header, SnapLinkDemo, CTA are client; Landing/page/layout are server. ✓
2.  .tsx throughout — whole nextjs/ tree is TypeScript; `tsc --noEmit` clean. ✓
3.  Unused useRef — never existed in the .tsx components; removed from the .jsx too. ✓
6.  Second demo replaced — SnapLinkDemo now takes variant="hero" | "flagship".
    Flagship adds the analytics layer (taps/actions/repeat) under the actions,
    telling the hardware → profile → actions → insight story. ✓
7.  Demo labeled — figcaption "Demonstration"/"Demostración"; profile renamed to
    "Sample Studio"/"Estudio de Ejemplo" (NOT a real client); "Verified" badge
    only renders if profile.verified === true (currently false). ✓
8.  EN/ES via real routes — /en and /es, generateStaticParams, both prerender as
    static HTML (crawlable). Language switch preserves path (usePathname swap). ✓
9.  Privacy/Terms/Accessibility localized — in content.ts footer per language. ✓
11. Real section IDs — #router, #snaplink, #contact; header nav links to them. ✓
12. "Our Work" removed from nav (no existing route). ✓
13. Idle tap button — now conditionally unmounted when tapped (was transparent-
    but-focusable). Playwright confirms 0 .sl-idle nodes remain after activation. ✓
14. Reduced motion from first render — pure CSS @media, no JS/useEffect flash. ✓
15. Analytics integration points — lib/analytics.ts `track()` with a fixed event
    contract; wired to every primary CTA + language switch + demo activate.
    NO provider bundled (no-op in prod). Forward to real helper on P520. ✓
16. Metadata in the route — generateMetadata in app/[lang]/page.tsx; <html lang>
    in app/[lang]/layout.tsx. Not in any client component. ✓
17. Type-check / lint / build — all green in this sandbox. ✓

## Requires the P520 repo (cannot be known or done in the chat sandbox)
4/5. Real CTA + tel/sms/wa destinations — see routes{} in lib/content.ts. In-page
     anchors (#router/#snaplink/#contact) are REAL and work now. External intake
     flows are marked NEEDS_AUDIT and currently fall back to the #contact section
     so NO BUTTON IS DEAD, but they are NOT real intake yet. Replace with the
     routes found in the audit + Jose's real phone/WhatsApp numbers.
10.  next/font — DONE via next/font (variables --font-inter/--font-archivo).
     Sandbox build used next/font/local with vendored woff2 (app/fonts/) because
     Google Fonts is network-blocked here. The next/font/google version is saved
     as app/[lang]/layout.google.tsx.txt — use whichever fits the P520 setup.
     Either way globals.css is unchanged.

## Note on font approach
The build in this sandbox cannot fetch Google Fonts (network-restricted), so the
committed layout.tsx uses next/font/local with the woff2 files in app/fonts/.
This is a legitimate production approach (self-hosted fonts, no external request).
If you prefer Google-hosted, swap in layout.google.tsx.txt — one file, same vars.
