import type { AdViewProps } from "./adView";
import { AdBrand, AdCallButton, AdLabelLine } from "./AdParts";

/** The whole-site partner on the landing page: the offer on the left, the call button on the right. */
export function AdBanner({ view }: AdViewProps) {
  return (
    <div className="grid overflow-hidden rounded-panel border border-line-strong bg-surface shadow-raised md:grid-cols-[minmax(0,1fr)_22rem]">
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
      <div className="flex flex-col justify-center border-t border-line bg-surface-muted p-5 sm:p-8 md:border-l md:border-t-0">
        <AdCallButton view={view} className="w-full" />
      </div>
    </div>
  );
}
