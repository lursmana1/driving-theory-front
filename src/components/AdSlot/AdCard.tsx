import type { AdViewProps } from "./adView";
import { AdBrand, AdCta, AdLabelLine, AdPromo } from "./AdParts";

/** Partner card between content blocks: brand, offer, promo code and a button. */
export function AdCard({ view }: AdViewProps) {
  return (
    <div className="min-h-64 rounded-card border border-line bg-surface p-4 shadow-card sm:p-5">
      <AdLabelLine view={view} />
      <div className="mt-3">
        <AdBrand view={view} />
      </div>
      <p className="mt-4 font-georgian text-lg font-bold leading-snug text-fg">
        {view.title}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{view.text}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        {view.promo && (
          <div className="sm:flex-1">
            <AdPromo promo={view.promo} />
          </div>
        )}
        <AdCta view={view} />
      </div>
    </div>
  );
}
