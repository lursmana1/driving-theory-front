import type { AdViewProps } from "./adView";
import { AD_BOX_CLASS, AdBrand, AdButtons, AdLabelLine } from "./AdParts";

/** Partner card between content blocks: brand, offer, call and WhatsApp buttons. */
export function AdCard({ view }: AdViewProps) {
  return (
    <div
      className={`@container rounded-card p-4 shadow-card sm:p-5 ${AD_BOX_CLASS}`}
    >
      <AdLabelLine view={view} />
      <div className="mt-3">
        <AdBrand view={view} />
      </div>
      <p className="mt-4 font-georgian text-lg font-bold leading-snug text-fg">
        {view.title}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{view.text}</p>
      {/*
        A narrow card (phones, the plan's side column): one full-width button per row. A card with room for both
        (≥ 32rem, a container query on the card, not the screen): side by side, both as wide as the longer one (owner 12-17).
      */}
      <AdButtons
        view={view}
        className="mt-4 grid gap-2 @lg:w-fit @lg:grid-cols-2"
      />
    </div>
  );
}
