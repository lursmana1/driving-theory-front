/** Small stroke pictograms for the landing page. They inherit `currentColor`. */
import type { ReactNode } from "react";

export type LandingIconName = "check" | "chevron";

const PATHS: Record<LandingIconName, ReactNode> = {
  check: <path d="M5 12.5l4.2 4.2L19 7" />,
  chevron: <path d="M6 9l6 6 6-6" />,
};

export function LandingIcon({
  name,
  className = "h-5 w-5",
}: {
  name: LandingIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {PATHS[name]}
    </svg>
  );
}
