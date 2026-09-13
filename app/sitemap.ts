import type { MetadataRoute } from "next";
const SITE = "https://www.southlineone.com";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/en`, lastModified: new Date(), alternates: { languages: { en: `${SITE}/en`, es: `${SITE}/es` } } },
    { url: `${SITE}/es`, lastModified: new Date(), alternates: { languages: { en: `${SITE}/en`, es: `${SITE}/es` } } },
  ];
}
