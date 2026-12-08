import { getTranslations } from "next-intl/server";
import { guideButtonClass } from "./classes";

type Props = { href: string; label: string };

/** A button to one of the agency's own pages (booking, cancelling); opens in a new tab and says so to screen readers. */
export default async function AgencyLink({ href, label }: Props) {
  const t = await getTranslations("DrivingLicence");
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={guideButtonClass}
    >
      {label}
      <span className="sr-only"> ({t("opensAgencySite")})</span>
      <span aria-hidden className="ml-1.5">
        ↗
      </span>
    </a>
  );
}
