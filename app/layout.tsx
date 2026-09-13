import type { Metadata } from "next";

// Root layout is a pass-through. The <html>/<body> tags and per-locale lang
// attribute live in app/[lang]/layout.tsx so <html lang> matches the route.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.southlineone.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
