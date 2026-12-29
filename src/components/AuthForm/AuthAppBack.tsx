"use client";

import { useTranslations } from "next-intl";
import { AppBackButton } from "@/components/AppParts/AppScreen";
import { APP_PROFILE_HREF, APP_QUERY } from "@/utills/helpers/appMode";
import { useStepBack } from "@/utills/helpers/hooks/useAppBack";
import { useMediaQuery } from "@/utills/helpers/hooks/useMediaQuery";

/** In the app: ← on the line of the heading (`AUTH_TITLE_CLASS` leaves the room). Not in the website's HTML. */
export function AuthAppBack() {
  const label = useTranslations("Header")("back");
  const isApp = useMediaQuery(APP_QUERY);
  const goBack = useStepBack(APP_PROFILE_HREF);
  if (!isApp) return null;
  return (
    <div className="absolute top-1 left-4">
      <AppBackButton label={label} onClick={goBack} />
    </div>
  );
}
