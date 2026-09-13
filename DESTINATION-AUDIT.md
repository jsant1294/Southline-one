# Destination Audit — run in Claude Code on the P520

Goal: replace every NEEDS_AUDIT / placeholder destination in lib/content.ts with
a REAL working URL, so no CTA is dead. This is the blocker for launch.

Do NOT invent URLs. If a real destination does not exist yet, that is a finding —
record it in the "Gaps" section and route the CTA to the closest existing intake,
documenting the temporary mapping. A visitor must never hit a 404 or an anchor
that does nothing.

## Step 1 — inventory existing routes (bounded)

In the repo that will host this page (decided in Phase 1/2), list what already
exists. Run and paste the output into this file:

    # Next.js app-router pages/routes
    find app -name "page.tsx" -o -name "route.ts" | sort
    # Pages-router (if any)
    find pages -type f 2>/dev/null | sort
    # any existing intake/contact/lead API
    grep -rIl "contact\|intake\|lead\|assessment\|quote\|estimate" app pages 2>/dev/null

Then on the LIVE sites, confirm which of these resolve (200, not redirect/404):
  - southlineone.com/...        (growth services / assessment intake?)
  - snaplinkmedia.com/...       (SnapLink build / explore / solo / business?)
  - any Studio project intake
  - visibility.southlineone.com (the Growth Assessment / Outreach OS — is this the
    real "Grow My Business" / "Growth Assessment" destination?)

## Step 2 — fill the decision table

For each CTA, write the REAL destination. Verify each returns 200 before committing.

| # | CTA (code key)        | Where it appears        | Intended action                          | REAL destination (fill in) | Verified 200? |
|---|-----------------------|-------------------------|------------------------------------------|----------------------------|---------------|
| 1 | growMyBusiness        | header, hero, final     | Growth assessment / lead intake          |                            |               |
| 2 | googlePresence        | router card 1           | GBP / Search Console / local-SEO intake  |                            |               |
| 3 | buildStudio           | router card 2           | SnapLink Studio project intake           |                            |               |
| 4 | buildMySnaplink       | flagship, final         | Start a SnapLink build                   |                            |               |
| 5 | startStudio           | final                   | Start a Studio project                   |                            |               |
| 6 | exploreSnaplink       | hero secondary          | snaplinkmedia.com (ALREADY REAL)         | https://snaplinkmedia.com  | confirm       |
| 7 | seeSnaplink           | router card 3           | snaplinkmedia.com (ALREADY REAL)         | https://snaplinkmedia.com  | confirm       |
| 8 | call                  | final contact row       | tel: real business number                |                            |               |
| 9 | text                  | final contact row       | sms: real business number                |                            |               |
| 10| whatsapp              | final contact row       | wa.me/ real WhatsApp number              |                            |               |
| 11| footer privacy        | footer                  | /[lang]/privacy or existing legal page   |                            |               |
| 12| footer terms          | footer                  | /[lang]/terms or existing legal page     |                            |               |
| 13| footer accessibility  | footer                  | /[lang]/accessibility or existing page   |                            |               |

Note on #1 vs #2/#4: right now Grow My Business, and the final buttons, all fall
back to the on-page #contact section. Decide: is there ONE intake form that
handles all lead types (with a subject field), or separate flows? If one form,
point 1/2/3/4/5 at it with a query param (e.g. ?intent=google) so you can tell
leads apart in analytics. If separate, give each its own URL.

## Step 3 — apply

Edit lib/content.ts `routes` and delete the NEEDS_AUDIT constant once nothing uses
it. Contact numbers go in the `call`/`text`/`whatsapp` values. For footer legal,
either point to existing pages or create minimal /[lang]/privacy etc. (out of this
launch scope — a temporary mapping to an existing legal page is fine, documented).

## Step 4 — verify

    npx tsc --noEmit && npx next lint && npx next build
    # then click EVERY button in the preview at /en and /es:
    #  - external opens in new tab, resolves 200
    #  - tel/sms/wa open the right handler
    #  - no button lands on a bare "#" or a dead anchor

## Gaps (record here)
- (list any CTA with no real destination yet + the temporary mapping you chose)
