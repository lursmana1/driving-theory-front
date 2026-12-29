"use client";

import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import { APP_HOME_HREF } from "@/utills/helpers/appMode";
import { useStepBack } from "@/utills/helpers/hooks/useAppBack";

/** In the app, over a page that is still the website's (privacy, mistakes, results): the way back, not the site's header. */
export function AppPageTop() {
  const t = useTranslations("Header");
  const goBack = useStepBack(APP_HOME_HREF);
  return (
    <header className="sticky top-0 z-50 flex h-13 items-center border-b border-line bg-canvas px-4">
      <button
        type="button"
        onClick={goBack}
        className="-ml-1 flex h-11 items-center gap-2 pr-3 font-semibold"
      >
        <LineIcon name="arrowLeft" className="h-5.5 w-5.5" />
        {t("back")}
      </button>
    </header>
  );
}
