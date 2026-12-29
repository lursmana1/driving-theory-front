"use client";

import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ADS_ENABLED } from "@/CONSTS/features";
import { AD_SLOT_VARIANT, type AdVariant } from "@/CONSTS/sponsors";
import {
  callHref,
  localizedText,
  runningSponsor,
  siteDomain,
  slotSponsor,
  sponsorSiteHref,
  whatsAppHref,
  type AdPlace,
} from "@/utills/helpers/adSlots";
import { trackAdClick } from "@/utills/helpers/adAnalytics";
import type { AdView, AdViewProps } from "./adView";
import { AdCard } from "./AdCard";
import { AdRow } from "./AdRow";
import { AdStrip } from "./AdStrip";
import { AdBanner } from "./AdBanner";

/** `city`: the exam city whose school the `city` slot shows (route and yard pages). */
type AdSlotProps = AdPlace & {
  /** Instead of the slot's own look (`AD_SLOT_VARIANT`). */
  variant?: AdVariant;
  className?: string;
};

const AD_VIEWS = {
  card: AdCard,
  strip: AdStrip,
  banner: AdBanner,
  row: AdRow,
} satisfies Record<AdVariant, (props: AdViewProps) => ReactNode>;

/**
 * One sponsor placement (`plans/advertising.md`). Renders nothing when ads are off or the place has no running
 * deal, so callers can place it anywhere ads are allowed. Always labelled.
 */
export function AdSlot({
  slot,
  city,
  variant = AD_SLOT_VARIANT[slot],
  className = "",
}: AdSlotProps) {
  const t = useTranslations("Ads");
  const locale = useLocale();
  const sponsor = ADS_ENABLED
    ? runningSponsor(slotSponsor({ slot, city }))
    : null;

  if (!sponsor) return null;

  // Owner 12-16: „პარტნიორი“ on every slot, a clear enough mark for paid content (plans/advertising-legal.md §5).
  const label = t("partner");
  const view: AdView = {
    label,
    brand: sponsor.brand,
    logo: sponsor.logo,
    place: localizedText(sponsor.place, locale),
    title: localizedText(sponsor.title, locale),
    text: localizedText(sponsor.text, locale),
    call: {
      label: t("call", { phone: sponsor.phone }),
      href: callHref(sponsor.phone),
      onClick: () => trackAdClick(slot, sponsor.brand, "call"),
    },
    whatsapp: sponsor.whatsapp
      ? {
          label: t("whatsapp"),
          href: whatsAppHref(sponsor.whatsapp),
          onClick: () => trackAdClick(slot, sponsor.brand, "whatsapp"),
        }
      : null,
    site: sponsor.website
      ? {
          label: siteDomain(sponsor.website),
          href: sponsorSiteHref(sponsor.website, { slot, city }),
          onClick: () => trackAdClick(slot, sponsor.brand, "site"),
        }
      : null,
  };
  const View = AD_VIEWS[variant];

  return (
    <aside aria-label={label} className={className}>
      <View view={view} />
    </aside>
  );
}
