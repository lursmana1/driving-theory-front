"use client";

import { useTranslations } from "next-intl";
import { AppRow } from "@/components/AppParts/AppRow";
import {
  AppBackButton,
  AppScreen,
  AppScreenTop,
} from "@/components/AppParts/AppScreen";
import { useAuth } from "@/contexts/UserContext";
import { APP_HOME_HREF } from "@/utills/helpers/appMode";
import { useBackTo } from "@/utills/helpers/hooks/useAppBack";
import { AppProfileAccount } from "./AppProfileAccount";
import { AppProfileGuest } from "./AppProfileGuest";
import { AppProfileLogout } from "./AppProfileLogout";
import { AppSettings } from "./AppSettings";

type AppProfileProps = {
  /** Its texts stay on the server. */
  privacyLabel: string;
};

/** The app's profile (`/app/profile`): the account, the theme, the language. The website's is at `/profile`. */
export default function AppProfile({ privacyLabel }: AppProfileProps) {
  const title = useTranslations("Auth")("profile");
  const home = useTranslations("Header")("navHome");
  const goHome = useBackTo(APP_HOME_HREF);
  const { user, loading } = useAuth();

  const renderAccount = () => {
    if (user) return <AppProfileAccount user={user} />;
    // The place is kept, so that the settings don't jump under the finger.
    if (loading) return <div className="min-h-46 bg-surface-muted" />;
    return <AppProfileGuest />;
  };

  return (
    <AppScreen title={title} fullScreen>
      <AppScreenTop>
        <AppBackButton label={home} onClick={goHome} />
        <p aria-hidden className="-ml-2 text-lg font-bold">
          {title}
        </p>
      </AppScreenTop>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-safe-bar">
        {renderAccount()}
        <AppSettings />
        <div className="divide-y divide-line border-t border-line">
          <AppRow label={privacyLabel} href="/privacy" />
          {user && <AppProfileLogout />}
        </div>
      </div>
    </AppScreen>
  );
}
