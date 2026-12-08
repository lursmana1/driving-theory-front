import "./planAnalytics"; // declares `window.umami`
import type { AdSlotId } from "@/CONSTS/sponsors";

/** Ad events for the sponsor's monthly report: a view (half the slot on screen, once per page) and a click. */
export type AdEvent = "ad_view" | "ad_click";

/** Anonymous Umami event of an ad slot. Never throws. */
export function trackAd(event: AdEvent, slot: AdSlotId, brand: string) {
  try {
    window.umami?.track(event, { slot, brand });
  } catch {
    // Analytics must never break the page.
  }
}
