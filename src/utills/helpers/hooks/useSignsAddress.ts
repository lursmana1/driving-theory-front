"use client";

import { useSearchParams } from "next/navigation";
import { readSignsLink, signsQuery } from "@/utills/helpers/signsLink";
import { pageUrl, useAddressEntry } from "./useAddressEntry";

/**
 * What is open on the app's signs screen lives in its address. Each screen over another one is a step of its own for
 * the phone's Back: a sign closes to its group or to the search, those to the list of groups.
 */
export function useSignsAddress() {
  const link = readSignsLink(useSearchParams());
  const { isSearch, groupId, slug } = link;
  const search = useAddressEntry(isSearch);
  const group = useAddressEntry(groupId != null);
  const sign = useAddressEntry(slug != null);

  return {
    link,
    openSearch: () => search.open(pageUrl(signsQuery({ isSearch: true }))),
    closeSearch: () => search.close(pageUrl({})),
    openGroup: (id: number) => group.open(pageUrl(signsQuery({ groupId: id }))),
    closeGroup: () => group.close(pageUrl({})),
    openSign: (id: number, signSlug: string) =>
      sign.open(pageUrl(signsQuery({ isSearch, groupId: id, slug: signSlug }))),
    closeSign: () =>
      sign.close(pageUrl(signsQuery(isSearch ? { isSearch } : { groupId }))),
  };
}
