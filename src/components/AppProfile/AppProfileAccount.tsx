"use client";

import { useTranslations } from "next-intl";
import { AppRow } from "@/components/AppParts/AppRow";
import { DEFAULT_CATEGORY_ID } from "@/CONSTS/categories";
import type { User } from "@/lib/auth";
import { dueMistakes, userDisplayName } from "@/utills/helpers/account";
import { useSavedTickets } from "@/utills/helpers/hooks/useSavedTickets";
import { AppAvatar } from "./AppAvatar";
import { AppReadiness } from "./AppReadiness";

/** Who is logged in, how ready they are, and what there is to look at. */
export function AppProfileAccount({ user }: { user: User }) {
  const t = useTranslations("Profile");
  const mistakes = useTranslations("Trainer")("title");
  /** The one category of the whole app. */
  const categoryId =
    useSavedTickets().saved?.filter.categoryId ?? DEFAULT_CATEGORY_ID;
  const due = dueMistakes(user);
  const name = userDisplayName(user);

  return (
    <>
      <section className="flex items-center gap-3.5 px-4 pt-2 pb-4">
        <AppAvatar user={user} size="large" />
        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold">{name}</h2>
          {name !== user.email && (
            <p className="truncate text-sm text-fg-muted">{user.email}</p>
          )}
        </div>
      </section>
      <AppReadiness categoryId={categoryId} />
      <div className="divide-y divide-line border-y border-line">
        <AppRow
          label={mistakes}
          value={due ? String(due.dueNow) : undefined}
          main="label"
          href={`/practice?category=${due?.categoryId ?? categoryId}`}
        />
        <AppRow
          label={t("weakSubjects")}
          main="label"
          href={`/profile?category=${categoryId}#weak`}
        />
        <AppRow label={t("recentTitle")} main="label" href="/profile#exams" />
      </div>
    </>
  );
}
