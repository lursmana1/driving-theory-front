import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** Sent with every response of this app (the API sets its own with helmet). */
const SECURITY_HEADERS = [
  // always https for a year; browsers ignore it on http://localhost
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  // other sites can't show prava.ge inside a frame
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // browsers must not guess another file type than the one we send
  { key: "X-Content-Type-Options", value: "nosniff" },
  // other sites see only "https://prava.ge/", not the full page address
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // the site never uses these
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // `railpack.json` ships only this folder: the server files and the few packages they use
  output: "standalone",
  productionBrowserSourceMaps: false,
  enablePrerenderSourceMaps: false,

  images: {
    // Vercel (the `dev` preview only; prod runs on Coolify) has used up its free image-optimisation quota and answers
    // 402, so ticket photos broke there. Serve the files as they are on Vercel; prod keeps optimising.
    unoptimized: process.env.VERCEL === "1",
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "prava-ge-assets.s3.eu-north-1.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
  allowedDevOrigins: ["10.0.0.153"],

  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // the service worker must never be served from the HTTP cache, or app updates get stuck
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
        ],
      },
    ];
  },

  experimental: {
    // The server that builds this has 3.8 GB of memory: together these cut the peak from ~2.1 to ~1.4 GB (2026-12-04).
    serverSourceMaps: false,
    turbopackFileSystemCacheForBuild: false,
    cpus: 1,
    optimizePackageImports: [
      "react",
      "react-dom",
      "antd",
      "next-intl",
      "@ant-design/icons",
    ],
  },
};

export default withNextIntl(nextConfig);
