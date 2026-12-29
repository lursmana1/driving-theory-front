"use client";

import { useLocale } from "next-intl";
import { getPathname, useRouter } from "@/i18n/navigation";
import { stepsBackTo } from "@/utills/helpers/appBack";

/** The browser's list of pages behind and ahead of this one. The app runs in Chrome; TypeScript 5.9 has no types for it. */
type TabHistory = {
  currentEntry: { index: number } | null;
  entries: () => { url: string | null }[];
};

function tabHistory(): { paths: string[]; current: number } {
  const { navigation } = window as Window & { navigation?: TabHistory };
  return {
    paths: (navigation?.entries() ?? []).map(({ url }) =>
      url ? new URL(url).pathname : "",
    ),
    current: navigation?.currentEntry?.index ?? 0,
  };
}

/**
 * ← to one certain screen. When it lies behind this one, the phone goes back to it, over the login in between:
 * the phone's own Back doesn't lead through old screens afterwards.
 */
export function useBackTo(href: string): () => void {
  const router = useRouter();
  const locale = useLocale();
  return () => {
    const { paths, current } = tabHistory();
    const steps = stepsBackTo(paths, current, getPathname({ href, locale }));
    if (steps) window.history.go(-steps);
    else router.replace(href);
  };
}

/** ← to wherever this page was opened from; to `firstHref` when the app started with it. */
export function useStepBack(firstHref: string): () => void {
  const router = useRouter();
  return () => {
    if (tabHistory().current > 0) router.back();
    else router.replace(firstHref);
  };
}
