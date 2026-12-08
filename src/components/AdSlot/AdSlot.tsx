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

type AdSlotProps = {
  slot: AdSlotId;
  className?: string;
};

/** What a card or a strip shows; decided once in `AdSlot`. */
type AdView = {
  label: string;
  brand: string;
  mark: string;
  title: string;
  text: string;
  cta: string;
  link: {
    href: string;
    target: "_blank";
    rel: string;
    onClick: () => void;
  };
};

const BOX = "rounded-card border border-line bg-surface shadow-card";

function AdLabelLine({ label, brand }: Pick<AdView, "label" | "brand">) {
  return (
    <p className="flex items-center justify-between gap-3 text-2xs">
      <span className="whitespace-nowrap font-semibold uppercase tracking-wider text-fg-faint">
        {label}
      </span>
      <span className="truncate text-fg-subtle">{brand}</span>
    </p>
  );
}

/** Logo tile; `size` sets its box and letter size (the banner uses a bigger one). */
function AdMark({
  mark,
  size = "h-12 w-12 text-lg",
}: {
  mark: string;
  size?: string;
}) {
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-control bg-hero font-bold text-on-hero ${size}`}
    >
      {mark}
    </span>
  );
}

function AdCard({ view }: { view: AdView }) {
  return (
    <div className={`min-h-44 p-4 sm:p-5 ${BOX}`}>
      <AdLabelLine label={view.label} brand={view.brand} />
      <div className="mt-3 flex items-start gap-4">
        <AdMark mark={view.mark} />
        <div className="min-w-0 flex-1">
          <p className="font-georgian text-base font-bold leading-snug text-fg">
            {view.title}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-fg-muted">
            {view.text}
          </p>
        </div>
      </div>
      {/* `!`: inside the antd exam result modal its unlayered link reset beats plain utility classes. */}
      <a
        {...view.link}
        className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-accent! px-6 text-sm font-semibold text-on-accent! transition hover:bg-accent-strong!"
      >
        {view.cta}
      </a>
    </div>
  );
}

function AdStrip({ view }: { view: AdView }) {
  return (
    <div className={`min-h-28 p-3 sm:p-4 ${BOX}`}>
      <AdLabelLine label={view.label} brand={view.brand} />
      {/* The link wraps under the text on phones instead of squeezing it. */}
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
        <AdMark mark={view.mark} />
        <div className="min-w-0 flex-1 basis-48">
          <p className="text-sm font-semibold text-fg">{view.title}</p>
          <p className="text-xs text-fg-subtle">{view.text}</p>
        </div>
        <a
          {...view.link}
          className="hit-area ml-auto shrink-0 text-sm font-semibold text-accent! hover:underline"
        >
          {view.cta} →
        </a>
      </div>
    </div>
  );
}

function AdBanner({ view }: { view: AdView }) {
  return (
    <div className="rounded-panel border border-line-strong bg-surface p-5 shadow-raised sm:p-8">
      <AdLabelLine label={view.label} brand={view.brand} />
      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
        <AdMark
          mark={view.mark}
          size="h-16 w-16 text-2xl sm:h-24 sm:w-24 sm:text-4xl"
        />
        <div className="min-w-0 flex-1">
          <p className="font-georgian text-2xl font-bold leading-tight text-fg sm:text-3xl">
            {view.title}
          </p>
          <p className="mt-2 text-base leading-relaxed text-fg-muted">
            {view.text}
          </p>
        </div>
        <a
          {...view.link}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-accent! px-8 text-base font-semibold text-on-accent! transition hover:bg-accent-strong!"
        >
          {view.cta}
        </a>
      </div>
    </div>
  );
}

const AD_VIEWS = {
  card: AdCard,
  strip: AdStrip,
  banner: AdBanner,
} satisfies Record<AdVariant, (props: { view: AdView }) => ReactNode>;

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
    mark: sponsor.mark,
    title: localizedText(sponsor.title, locale),
    text: localizedText(sponsor.text, locale),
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
