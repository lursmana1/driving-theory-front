import type { ReactNode } from "react";
import { LineIcon } from "@/components/Icon/LineIcon";
import type { AdView } from "./adView";

/** „პარტნიორი“: a sponsored message is always marked. */
export function AdLabelLine({ view }: { view: AdView }) {
  return <p className="text-xs text-fg-subtle">{view.label}</p>;
}

/** Logo, brand name, city and phone. `large` is the landing banner's size. */
export function AdBrand({
  view,
  large = false,
}: {
  view: AdView;
  large?: boolean;
}) {
  const size = large ? 64 : 44;
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element -- a 12 KB logo; next/image would spend the Vercel image quota for nothing */}
      <img
        src={view.logo}
        alt=""
        width={size}
        height={size}
        // A real circle: the schools' logos are round emblems on a white square.
        className="shrink-0 rounded-full bg-plate"
      />
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-fg">{view.brand}</p>
        <p className="text-xs text-fg-subtle">{view.place}</p>
      </div>
    </div>
  );
}

/** The advertiser's call link, always marked `sponsored`. */
export function AdCallLink({
  view,
  className,
  children,
}: {
  view: AdView;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href={view.call.href}
      rel="sponsored"
      onClick={view.call.onClick}
      className={className}
    >
      {children}
    </a>
  );
}

/** „დარეკვა“ as a 44 px button. `!`: inside the antd exam result modal its unlayered link reset beats plain utilities. */
export function AdCallButton({
  view,
  className = "",
}: {
  view: AdView;
  className?: string;
}) {
  return (
    <AdCallLink
      view={view}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-control bg-accent! px-6 text-sm font-semibold text-on-accent! transition hover:bg-accent-strong! ${className}`}
    >
      <LineIcon name="phone" className="h-4 w-4" />
      {view.call.label}
    </AdCallLink>
  );
}
