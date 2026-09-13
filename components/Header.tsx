"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dict, Lang } from "@/lib/content";
import { anchors } from "@/lib/content";
import { track } from "@/lib/analytics";

export default function Header({ t, lang }: { t: Dict; lang: Lang }) {
  const [open, setOpen] = useState(false);

  // nav items -> real in-page section anchors (#11). No "Our Work" (#12).
  const navItems = [
    { label: t.nav.growth, href: `#${anchors.router}` },
    { label: t.nav.snaplink, href: `#${anchors.snaplink}` },
    { label: t.nav.studio, href: `#${anchors.snaplink}` },
  ];

  return (
    <header className="sl-header">
      <div className="sl-header-inner">
        <Link href={`/${lang}`} className="sl-logo">
          <span className="sl-logo-mark" aria-hidden="true" />
          <span className="sl-logo-text">SOUTHLINE ONE</span>
        </Link>

        <nav className="sl-nav-desktop" aria-label="Primary">
          {navItems.map((x, i) => (
            <a key={i} href={x.href} className="sl-nav-link">
              {x.label}
            </a>
          ))}
          <LangToggle lang={lang} />
          <a
            href={`#${anchors.contact}`}
            className="sl-btn sl-btn-primary"
            onClick={() => track("cta_grow_my_business", { source: "header" })}
          >
            {t.nav.cta}
          </a>
        </nav>

        <div className="sl-nav-mobile-controls">
          <LangToggle lang={lang} />
          <button
            type="button"
            className="sl-menu-btn"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "\u2715" : "\u2261"}
          </button>
        </div>
      </div>

      {open && (
        <div className="sl-mobile-menu">
          {navItems.map((x, i) => (
            <a key={i} href={x.href} className="sl-mobile-link" onClick={() => setOpen(false)}>
              {x.label}
            </a>
          ))}
          <a
            href={`#${anchors.contact}`}
            className="sl-btn sl-btn-primary sl-mobile-cta"
            onClick={() => {
              track("cta_grow_my_business", { source: "mobile_menu" });
              setOpen(false);
            }}
          >
            {t.nav.cta}
          </a>
        </div>
      )}
    </header>
  );
}

// Language switch preserves the visitor's context: same path, other locale (#8, and
// the Phase 2 "preserve context" requirement). Fires a language_switch event (#15).
function LangToggle({ lang }: { lang: Lang }) {
  const pathname = usePathname() || `/${lang}`;
  const swap = (l: Lang) => pathname.replace(/^\/(en|es)/, `/${l}`);

  return (
    <div className="sl-lang" role="group" aria-label="Language">
      {(["en", "es"] as Lang[]).map((l) => (
        <Link
          key={l}
          href={swap(l)}
          className={`sl-lang-btn ${lang === l ? "is-active" : ""}`}
          aria-current={lang === l ? "true" : undefined}
          onClick={() => lang !== l && track("language_switch", { to: l })}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
