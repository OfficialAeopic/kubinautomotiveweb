import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Martian_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CallBar } from "@/components/call-bar";
import { IS_PRODUCTION_SITE, SITE } from "@/lib/site";

// One variable family for display and text (its width axis does the condensed headlines), one mono for labels.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-bricolage", display: "swap" });
const martian = Martian_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-martian", display: "swap" });

// No layout-level canonical: every page sets its own (GEO lesson from the reference site).
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Kubin Automotive Service | Honest Auto Repair in Bryan, TX Since 1978",
    template: "%s | Kubin Automotive Service",
  },
  description:
    "Family-owned auto repair on South College Avenue in Bryan, TX since 1978. Three generations, one rule: fix what needs fixing, charge a fair price, never oversell. Call (979) 779-7484.",
  robots: IS_PRODUCTION_SITE ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US" },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0d1b2a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${martian.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:border-2 focus:border-ink focus:bg-bollard focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CallBar />
      </body>
    </html>
  );
}
