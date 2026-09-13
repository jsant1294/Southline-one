import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";

// ─────────────────────────────────────────────────────────────────────────
// FONTS
// This file uses next/font/local with woff2 files vendored in app/fonts/,
// so the build works in offline/sandboxed CI with no Google Fonts fetch.
//
// If your P520 build has network access and you prefer Google-hosted fonts,
// swap this for the next/font/google version saved alongside as
// `layout.google.tsx.txt`. Both expose the SAME CSS variables
// (--font-inter, --font-archivo), so globals.css is unchanged either way.
// ─────────────────────────────────────────────────────────────────────────

const inter = localFont({
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const archivo = localFont({
  src: [
    { path: "../fonts/archivo-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/archivo-latin-800-normal.woff2", weight: "800", style: "normal" },
    { path: "../fonts/archivo-latin-900-normal.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-archivo",
  display: "swap",
});

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "es") notFound();
  return (
    <html lang={lang} className={`${inter.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
