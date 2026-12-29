"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useAuth } from "@/contexts/UserContext";
import { getPathname } from "@/i18n/navigation";
import { APP_HOME_HREF } from "@/utills/helpers/appMode";

/** Ends on the first screen, loaded anew: nothing of this learner stays in memory. */
export function AppProfileLogout() {
  const t = useTranslations("Auth");
  const label = useTranslations("Profile")("logout");
  const locale = useLocale();
  const { logout } = useAuth();
  const [isLeaving, setIsLeaving] = useState(false);

  const leave = async () => {
    setIsLeaving(true);
    await logout();
    window.location.replace(getPathname({ href: APP_HOME_HREF, locale }));
  };

  return (
    <button
      type="button"
      onClick={leave}
      disabled={isLeaving}
      className="flex min-h-13 w-full items-center px-4 text-left text-body text-fg-muted active:bg-surface-sunken"
    >
      {isLeaving ? t("loggingOut") : label}
    </button>
  );
}
