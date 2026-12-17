import "./planAnalytics"; // declares `window.umami`
import type { AdSlotId } from "@/CONSTS/sponsors";

/** What an ad click opened: the phone dialer, a WhatsApp chat or the advertiser's site. */
export type AdClickTarget = "call" | "whatsapp" | "site";

/** Umami `ad_click` for the partner's monthly report: which page (`slot`) and what was clicked. Never throws. */
export function trackAdClick(slot: AdSlotId, brand: string, to: AdClickTarget) {
  try {
    window.umami?.track("ad_click", { slot, brand, to });
  } catch {
    // Analytics must never break the page.
  }
}
