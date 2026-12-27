"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/content";
import { home, homeLinks } from "@/lib/home-content";
import { track } from "@/lib/analytics";
import s from "./Home.module.css";

export default function HomeHeader({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${lang}`;
  const other: Lang = lang === "en" ? "es" : "en";
  const n = home[lang].nav;
  const items = [
    { label: n.services, href: "#router" },
    { label: n.companies, href: "#snaplink" },
    { label: n.shop, href: "#shop" },
    { label: n.contact, href: "#contact" },
  ];
  const check = (source: string) => (
    <a
      className={`${s.btn} ${s.gold} ${s.small}`}
      href={homeLinks(lang).check}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("cta_grow_my_business", { source })}
    >
      {n.check}
    </a>
  );

  return (
    <header className={s.header}>
      <div className={s.headerIn}>
        <Link href={`/${lang}`} className={s.logo}>
          Southline <span>One</span>
        </Link>
        <nav className={s.nav} aria-label="Primary">
          {items.map((x) => (
            <a key={x.href} href={x.href}>{x.label}</a>
          ))}
        </nav>
        <div className={s.headerEnd}>
          <Link
            href={pathname.replace(/^\/(en|es)/, `/${other}`)}
            className={s.lang}
            lang={other}
            hrefLang={other}
            onClick={() => track("language_switch", { to: other })}
          >
            {other === "es" ? "Español" : "English"}
          </Link>
          <span className={s.headerCheck}>{check("header")}</span>
          <button
            type="button"
            className={s.menuBtn}
            aria-expanded={open}
            aria-controls="home-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? n.close : n.menu}
          </button>
        </div>
      </div>
      {open && (
        <nav id="home-menu" className={s.menu} aria-label={n.menu}>
          {items.map((x) => (
            <a key={x.href} href={x.href} onClick={() => setOpen(false)}>{x.label}</a>
          ))}
          {check("mobile_menu")}
        </nav>
      )}
    </header>
  );
}
