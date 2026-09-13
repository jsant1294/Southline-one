import { proof } from "@/lib/proof";
import type { Dict } from "@/lib/content";
import CTA from "./CTA";

// Renders real client proof. If there are no real clients yet, renders NOTHING
// (no empty section, no placeholder). Add entries in lib/proof.ts to populate.
export default function ProofStrip({ t }: { t: Dict }) {
  if (proof.length === 0) return null;

  return (
    <section id="proof" className="sl-section sl-proof" aria-labelledby="proof-h">
      <p className="sl-eyebrow">{t.proofHead.eyebrow}</p>
      <h2 id="proof-h" className="sl-h2">{t.proofHead.h}</h2>
      <ul className="sl-proof-grid">
        {proof.map((p, i) => (
          <li key={i} className="sl-proof-item">
            <div className="sl-proof-name">{p.name}</div>
            <div className="sl-proof-what">{p.what}</div>
            <CTA href={p.url} event="cta_explore_snaplink" external className="sl-proof-link">
              {p.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} {"\u2197"}
            </CTA>
          </li>
        ))}
      </ul>
    </section>
  );
}
