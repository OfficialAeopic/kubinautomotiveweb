import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Instrument_Sans, Courier_Prime, Caveat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CallBar } from "@/components/call-bar";
import { IS_PRODUCTION_SITE, SITE } from "@/lib/site";

const shoulders = Big_Shoulders({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-shoulders", display: "swap", adjustFontFallback: false });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const courier = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-caveat", display: "swap" });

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
    <html lang="en" className={`${shoulders.variable} ${instrument.variable} ${courier.variable} ${caveat.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:font-bold focus:text-counter"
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
