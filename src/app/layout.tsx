import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { preconnect } from "react-dom";
import { getLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getMetadataBaseUrl, siteMetadata } from "@/lib/site-metadata";
import { color, darkColor } from "@/styles/tokens";
import { APP_START_SCRIPT } from "@/utills/helpers/appLanguage";
import { NO_TRANSLATE_IN_APP_SCRIPT } from "@/utills/helpers/appMode";
import { THEME_INIT_SCRIPT } from "@/utills/helpers/theme";
import "@/app/globals.css";
import { UMAMI_ORIGIN } from "@/CONSTS/analytics";
import { UmamiScript } from "@/components/analytics/UmamiScript";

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
  const locale = (await getLocale().catch(
    () => routing.defaultLocale,
  )) as string;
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
        {/* A plain script on purpose: next/script waits for Next's own code, and by then Chrome has often
            offered the translation already (7 of 12 loads on a phone). It only has to run on a full page load. */}
        <script
          dangerouslySetInnerHTML={{ __html: NO_TRANSLATE_IN_APP_SCRIPT }}
        />
        <script dangerouslySetInnerHTML={{ __html: APP_START_SCRIPT }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoSansGeorgian.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
        {process.env.NODE_ENV === "production" ? <UmamiScript /> : null}
      </body>
    </html>
  );
}
