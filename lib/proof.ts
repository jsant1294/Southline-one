// ── Real client proof ────────────────────────────────────────────────────
// Drop REAL clients here — nothing else. The proof strip reads this list and
// renders it. EMPTY list => the strip HIDES itself entirely (no empty section,
// no placeholder). Add a real entry and it appears.
//
// RULES: real clients only, live working URLs, verify each loads before adding.
// TO ADD: copy the template line, fill it in, push.
//   { name: "Acme Barbershop", what: "SnapLink profile + NFC cards", url: "https://..." },

export type ProofItem = { name: string; what: string; url: string };

export const proof: ProofItem[] = [
  // ▼ add real clients here — leave empty until you have showable, live ones ▼
];
