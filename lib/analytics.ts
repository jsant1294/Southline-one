// Named analytics integration points. NO provider is bundled here.
// On the P520: replace the body of `track` with a call into the existing
// analytics helper discovered in the repo audit (e.g. plausible(), gtag(),
// or the project's own track()). The event names below are the contract —
// keep them stable so dashboards don't break.

export type SLEvent =
  | "cta_grow_my_business"
  | "cta_google_presence"
  | "cta_build_studio"
  | "cta_explore_snaplink"
  | "cta_build_my_snaplink"
  | "cta_business_platform"
  | "cta_find_local_pro"
  | "cta_start_studio"
  | "contact_call"
  | "contact_text"
  | "contact_whatsapp"
  | "language_switch"
  | "snaplink_demo_activate";

export function track(event: SLEvent, props?: Record<string, string>): void {
  if (typeof window === "undefined") return;
  // TODO (P520): forward to existing analytics helper. Placeholder is a no-op
  // in production and a console line in development so integration points are
  // visible during preview testing.
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", event, props ?? {});
  }
}
