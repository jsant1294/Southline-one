# Wiring Status — v5 (four-funnel routing, corrected)

## PRODUCT MAP (corrected per Jose — supersedes "Living lives inside Local")
- Solo            = everyone / individuals, NO business
- SnapLink Local  = every business (the Business Platform)
- Southline Living= home-service providers + real estate agents; homeowners find/hire pros here
- Growth Services = businesses hiring Southline (agency work) — separate funnel

## LIVE CTAs (verified URLs from Jose; confirmed loading in-browser)
| Funnel            | CTA                      | Destination                                   |
|-------------------|--------------------------|-----------------------------------------------|
| Solo              | Build My SnapLink        | https://solo.snaplinkmedia.com                |
| Business Platform | Get the Business Platform| https://snaplink.southlineone.com/en/local    |
| Southline Living  | Find a Local Pro         | https://southlineliving.southlineone.com      |
| (soft/learn)      | Explore SnapLink         | https://snaplinkmedia.com  (hub)              |
| (soft/learn)      | See What SnapLink Does   | https://snaplink.southlineone.com/en/local    |
| Contact           | Call                     | tel:+14708358620   (470-835-8620)             |
| Contact           | Text                     | sms:+14708358620                              |
| Contact           | WhatsApp                 | https://wa.me/14049925807  (404-992-5807)     |

Analytics events: cta_build_my_snaplink, cta_business_platform, cta_find_local_pro,
cta_explore_snaplink, contact_call/text/whatsapp, language_switch, snaplink_demo_activate.

## OPEN GAPS (explicit for launch audit)
1. CANONICAL_INTAKE_URL_REQUIRED — Growth Services funnel (Grow My Business /
   Google Presence / Studio). Falls back to #contact. Intent slugs preserved:
   ?intent=grow-my-business | ?intent=google-presence | ?intent=studio-project
   Wire by setting AUDIT.intakeUrl in lib/content.ts ONLY.
2. LEGAL — Privacy / Terms / Accessibility fall back to "#". Do not invent.

## DESIGN NOTE (not a blocker)
"Find a Local Pro" targets HOMEOWNERS but currently sits in the "MEET SNAPLINK"
flagship section (business-buyer context). Mechanically correct + no overflow, but
audience-mismatched. Consider a dedicated Southline Living strip later if it earns
its own space. Flagged, not fixed — no design iteration requested.

## NOT VERIFIABLE FROM SANDBOX
External URLs 403 when probed here (sandbox egress allowlist, not site-down).
Re-verify HTTP 200 in a browser / on the P520 before production cutover.

## GATE (this build)
typecheck clean | lint clean | production build clean
/en + /es static HTML | no horizontal overflow at 375/390/430/768/1024/1440
