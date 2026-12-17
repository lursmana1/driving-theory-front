import type { AdViewProps } from "./adView";
import { AD_BOX_CLASS, AdBrand, AdButtons, AdLabelLine } from "./AdParts";

/**
 * Partner card between content blocks: brand, offer, call and WhatsApp buttons. It sizes itself by its own width (a
 * container query, not the screen): narrow (phones, the plan's sticky side column) = compact type and spacing with one
 * full-width button per row; ≥ 32rem = roomier, buttons side by side and as wide as the longer one (owner 12-17).
 */
export function AdCard({ view }: AdViewProps) {
  return (
    <div className={`@container rounded-card shadow-card ${AD_BOX_CLASS}`}>
      <div className="p-3 @lg:p-5">
        <AdLabelLine view={view} />
        <div className="mt-2 @lg:mt-3">
          <AdBrand view={view} />
        </div>
        <p className="mt-2 font-georgian text-base font-bold leading-snug text-fg @lg:mt-4 @lg:text-lg">
          {view.title}
        </p>
        <p className="mt-1 text-xs leading-snug text-fg-muted @lg:text-sm @lg:leading-relaxed">
          {view.text}
        </p>
        <AdButtons
          view={view}
          className="mt-3 grid gap-2 @lg:mt-4 @lg:w-fit @lg:grid-cols-2"
        />
      </div>
    </div>
  );
}
