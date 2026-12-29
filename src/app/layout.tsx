import ScrollEffects from "@/components/ScrollEffects";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import EasterEggs from "../components/EasterEggs";
import MotionConfigProvider from "../components/MotionConfigProvider";
import ThemeProvider from "../components/ThemeProvider";
import "./globals.css";

// Current Geist from Google Fonts, self-hosted by next/font at build time (no request to Google at runtime).
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  // "optional" never swaps after first paint, so a late font on a slow network cannot shift the hero.
  display: "optional",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "optional",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  applicationName: siteConfig.name,
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: false },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    // Allow full-size image previews and unrestricted snippets in results.
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  // Google Search Console and Bing Webmaster Tools verification.
  // Set NEXT_PUBLIC_GSC_VERIFICATION and NEXT_PUBLIC_BING_VERIFICATION
  // in the environment to publish the corresponding <meta> tags.
  verification: {
    ...(siteConfig.googleSiteVerification
      ? { google: siteConfig.googleSiteVerification }
      : {}),
    ...(siteConfig.bingSiteVerification
      ? { other: { "msvalidate.01": siteConfig.bingSiteVerification } }
      : {}),
  },
  other: {
    preconnect: ["https://vitals.vercel-insights.com", "https://vercel.live"],
  },
  openGraph: {
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    creator: siteConfig.twitterHandle,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <MotionConfigProvider>
            <EasterEggs />
            <ScrollEffects />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-[var(--ink)] text-[var(--bg)] px-3 py-2 rounded"
            >
              Skip to main content
            </a>
            <SiteHeader />
            <main id="main-content" className="band">
              {children}
            </main>
            <SiteFooter />
          </MotionConfigProvider>
        </ThemeProvider>
      </body>
      {siteConfig.googleAnalyticsId && (
        <GoogleAnalytics gaId={siteConfig.googleAnalyticsId} />
      )}
    </html>
  );
}
