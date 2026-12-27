import Image from "next/image";
import { content, legal, routes, type Lang } from "@/lib/content";
import { home, homeLinks, PHONE_DISPLAY } from "@/lib/home-content";
import CTA from "../CTA";
import ProofStrip from "../ProofStrip";
import DestinationDemo from "./DestinationDemo";
import HomeHeader from "./HomeHeader";
import s from "./Home.module.css";

export default function Home({ lang }: { lang: Lang }) {
  const t = content[lang];
  const h = home[lang];
  const to = homeLinks(lang);
  const c = h.companies;
  const serviceLinks = [
    { href: to.check, event: "cta_google_presence" as const },
    { href: to.studio, event: "cta_build_studio" as const },
    { href: to.business, event: "cta_business_platform" as const },
  ];
  // Legal links show only once their real pages exist in lib/content.ts.
  const legalLinks = [
    { href: legal[lang].privacy, label: t.footer.privacy },
    { href: legal[lang].terms, label: t.footer.terms },
    { href: legal[lang].a11y, label: t.footer.a11y },
  ].filter((x) => x.href !== "#");

  return (
    <div className={s.root}>
      <HomeHeader lang={lang} />
      <main>
        <section className={s.hero}>
          <div className={s.heroPic}>
            <Image src="/southline-one-hero.webp" alt={h.hero.alt} fill priority sizes="100vw" />
          </div>
          <div className={s.heroIn}>
            <h1>
              {h.hero.h1.map((l) => (
                <span key={l}>{l} </span>
              ))}
            </h1>
            <p className={s.support}>{t.hero.support}</p>
            <div className={s.row}>
              <CTA href={to.check} event="cta_grow_my_business" external className={`${s.btn} ${s.gold}`}>{h.hero.primary}</CTA>
              <CTA href={routes.call} event="contact_call" className={`${s.btn} ${s.line}`}>{h.hero.secondary}</CTA>
            </div>
            <p className={s.place}>{h.hero.place}</p>
          </div>
        </section>

        <section className={s.about}>
          <div className={s.aboutPic}><Image src="/home/atlanta.webp" alt={h.about.alt} fill sizes="100vw" /></div>
          <div className={`${s.wrap} ${s.aboutIn}`}>
            <p className={s.aboutLead}>{h.about.lead}</p>
            <p className={s.aboutBody}>{h.about.body}</p>
          </div>
        </section>

        <div className={s.stone}>
          <section id="router" className={`${s.wrap} ${s.services}`} aria-labelledby="services-h">
            <h2 id="services-h">{h.services.h}</h2>
            <div>
              {t.router.cards.map((card, i) => (
                <article key={card.k} className={s.service}>
                  <h3>{card.k}</h3>
                  <div>
                    <p>{card.d}</p>
                    <CTA href={serviceLinks[i].href} event={serviceLinks[i].event} external className={s.textLink}>{h.services.ctas[i]}</CTA>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section id="snaplink" className={s.companies} aria-labelledby="companies-h">
          <h2 id="companies-h" className={s.wrap}>{c.h}</h2>

          <article className={`${s.feature} ${s.snap}`}>
            <div className={s.featurePic}><Image src="/home/snaplink-crown-card.webp" alt={c.snaplink.alt} fill sizes="100vw" /></div>
            <div className={s.featureIn}>
              <h3>{c.snaplink.k}</h3>
              <p>{c.snaplink.d}</p>
              <CTA href={to.snaplink} event="cta_explore_snaplink" external className={`${s.btn} ${s.gold}`}>{c.snaplink.cta}</CTA>
            </div>
          </article>

          <div className={`${s.wrap} ${s.demoSection}`}>
            <div className={s.demoHead}>
              <h3>{h.demo.h.split(/(?<=\.) /).map((x) => <span key={x}>{x} </span>)}</h3>
              <p>{h.demo.d}</p>
            </div>
            <DestinationDemo lang={lang} />
          </div>

          <article className={`${s.feature} ${s.living}`}>
            <div className={s.featurePic}><Image src="/home/living.webp" alt={c.living.alt} fill sizes="100vw" /></div>
            <div className={s.featureIn}>
              <h3>{c.living.k}</h3>
              <p>{c.living.d}</p>
              <CTA href={to.living} event="cta_find_local_pro" external className={`${s.btn} ${s.line}`}>{c.living.cta}</CTA>
            </div>
          </article>

          <div className={`${s.wrap} ${s.pair}`}>
            <article>
              <div className={s.faces}><Image src="/home/solo.webp" alt="" width={493} height={512} sizes="300px" /></div>
              <h3>{c.solo.k}</h3>
              <p>{c.solo.d}</p>
              <CTA href={to.solo} event="cta_build_my_snaplink" external className={s.textLink}>{c.solo.cta}</CTA>
            </article>
            <article>
              <div className={s.faces}>
                {[1, 2, 3].map((n) => (
                  <Image key={n} src={`/home/pulse-${n}.webp`} alt="" width={336} height={450} sizes="220px" />
                ))}
              </div>
              <h3>{c.pulse.k}</h3>
              <p>{c.pulse.d}</p>
              <CTA href={to.pulse} event="cta_explore_snaplink" external className={s.textLink}>{c.pulse.cta}</CTA>
            </article>
          </div>
        </section>

        <section id="shop" className={s.stone} aria-labelledby="shop-h">
          <div className={s.shop}>
            <div className={s.shopPic}><Image src="/home/shop-crown.webp" alt={h.shop.alt} fill sizes="(max-width: 899px) 100vw, 50vw" /></div>
            <div className={s.shopIn}>
              <h2 id="shop-h">{h.shop.h}</h2>
              <p>{h.shop.d}</p>
              <ul>{h.shop.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <CTA href={to.studio} event="cta_start_studio" external className={`${s.btn} ${s.black}`}>{h.shop.cta}</CTA>
            </div>
          </div>
        </section>

        {/* Shows itself once real clients are listed in lib/proof.ts */}
        <ProofStrip t={t} />

        <section id="contact" className={s.contact} aria-labelledby="contact-h">
          <div className={s.contactPic}><Image src="/home/atlanta-highway.webp" alt={h.contact.alt} fill sizes="100vw" /></div>
          <div className={s.contactIn}>
            <h2 id="contact-h">{h.contact.h}</h2>
            <p>{h.contact.d}</p>
            <CTA href={routes.call} event="contact_call" className={s.phoneNumber}>{PHONE_DISPLAY}</CTA>
            <div className={s.row}>
              <CTA href={to.check} event="cta_grow_my_business" external className={`${s.btn} ${s.gold}`}>{h.contact.check}</CTA>
              <CTA href={routes.text} event="contact_text" className={`${s.btn} ${s.line}`}>{h.contact.text}</CTA>
              <CTA href={routes.whatsapp} event="contact_whatsapp" external className={`${s.btn} ${s.line}`}>{h.contact.wa}</CTA>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.wrap} ${s.footerIn}`}>
          <div>
            <p className={s.footerLogo}><Image src="/home/sl-one-logo.webp" alt="Southline One" width={208} height={272} /></p>
            <p>{t.footer.role}</p>
            <p>{t.footer.area}</p>
            <p><a href={routes.call}>{PHONE_DISPLAY}</a></p>
          </div>
          <div>
            <h2>{t.footer.servicesH}</h2>
            <ul>{t.footer.services.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h2>{h.nav.companies}</h2>
            <ul>
              <li><a href={to.snaplink}>{c.snaplink.k}</a></li>
              <li><a href={to.solo}>{c.solo.k}</a></li>
              <li><a href={to.pulse}>{c.pulse.k}</a></li>
              <li><a href={to.living}>{c.living.k}</a></li>
            </ul>
          </div>
        </div>
        <div className={`${s.wrap} ${s.footerEnd}`}>
          <p>{t.footer.tagline}</p>
          <p>
            {legalLinks.map((x) => <a key={x.label} href={x.href}>{x.label}</a>)}
            <span>© {new Date().getFullYear()} Southline One</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
