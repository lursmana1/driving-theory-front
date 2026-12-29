import type { MetadataRoute } from "next";
import { siteMetadata } from "@/lib/site-metadata";
import { color } from "@/styles/tokens";
import { APP_HOME_HREF } from "@/utills/helpers/appMode";
import ka from "../../messages/ka.json";

/** Installable app (PWA). The service worker is `public/sw.js`, the icons come from `scripts/icons/build.mjs`. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: ka.Pwa.appName,
    short_name: siteMetadata.shortTitle ?? siteMetadata.name,
    description: siteMetadata.description,
    lang: "ka",
    start_url: APP_HOME_HREF,
    scope: "/",
    display: "standalone",
    // the start screen: the same blue as the icon, so the P stands on one plain colour
    background_color: color.accent,
    theme_color: color.canvas,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon-monochrome-512.png", sizes: "512x512", type: "image/png", purpose: "monochrome" },
    ],
    shortcuts: [
      { name: ka.Header.navTickets, url: "/tickets" },
      { name: ka.Header.navExam, url: "/subjectpicker" },
      { name: ka.Header.navSigns, url: "/signs" },
    ],
  };
}
