"use client";

import { useTranslations } from "next-intl";
import { LineIcon } from "@/components/Icon/LineIcon";
import { useUser } from "@/contexts/UserContext";
import { Link } from "@/i18n/navigation";
import { dueMistakes } from "@/utills/helpers/account";
import { APP_PROFILE_HREF } from "@/utills/helpers/appMode";
import { AppAvatar } from "./AppAvatar";

/** The way to the account, the theme and the language. A red dot: there are mistakes to repeat today. */
export function AppProfileButton() {
  const profile = useTranslations("Auth")("profile");
  const mistakes = useTranslations("Trainer")("title");
  const user = useUser();
  const due = dueMistakes(user);

  return (
    <Link
      href={APP_PROFILE_HREF}
      prefetch
      aria-label={due ? `${profile}. ${mistakes}: ${due.dueNow}` : profile}
      className="relative -mr-2 flex h-11 w-11 shrink-0 items-center justify-center text-accent"
    >
      {user ? (
        <AppAvatar user={user} size="small" />
      ) : (
        <LineIcon name="user" className="h-6 w-6" />
      )}
      {due && (
        <span className="absolute top-1 right-1 h-3 w-3 rounded-full border-2 border-canvas bg-danger" />
      )}
    </Link>
  );
}
