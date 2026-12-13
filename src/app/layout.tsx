import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { preconnect } from "react-dom";
import { getLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getMetadataBaseUrl, siteMetadata } from "@/lib/site-metadata";
import { color, darkColor } from "@/styles/tokens";
import { THEME_INIT_SCRIPT } from "@/utills/helpers/theme";
import "@/app/globals.css";

/** Our own Umami on the prava.ge server: Umami Cloud's free plan stops counting at 100k events a month. */
const UMAMI_ORIGIN = "https://stats.prava.ge";

/*
 * Fonts live in the repo (src/fonts, OFL; built by subsetting google/fonts' variable fonts to Google's own
 * "latin" + "georgian" ranges plus № and arrows). next/font/google downloaded them from Google on every build,
 * and a bad response failed the whole build at random (deploy f586567, 2026-11-29). Visitors get the same files
 * from prava.ge as before, now 3 files / 109 KB instead of 18 / 254 KB.
 */

// Fallback only (Noto Sans Georgian covers Georgian + Latin): not preloaded, so it is
// downloaded only if a page really needs one of its glyphs.
const geistSans = localFont({
  src: "../fonts/Geist-var.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
  preload: false,
});

// Only small number labels use it: not worth a preload on every first visit.
const geistMono = localFont({
  src: "../fonts/GeistMono-var.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  preload: false,
});

// One variable file for weights 400–700 (Georgian + Latin).
const notoSansGeorgian = localFont({
  src: "../fonts/NotoSansGeorgian-400-700.woff2",
  weight: "400 700",
  variable: "--font-georgian",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getMetadataBaseUrl()),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.shortTitle ?? siteMetadata.name}`,
  },
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  applicationName: siteMetadata.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: color.canvas },
    { media: "(prefers-color-scheme: dark)", color: darkColor.canvas },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = (await getLocale().catch(() => routing.defaultLocale)) as string;
  if (process.env.NODE_ENV === "production") {
    // analytics: open the connection early, the script itself loads when the page is idle
    preconnect(UMAMI_ORIGIN);
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Before the first paint: the saved theme, else the system one (no
            white flash). next/script, not <script>: React doesn't run plain
            script tags on pages it renders on the client (e.g. not-found). */}
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoSansGeorgian.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
        {process.env.NODE_ENV === "production" ? (
          <Script
            src={`${UMAMI_ORIGIN}/script.js`}
            data-website-id="4dd47a7a-3aaf-4d27-91c3-610af014ffc8"
            // count prava.ge only: a local production build (next start on localhost) must not add visits
            data-domains="prava.ge"
            // after the page is idle, so it does not compete with React on slow phones
            strategy="lazyOnload"
          />
        ) : null}
      </body>
    </html>
  );
}
