# Cutover Runbook — Southline One Landing → southlineone.com

Context: southlineone.com is your GBP-verified domain, already mapped to the
Vercel project "southline-one" (account jsant1294-1539, Hobby plan). Current
production was pushed via `vercel deploy` (CLI) — NOT connected to Git. Goal:
replace the live homepage with this build WITHOUT breaking the domain or GBP,
with a preview first and one-click rollback ready.

You are NOT re-mapping the domain. The domain already points at the project.
You are only changing which DEPLOYMENT the project serves. GBP never notices —
same domain the whole time.

## Phase A — Integrate on the P520 (Claude Code)
1. Unzip this build. Decide (Phase 1 audit) whether it becomes the whole repo
   or a route in an existing one. For a homepage replacement, this build as the
   project root is simplest.
2. `git init`, commit, push to a NEW GitHub repo under jsant1294.
3. Locally verify: `npm install && npm run build` succeeds; `npm start` serves
   /en and /es with no console errors.

## Phase B — Connect Git to the existing Vercel project (do NOT make a new project)
4. Vercel → project "southline-one" → the "Connect Git Repository" checklist
   item (currently unchecked) → connect the GitHub repo from step 2.
   - This is the key upgrade: from now on every push = an auto preview URL, and
     production promotes are one click with history + Instant Rollback.
5. Set the production branch (e.g. main). Vercel will build from Git going
   forward instead of CLI drops.

## Phase C — Preview FIRST (never straight to the domain)
6. Push to a NON-production branch (e.g. feat/new-landing). Vercel auto-builds a
   preview URL like southline-<hash>.vercel.app.
7. On that preview URL, verify EVERYTHING:
   - /en and /es load, correct <html lang>, one <h1> each
   - CTAs resolve: Build My SnapLink→solo, Get the Business Platform→/en/local,
     Find a Local Pro→southlineliving, Explore→hub, Call/Text/WhatsApp→real numbers
   - Growth Services CTAs: still #contact fallback (intake URL not yet set) — EXPECTED
   - Touchpoint section interactive; proof strip absent (empty) — EXPECTED
   - No horizontal overflow at 375/390/430/768/1024/1440; mobile menu; keyboard focus
   - OG image shows when you paste the preview link in a chat/social preview

## Phase D — Promote to production (the actual cutover)
8. Only after preview passes: merge to main (or "Promote to Production" on the
   preview deployment in Vercel). The new build now serves southlineone.com.
9. Immediately verify the live domain: southlineone.com loads the new page, /es
   works, CTAs work, no console errors.

## Phase E — Rollback (if anything is wrong)
10. Vercel → project → "Instant Rollback" (top-right on Overview) → select the
    prior Jun-15 production deployment. Live again in seconds. No domain change.

## Post-cutover (do soon, not blocking)
- GBP: confirm the website link still resolves (it will — same domain). No GBP edit needed.
- Search Console: submit the new sitemap (southlineone.com/sitemap.xml).
- Set AUDIT.intakeUrl in lib/content.ts once the growth-services intake exists,
  to wire the 3 remaining Growth CTAs off the #contact fallback.
- Add real clients to lib/proof.ts as you land them (strip auto-appears).
- Consider Vercel Pro before driving paid traffic (Hobby is non-commercial per ToS).

## HARD STOPS (from your Phase 1 brief — still apply)
- Do not skip the preview (Phase C) and push straight to production.
- Do not create a second Vercel project / re-map the domain — use the existing one.
- Do not edit the GBP listing as part of this cutover.
