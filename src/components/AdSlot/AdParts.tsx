"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import type { AdView } from "./adView";

/** How long the copy button shows its tick. */
const COPIED_MS = 2000;

/** „რეკლამა · სანიმუშო“ on the left, the advertiser's rating on the right. */
export function AdLabelLine({ view }: { view: AdView }) {
  const t = useTranslations("Ads");
  return (
    <div className="flex items-center justify-between gap-3 text-2xs">
      <span className="whitespace-nowrap font-semibold uppercase tracking-wider text-fg-faint">
        {view.label}
      </span>
      {view.rating && (
        <span
          className="inline-flex items-center gap-1 font-semibold text-fg-muted"
          aria-label={t("rating", {
            value: view.rating.value,
            count: view.rating.reviews,
          })}
        >
          <LineIcon name="star" filled className="h-3.5 w-3.5 text-warning" />
          <span aria-hidden>
            {view.rating.value} ({view.rating.reviews})
          </span>
        </span>
      )}
    </div>
  );
}

/** Logo, brand name and where the advertiser works. `large` is the landing banner's size. */
export function AdBrand({
  view,
  large = false,
}: {
  view: AdView;
  large?: boolean;
}) {
  const tile = large ? "h-14 w-14 sm:h-16 sm:w-16" : "h-11 w-11";
  const icon = large ? "h-8 w-8" : "h-6 w-6";
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden
        className={`inline-flex shrink-0 items-center justify-center rounded-control bg-hero text-on-hero ${tile}`}
      >
        <LineIcon name={view.logo} className={icon} />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-fg">{view.brand}</p>
        <p className="flex items-center gap-1 text-xs text-fg-subtle">
          <LineIcon name="mapPin" className="h-3.5 w-3.5" />
          {view.place}
        </p>
      </div>
    </div>
  );
}

/** The prava.ge promo code with a copy button: the advertiser counts the students the code brings. */
export function AdPromo({ promo }: { promo: NonNullable<AdView["promo"]> }) {
  const t = useTranslations("Ads");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), COPIED_MS);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(promo.code);
      setCopied(true);
    } catch {
      // No clipboard (old browser, no permission): the code stays visible to type by hand.
    }
  };

  return (
    <div className="flex min-h-11 items-center gap-2 rounded-control border border-dashed border-accent-muted bg-accent-soft py-1 pl-3 pr-1">
      <LineIcon name="tag" className="h-4 w-4 text-accent" />
      <span className="text-xs text-fg-muted">{t("promo")}</span>
      <span className="font-mono text-sm font-bold tracking-wider text-fg">
        {promo.code}
      </span>
      <span className="rounded-full bg-success-soft px-2 py-0.5 text-xs font-semibold text-success">
        {promo.discount}
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label={t("copyCode", { code: promo.code })}
        className="ml-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control text-accent transition hover:bg-surface"
      >
        <LineIcon name={copied ? "check" : "copy"} className="h-4 w-4" />
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? t("copied") : ""}
      </span>
    </div>
  );
}

/** The advertiser's button. `!`: inside the antd exam result modal its unlayered link reset beats plain utilities. */
export function AdCta({
  view,
  className = "",
}: {
  view: AdView;
  className?: string;
}) {
  return (
    <a
      {...view.link}
      className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-accent! px-6 text-sm font-semibold text-on-accent! transition hover:bg-accent-strong! ${className}`}
    >
      {view.cta}
      <LineIcon name="arrowRight" className="h-4 w-4" />
    </a>
  );
}
