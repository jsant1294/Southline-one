"use client";

import { useState } from "react";
import type { Dict } from "@/lib/content";
import { track } from "@/lib/analytics";

type Variant = "hero" | "flagship";

export default function SnapLinkDemo({ t, variant = "hero" }: { t: Dict; variant?: Variant }) {
  const [tapped, setTapped] = useState(false);
  const p = t.snaplink.profile;

  const reveal = () => {
    setTapped(true);
    track("snaplink_demo_activate", { variant });
  };

  return (
    <figure className="sl-demo">
      {/* NFC card behind — the physical hardware touchpoint */}
      <div className={`sl-nfc ${tapped ? "is-lifted" : ""}`} aria-hidden="true">
        <div className="sl-nfc-mark">
          <span />
        </div>
      </div>

      {/* Phone */}
      <div className="sl-phone">
        <div className="sl-screen">
          <div className={`sl-profile ${tapped ? "is-on" : ""}`}>
            <div className="sl-avatar" />
            <div className="sl-pname">{p.name}</div>
            <div className="sl-ptag">{p.tagline}</div>
            <div className="sl-stars">
              {"\u2605\u2605\u2605\u2605\u2605".split("").map((s, i) => (
                <span key={i} aria-hidden="true">{s}</span>
              ))}
              {p.verified && <span className="sl-verified">{p.verifiedLabel}</span>}
            </div>

            {p.actions.map((a, i) => (
              <div key={i} className={`sl-action ${i === 0 ? "is-primary" : ""}`}>
                {a}
              </div>
            ))}

            {/* Flagship variant adds the analytics layer: hardware -> profile -> actions -> insight */}
            {variant === "flagship" && (
              <div className="sl-stats" aria-hidden="true">
                {t.snaplink.stats.map((s, i) => (
                  <div key={i} className="sl-stat">
                    <span className="sl-stat-value">{s.value}</span>
                    <span className="sl-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Idle state. When tapped it is fully removed from a11y + tab order (not just transparent). */}
          {!tapped && (
            <button
              type="button"
              className="sl-idle"
              aria-label={t.snaplink.tapHint}
              onClick={reveal}
            >
              <span className="sl-pulse" aria-hidden="true">
                <span className="sl-pulse-inner" />
              </span>
              <span className="sl-hint">{t.snaplink.tapHint}</span>
            </button>
          )}
        </div>
      </div>

      <figcaption className="sl-demo-label">{t.snaplink.demoLabel}</figcaption>
    </figure>
  );
}
