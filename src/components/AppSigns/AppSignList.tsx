"use client";

import { useTranslations } from "next-intl";
import {
  AppBackButton,
  AppScreen,
  AppScreenTop,
} from "@/components/AppParts/AppScreen";
import type { AppSignGroup, SignKind } from "@/lib/types/signs";
import { useReturnToRow } from "@/utills/helpers/hooks/useReturnToRow";
import { AppMarkingTile, AppSignRow } from "./AppSignRow";

type AppSignListProps = {
  group: AppSignGroup;
  /** The sign the learner comes back from. */
  lastSlug: string | null;
  onOpenSign: (groupId: number, slug: string) => void;
  onLeave: () => void;
};

const LIST_CLASS = {
  sign: "divide-y divide-line",
  marking: "grid grid-cols-2 content-start gap-x-3 gap-y-4 p-4",
} satisfies Record<SignKind, string>;

/** One group over the whole screen: a sign per row, or two markings. Key it by the group. */
export function AppSignList({
  group,
  lastSlug,
  onOpenSign,
  onLeave,
}: AppSignListProps) {
  const t = useTranslations("SignsPage");
  const listRef = useReturnToRow<HTMLUListElement>(lastSlug);
  const { id, kind, signs } = group;
  const title = t(`groups.${id}`);
  const Item = kind === "marking" ? AppMarkingTile : AppSignRow;

  return (
    <AppScreen title={title} fullScreen>
      <AppScreenTop>
        <AppBackButton label={t("browseGroups")} onClick={onLeave} />
        <p
          aria-hidden
          className="-ml-2 line-clamp-2 min-w-0 flex-1 text-body leading-tight font-bold"
        >
          {title}
        </p>
        <p className="shrink-0 font-bold tabular-nums">{signs.length}</p>
      </AppScreenTop>
      <ul
        ref={listRef}
        className={`min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-line pb-safe-bar ${LIST_CLASS[kind]}`}
      >
        {signs.map((sign) => (
          <Item
            key={sign.slug}
            sign={sign}
            onOpen={() => onOpenSign(id, sign.slug)}
          />
        ))}
      </ul>
    </AppScreen>
  );
}
