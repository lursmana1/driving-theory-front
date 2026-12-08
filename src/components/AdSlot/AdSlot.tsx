"use client";

import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ADS_ENABLED } from "@/CONSTS/features";
import {
  AD_SLOT_LABEL,
  AD_SLOT_VARIANT,
  SPONSORS,
  type AdSlotId,
  type AdVariant,
} from "@/CONSTS/sponsors";
import { localizedText, runningSponsor } from "@/utills/helpers/adSlots";
import { trackAd } from "@/utills/helpers/adAnalytics";
import { useAdView } from "@/utills/helpers/hooks/useAdView";
import type { AdView, AdViewProps } from "./adView";
import { AdCard } from "./AdCard";
import { AdStrip } from "./AdStrip";
import { AdBanner } from "./AdBanner";

type AdSlotProps = {
  slot: AdSlotId;
  className?: string;
};

const AD_VIEWS = {
  card: AdCard,
  strip: AdStrip,
  banner: AdBanner,
} satisfies Record<AdVariant, (props: AdViewProps) => ReactNode>;

/**
 * One sponsor placement (`plans/advertising.md`). Renders nothing when ads are off or the slot has no running
 * deal, so callers can place it anywhere ads are allowed. Always labelled; fixed minimum height, so a slot
 * never shifts the page.
 */
export function AdSlot({ slot, className = "" }: AdSlotProps) {
  const t = useTranslations("Ads");
  const locale = useLocale();
  const sponsor = ADS_ENABLED ? runningSponsor(SPONSORS[slot]) : null;
  const ref = useAdView<HTMLElement>(slot, sponsor?.brand ?? null);

  if (!sponsor) return null;

  const label = t(AD_SLOT_LABEL[slot]);
  const view: AdView = {
    label: sponsor.sample ? `${label} · ${t("sample")}` : label,
    brand: sponsor.brand,
    logo: sponsor.logo,
    place: localizedText(sponsor.place, locale),
    rating: sponsor.rating ?? null,
    title: localizedText(sponsor.title, locale),
    text: localizedText(sponsor.text, locale),
    perks: (sponsor.perks ?? []).map((perk) => localizedText(perk, locale)),
    promo: sponsor.promo ?? null,
    cta: localizedText(sponsor.cta, locale),
    link: {
      href: sponsor.href,
      target: "_blank",
      rel: "sponsored noopener",
      onClick: () => trackAd("ad_click", slot, sponsor.brand),
    },
  };
  const View = AD_VIEWS[AD_SLOT_VARIANT[slot]];

  return (
    <aside ref={ref} aria-label={label} className={className}>
      <View view={view} />
    </aside>
  );
}
