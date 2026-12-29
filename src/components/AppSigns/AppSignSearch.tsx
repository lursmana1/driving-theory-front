"use client";

import { useDeferredValue, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { AppScreen, AppScreenTop } from "@/components/AppParts/AppScreen";
import { LineIcon } from "@/components/Icon/LineIcon";
import type { AppSignGroup } from "@/lib/types/signs";
import { useReturnToRow } from "@/utills/helpers/hooks/useReturnToRow";
import { fitsSignSearch, signSearchWords } from "@/utills/helpers/signSearch";
import { AppSignRow } from "./AppSignRow";

type AppSignSearchProps = {
  groups: AppSignGroup[];
  query: string;
  /** The found sign the learner comes back from. */
  lastSlug: string | null;
  onQuery: (query: string) => void;
  onOpenSign: (groupId: number, slug: string) => void;
  onLeave: () => void;
};

/** Signs of all groups by a word of their name. */
export function AppSignSearch({
  groups,
  query,
  lastSlug,
  onQuery,
  onOpenSign,
  onLeave,
}: AppSignSearchProps) {
  const t = useTranslations("SignsPage");
  const listRef = useReturnToRow<HTMLUListElement>(lastSlug);
  const inputRef = useRef<HTMLInputElement>(null);
  // Back from a found sign the keyboard stays down: the results are what the learner wants to see.
  const startsEmpty = useRef(!query);
  useEffect(() => {
    if (startsEmpty.current) inputRef.current?.focus();
  }, []);

  const words = signSearchWords(useDeferredValue(query));
  const found = groups.flatMap(({ id, signs }) =>
    words.length === 0
      ? []
      : signs
          .filter(({ name }) => fitsSignSearch(name, words))
          .map((sign) => ({ groupId: id, sign })),
  );
  const hasNothing = words.length > 0 && found.length === 0;

  return (
    <AppScreen title={t("searchLabel")} fullScreen>
      <AppScreenTop>
        <label className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-control bg-surface-strong px-3">
          <LineIcon name="search" className="h-5 w-5 shrink-0 text-fg-muted" />
          <input
            ref={inputRef}
            type="text"
            enterKeyHint="search"
            autoComplete="off"
            aria-label={t("searchLabel")}
            placeholder={t("searchLabel")}
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-fg-subtle"
          />
        </label>
        <button
          type="button"
          onClick={onLeave}
          aria-label={t("close")}
          className="-mr-3 flex h-11 w-11 shrink-0 items-center justify-center"
        >
          <LineIcon name="x" className="h-5.5 w-5.5" />
        </button>
      </AppScreenTop>
      <div className="flex min-h-0 flex-1 flex-col border-t border-line">
        <p
          role="status"
          className={hasNothing ? "p-4 text-fg-muted" : "sr-only"}
        >
          {hasNothing && t("noResults", { query: query.trim() })}
          {found.length > 0 && t("results", { count: found.length })}
        </p>
        <ul
          ref={listRef}
          className="min-h-0 flex-1 divide-y divide-line overflow-y-auto overscroll-contain pb-safe-bar"
        >
          {found.map(({ groupId, sign }) => (
            <AppSignRow
              key={sign.slug}
              sign={sign}
              note={t(`groups.${groupId}`)}
              onOpen={() => onOpenSign(groupId, sign.slug)}
            />
          ))}
        </ul>
      </div>
    </AppScreen>
  );
}
