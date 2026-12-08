import { useEffect, useRef } from "react";
import type { AdSlotId } from "@/CONSTS/sponsors";
import { trackAd } from "@/utills/helpers/adAnalytics";

/** Share of the slot that must be on screen to count as seen (the usual ad-view rule). */
const VIEW_THRESHOLD = 0.5;

/** Sends `ad_view` once, the first time half of the returned element is on screen. */
export function useAdView<T extends HTMLElement>(
  slot: AdSlotId,
  brand: string | null,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !brand) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        trackAd("ad_view", slot, brand);
        observer.disconnect();
      },
      { threshold: VIEW_THRESHOLD },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [slot, brand]);

  return ref;
}
