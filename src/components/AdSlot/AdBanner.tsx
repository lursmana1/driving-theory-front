import type { AdViewProps } from "./adView";
import { AD_BOX_CLASS, AdBrand, AdButtons, AdLabelLine } from "./AdParts";

/** The whole-site partner on the landing page: the offer on the left, the call and WhatsApp buttons on the right. */
export function AdBanner({ view }: AdViewProps) {
  return (
    <div
      className={`grid overflow-hidden rounded-panel shadow-raised md:grid-cols-[minmax(0,1fr)_22rem] ${AD_BOX_CLASS}`}
    >
      <div className="p-5 sm:p-8">
        <AdLabelLine view={view} />
        <div className="mt-4">
          <AdBrand view={view} large />
        </div>
        <p className="mt-5 font-georgian text-2xl font-bold leading-tight text-fg sm:text-3xl">
          {view.title}
        </p>
        <p className="mt-2 text-base leading-relaxed text-fg-muted">
          {view.text}
        </p>
      </div>
      <AdButtons
        view={view}
        className="flex flex-col justify-center gap-3 border-t border-accent/40 p-5 sm:p-8 md:border-l md:border-t-0"
      />
    </div>
  );
}
