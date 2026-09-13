"use client";

import { useState } from "react";
import type { Dict } from "@/lib/content";
import { track } from "@/lib/analytics";

// Interactive: pick a schedule row -> the countertop hardware's destination
// (shown on the phone) changes, while the hardware itself stays put. This is
// the "hardware stays, destination changes" thesis made literal.
export default function Touchpoint({ t }: { t: Dict }) {
  const tp = t.touchpoint;
  const [active, setActive] = useState(0);
  const dest = tp.schedule[active];

  const choose = (i: number) => {
    setActive(i);
    track("snaplink_demo_activate", { variant: "touchpoint" });
  };

  return (
    <div className="sl-tp-stage" role="group" aria-label={tp.scheduleNote}>
      {/* Countertop hardware — stays fixed */}
      <div className="sl-tp-hw" aria-hidden="true">
        <div className="sl-tp-hw-body">
          <div className="sl-tp-hw-nfc">
            <span className="sl-tp-wave" />
            <span className="sl-tp-wave sl-tp-wave-2" />
            <span className="sl-tp-chip" />
          </div>
          <div className="sl-tp-hw-qr">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} data-on={(i * 7 + active * 3) % 3 === 0 ? "1" : "0"} />
            ))}
          </div>
        </div>
        <div className="sl-tp-hw-base" />
      </div>

      {/* Phone — destination changes */}
      <div className="sl-tp-phone">
        <div className="sl-tp-screen">
          <div className="sl-tp-dest" key={active}>
            <div className="sl-tp-dest-when">{dest.when}</div>
            <div className="sl-tp-dest-name">{dest.dest}</div>
            <div className="sl-tp-dest-cta">→</div>
          </div>
        </div>
      </div>

      {/* Schedule control */}
      <div className="sl-tp-sched">
        {tp.schedule.map((s, i) => (
          <button
            key={i}
            type="button"
            className={`sl-tp-row ${i === active ? "is-active" : ""}`}
            aria-pressed={i === active}
            onClick={() => choose(i)}
          >
            <span className="sl-tp-when">{s.when}</span>
            <span className="sl-tp-arrow" aria-hidden="true">{"\u2192"}</span>
            <span className="sl-tp-dest-label">{s.dest}</span>
          </button>
        ))}
        <p className="sl-tp-note">{tp.scheduleNote}</p>
      </div>
    </div>
  );
}
