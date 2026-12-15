import type { ReactNode } from "react";
import { LANDING } from "@/CONSTS/landing";

type Props = {
  /** id of the h2, referenced by the section's aria-labelledby */
  id: string;
  title: string;
  subtitle?: string;
  /** optional link or button: under the text, or at the right end of a full-width header */
  action?: ReactNode;
  wide?: boolean;
};

/** h2 + subtitle used at the top (or on the left) of every landing section. */
export function LandingSectionHeader({
  id,
  title,
  subtitle,
  action,
  wide = false,
}: Props) {
  return (
    <div
      className={
        wide ? "md:flex md:items-end md:justify-between md:gap-10" : ""
      }
    >
      <div className="max-w-2xl">
        <h2 id={id} className={LANDING.headingSection}>
          {title}
        </h2>
        {subtitle ? <p className={`mt-3 ${LANDING.body}`}>{subtitle}</p> : null}
      </div>
      {action ? (
        <div className={`mt-5 shrink-0 ${wide ? "md:mt-0" : ""}`}>{action}</div>
      ) : null}
    </div>
  );
}
