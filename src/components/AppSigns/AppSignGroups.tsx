"use client";

import { useTranslations } from "next-intl";
import { AppScreen, AppScreenTop } from "@/components/AppParts/AppScreen";
import { LineIcon } from "@/components/Icon/LineIcon";
import HeaderLogo from "@/layoutComponents/Header/HeaderLogo";
import type { AppSignGroup, SignKind } from "@/lib/types/signs";
import { useReturnToRow } from "@/utills/helpers/hooks/useReturnToRow";

type AppSignGroupsProps = {
  groups: AppSignGroup[];
  /** The group the learner comes back from. */
  lastGroupId: number | null;
  onOpenGroup: (groupId: number) => void;
  onSearch: () => void;
};

/** The first thing under „ნიშნები“: every group with some of its signs. */
export function AppSignGroups({
  groups,
  lastGroupId,
  onOpenGroup,
  onSearch,
}: AppSignGroupsProps) {
  const t = useTranslations("SignsPage");
  const title = useTranslations("Header")("navSigns");
  const listRef = useReturnToRow<HTMLUListElement>(
    lastGroupId == null ? null : String(lastGroupId),
  );

  return (
    <AppScreen title={title}>
      <AppScreenTop>
        <HeaderLogo />
        <p aria-hidden className="min-w-0 flex-1 truncate text-lg font-bold">
          {title}
        </p>
        <button
          type="button"
          onClick={onSearch}
          aria-label={t("searchLabel")}
          className="-mr-3 flex h-11 w-11 shrink-0 items-center justify-center text-accent"
        >
          <LineIcon name="search" className="h-6 w-6" />
        </button>
      </AppScreenTop>
      <ul
        ref={listRef}
        className="min-h-0 flex-1 divide-y divide-line overflow-y-auto overscroll-contain border-t border-line"
      >
        {groups.map((group) => (
          <GroupRow
            key={group.id}
            group={group}
            onOpen={() => onOpenGroup(group.id)}
          />
        ))}
      </ul>
    </AppScreen>
  );
}

const EXAMPLE_SIZE = {
  sign: { width: 44, height: 44, className: "h-11 w-11" },
  marking: { width: 96, height: 48, className: "h-12 w-24 rounded-xs" },
} satisfies Record<SignKind, object>;

type GroupRowProps = { group: AppSignGroup; onOpen: () => void };

function GroupRow({ group, onOpen }: GroupRowProps) {
  const t = useTranslations("SignsPage");
  const { id, kind, signs, examples } = group;
  const { className, ...size } = EXAMPLE_SIZE[kind];
  return (
    <li>
      <button
        type="button"
        data-row={id}
        onClick={onOpen}
        className="block w-full px-4 py-3 text-left active:bg-surface-sunken"
      >
        <span className="flex items-center gap-3">
          <span className="min-w-0 flex-1 text-body leading-snug font-semibold">
            {t(`groups.${id}`)}
          </span>
          <span className="shrink-0 text-sm text-fg-muted tabular-nums">
            {signs.length}
          </span>
        </span>
        <span className="mt-2.5 flex max-w-md justify-between">
          {examples.map((image) => (
            // eslint-disable-next-line @next/next/no-img-element -- static sign SVG
            <img
              key={image}
              src={image}
              alt=""
              {...size}
              className={`object-contain ${className}`}
            />
          ))}
        </span>
      </button>
    </li>
  );
}
