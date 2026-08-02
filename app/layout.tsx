import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { business, getSiteEnvironment, getSiteOrigin } from "@/content/business";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileActions } from "@/components/MobileActions";
import { businessGraph, canonicalUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const isProduction = getSiteEnvironment() === "production";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: { default: "KeyGo Locksmith Service | Mobile Locksmith", template: "%s | KeyGo Locksmith" },
  description: business.description,
  applicationName: business.name,
  alternates: { canonical: canonicalUrl("/") },
  icons: {
    icon: [
      { url: "/images/favicon.svg", type: "image/svg+xml" },
      { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  robots: { index: isProduction, follow: isProduction },
  openGraph: {
    type: "website",
    url: canonicalUrl("/"),
    siteName: business.name,
    title: "KeyGo Locksmith Service | Mobile Locksmith",
    description: business.description,
    images: [
      {
        url: canonicalUrl(business.socialImage),
        width: 1200,
        height: 630,
        alt: `${business.name} mobile locksmith service`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KeyGo Locksmith Service | Mobile Locksmith",
    description: business.description,
    images: [canonicalUrl(business.socialImage)],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16a34a",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <MobileActions />
        <JsonLd data={businessGraph()} />
      </body>
    </html>
  );
}
