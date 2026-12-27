import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "@/components/southline/Home";
import type { Lang } from "@/lib/content";

const SITE = "https://www.southlineone.com"; // final production domain

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }];
}

const meta: Record<Lang, { title: string; description: string }> = {
  en: {
    title: "Southline One | Creator of the SnapLink Business Platform",
    description:
      "Southline One helps Metro Atlanta businesses grow through Google visibility, bilingual marketing, custom builds and SnapLink—the connected platform for profiles, NFC touchpoints and customer action.",
  },
  es: {
    title: "Southline One | Creador de la Plataforma de Negocios SnapLink",
    description:
      "Southline One ayuda a los negocios de Metro Atlanta a crecer con visibilidad en Google, marketing bilingüe, desarrollos a medida y SnapLink—la plataforma conectada para perfiles, puntos NFC y acción del cliente.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en" && lang !== "es") return {};
  const m = meta[lang as Lang];
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `${SITE}/${lang}`,
      languages: { en: `${SITE}/en`, es: `${SITE}/es`, "x-default": `${SITE}/en` },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: `${SITE}/${lang}`,
      siteName: "Southline One",
      locale: lang === "en" ? "en_US" : "es_US",
      type: "website",
      images: [{ url: `${SITE}/og.jpg`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [`${SITE}/og.jpg`],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "es") notFound();
  return (
    <>
      <Home lang={lang as Lang} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Southline One",
            url: SITE,
            slogan: "Creator of SnapLink",
            telephone: "+1-470-835-8620",
            areaServed: "Metro Atlanta",
            knowsLanguage: ["en", "es"],
            brand: { "@type": "Brand", name: "SnapLink" },
          }),
        }}
      />
    </>
  );
}
