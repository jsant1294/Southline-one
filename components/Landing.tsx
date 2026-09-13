import Image from "next/image";
import { content, routes, anchors, legal, ctasWired, CANONICAL_INTAKE_URL_REQUIRED } from "@/lib/content";
import type { Lang } from "@/lib/content";
import Header from "./Header";
import SnapLinkDemo from "./SnapLinkDemo";
import Touchpoint from "./Touchpoint";
import ProofStrip from "./ProofStrip";
import CTA from "./CTA";

export default function Landing({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <div className="sl-root">
      <Header t={t} lang={lang} />

      {process.env.NODE_ENV !== "production" && !ctasWired && (
        <div className="sl-devbanner" role="status">
          {CANONICAL_INTAKE_URL_REQUIRED
            ? "Preview mode — CANONICAL_INTAKE_URL_REQUIRED. Contact CTAs (call/text/WhatsApp) are wired; the 4 service CTAs fall back to the contact section until AUDIT.intakeUrl is set in lib/content.ts."
            : "Preview mode — CTAs not yet fully wired. Fill AUDIT in lib/content.ts (see DESTINATION-AUDIT.md)."}
        </div>
      )}


      {/* Hero — the only <h1> on the page */}
      <section className="sl-section sl-hero">
        <div className="sl-hero-grid">
          <div className="sl-hero-copy">
            <p className="sl-eyebrow">{t.hero.eyebrow}</p>
            <h1 className="sl-h1">
              {t.hero.h1.map((l, i) => (
                <span key={i}>{l}</span>
              ))}
            </h1>
            <p className="sl-lead">{t.hero.support}</p>
            <div className="sl-btn-row">
              <CTA href={routes.growMyBusiness} event="cta_grow_my_business" className="sl-btn sl-btn-primary">
                {t.hero.primary}
              </CTA>
              <CTA href={routes.exploreSnaplink} event="cta_explore_snaplink" external className="sl-btn sl-btn-ghost">
                {t.hero.secondary}
              </CTA>
            </div>
            <p className="sl-tag">{t.hero.tag}</p>
          </div>
          <div className="sl-hero-visual">
            <figure className="sl-hero-media">
              <Image
                src="/southline-one-hero.webp"
                alt={lang === "en"
                  ? "A small-business owner and creative growth consultant reviewing a project in the Southline One production studio"
                  : "Un empresario y un consultor creativo revisando un proyecto en el estudio de producción de Southline One"}
                width={1600}
                height={900}
                priority
                sizes="(max-width: 899px) 100vw, 44vw"
              />
              <figcaption>{lang === "en" ? "Strategy meets production." : "La estrategia se convierte en producción."}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Intent router */}
      <section id={anchors.router} className="sl-section-alt" aria-labelledby="router-h">
        <div className="sl-section-inner">
          <h2 id="router-h" className="sl-h2">{t.router.heading}</h2>
          <div className="sl-router-grid">
            {t.router.cards.map((c, i) => {
              const map = [
                { href: routes.googlePresence, event: "cta_google_presence" as const },
                { href: routes.buildStudio, event: "cta_build_studio" as const },
                { href: routes.seeSnaplink, event: "cta_explore_snaplink" as const },
              ];
              const external = i === 2;
              return (
                <div key={i} className="sl-card">
                  <div className="sl-card-head">
                    <span className="sl-card-num">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="sl-card-title">{c.k}</h3>
                  </div>
                  <p className="sl-card-body">{c.d}</p>
                  <CTA href={map[i].href} event={map[i].event} external={external} className="sl-btn sl-btn-dark">
                    {c.cta}
                  </CTA>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SnapLink flagship */}
      <section id={anchors.snaplink} className="sl-section sl-flag" aria-labelledby="flag-h">
        <div className="sl-flag-grid">
          <div className="sl-flag-copy">
            <p className="sl-eyebrow">{t.snaplink.eyebrow}</p>
            <h2 id="flag-h" className="sl-h2 sl-flag-h">{t.snaplink.h}</h2>
            <p className="sl-flag-sub">{t.snaplink.sub}</p>
            <p className="sl-lead">{t.snaplink.copy}</p>
            <ol className="sl-journey">
              {t.snaplink.journey.map((s, i) => (
                <li key={i} className="sl-journey-step">
                  <span className="sl-journey-num">{i + 1}</span>
                  <span className="sl-journey-label">{s}</span>
                  {i < t.snaplink.journey.length - 1 && (
                    <span className="sl-journey-arrow" aria-hidden="true">
                      {"\u2192"}
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <div className="sl-btn-row">
              <CTA href={routes.buildMySnaplink} event="cta_build_my_snaplink" external className="sl-btn sl-btn-primary">
                {t.snaplink.cta}
              </CTA>
              <CTA href={routes.businessPlatform} event="cta_business_platform" external className="sl-btn sl-btn-ghost">
                {t.snaplink.ctaBusiness}
              </CTA>
              <CTA href={routes.findLocalPro} event="cta_find_local_pro" external className="sl-btn sl-btn-ghost">
                {t.snaplink.ctaLocalPro}
              </CTA>
            </div>
          </div>
          <div className="sl-flag-visual">
            <SnapLinkDemo t={t} variant="flagship" />
          </div>
        </div>
      </section>

      {/* Smart Business Touchpoint — hardware story */}
      <section id="touchpoint" className="sl-section sl-tp" aria-labelledby="tp-h">
        <div className="sl-tp-head">
          <h2 id="tp-h" className="sl-h2 sl-tp-title">
            {t.touchpoint.h} <span className="sl-tp-em">{t.touchpoint.hEmphasis}</span>
          </h2>
          <p className="sl-lead sl-tp-sub">{t.touchpoint.sub}</p>
          <ul className="sl-tp-benefits">
            {t.touchpoint.benefits.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>

        {/* 3-step: TAP -> CONNECT -> CONTROL */}
        <ol className="sl-tp-steps" aria-label={t.touchpoint.stepsLabel}>
          {t.touchpoint.steps.map((s, i) => (
            <li key={i} className="sl-tp-step">
              <span className="sl-tp-step-num">{i + 1}</span>
              <h3 className="sl-tp-step-title">{s.title}</h3>
              <p className="sl-tp-step-body">{s.body}</p>
            </li>
          ))}
        </ol>

        {/* Interactive hardware -> destination */}
        <figure className="sl-tp-demo">
          <Touchpoint t={t} />
          <figcaption className="sl-demo-label">{t.touchpoint.demoLabel}</figcaption>
        </figure>

        {/* Slogan */}
        <p className="sl-tp-slogan">
          {t.touchpoint.slogan.map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </p>

        {/* Platform expansion — secondary */}
        <div className="sl-tp-expand">
          <p className="sl-eyebrow">{t.touchpoint.expandEyebrow}</p>
          <h3 className="sl-tp-expand-h">{t.touchpoint.expandH}</h3>
          <p className="sl-tp-expand-copy">{t.touchpoint.expandCopy}</p>
          <ul className="sl-tp-modules">
            {t.touchpoint.modules.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>

        {/* Sales thesis — prominent closing */}
        <blockquote className="sl-tp-thesis">
          <span className="sl-tp-thesis-lead">{t.touchpoint.thesisLead}</span>
          {t.touchpoint.thesis}
        </blockquote>
      </section>

      {/* Real client proof — self-hides when lib/proof.ts is empty */}
      <ProofStrip t={t} />

      {/* Final CTA + footer */}
      <section id={anchors.contact} className="sl-section-alt sl-final" aria-labelledby="final-h">
        <div className="sl-final-inner">
          <h2 id="final-h" className="sl-h2">{t.final.h}</h2>
          <p className="sl-lead sl-final-lead">{t.final.copy}</p>
          <div className="sl-btn-row sl-center">
            <CTA href={routes.growMyBusiness} event="cta_grow_my_business" className="sl-btn sl-btn-primary">
              {t.final.buttons[0]}
            </CTA>
            <CTA href={routes.buildMySnaplink} event="cta_build_my_snaplink" external className="sl-btn sl-btn-ghost">
              {t.final.buttons[1]}
            </CTA>
            <CTA href={routes.startStudio} event="cta_start_studio" className="sl-btn sl-btn-ghost">
              {t.final.buttons[2]}
            </CTA>
          </div>
          <div className="sl-contact-row">
            <CTA href={routes.call} event="contact_call" className="sl-contact">
              <span className="sl-dot" aria-hidden="true" />
              {t.final.call}
            </CTA>
            <CTA href={routes.text} event="contact_text" className="sl-contact">
              <span className="sl-dot" aria-hidden="true" />
              {t.final.text}
            </CTA>
            <CTA href={routes.whatsapp} event="contact_whatsapp" external className="sl-contact">
              <span className="sl-dot" aria-hidden="true" />
              {t.final.wa}
            </CTA>
          </div>
        </div>
      </section>

      <footer className="sl-footer">
        <div className="sl-footer-inner">
          <div>
            <div className="sl-footer-brand">SOUTHLINE ONE</div>
            <div className="sl-footer-role">{t.footer.role}</div>
            <div className="sl-footer-area">{t.footer.area}</div>
          </div>
          <div className="sl-footer-links">
            <a href={legal[lang].privacy}>{t.footer.privacy}</a>
            <a href={legal[lang].terms}>{t.footer.terms}</a>
            <a href={legal[lang].a11y}>{t.footer.a11y}</a>
            <span>{"\u00A9"} {new Date().getFullYear()} Southline One</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
