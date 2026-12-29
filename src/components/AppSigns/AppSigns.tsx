"use client";

import { useState } from "react";
import type { AppSignGroup } from "@/lib/types/signs";
import { useSignsAddress } from "@/utills/helpers/hooks/useSignsAddress";
import { AppSign } from "./AppSign";
import { AppSignGroups } from "./AppSignGroups";
import { AppSignList } from "./AppSignList";
import { AppSignSearch } from "./AppSignSearch";

type AppSignsProps = { groups: AppSignGroup[] };

/**
 * The app's signs (`/app/signs`): the groups, and over them one group (`?group=`) or the search (`?search=1`), and over
 * those one sign (`?sign=`). The website has a page per group at `/signs`.
 */
export default function AppSigns({ groups }: AppSignsProps) {
  const { link, ...address } = useSignsAddress();
  const [query, setQuery] = useState("");
  /** The rows to return to from a group and from a sign. */
  const [lastGroupId, setLastGroupId] = useState<number | null>(null);
  const [lastSlug, setLastSlug] = useState<string | null>(null);

  const group = groups.find(({ id }) => id === link.groupId);
  const index = group?.signs.findIndex(({ slug }) => slug === link.slug) ?? -1;

  const openGroup = (groupId: number) => {
    setLastGroupId(groupId);
    setLastSlug(null);
    address.openGroup(groupId);
  };
  const openSign = (groupId: number, slug: string) => {
    setLastSlug(slug);
    address.openSign(groupId, slug);
  };
  const openSearch = () => {
    setQuery("");
    setLastSlug(null);
    address.openSearch();
  };

  if (group && index >= 0) {
    return (
      <AppSign
        group={group}
        index={index}
        onOpenSign={openSign}
        onLeave={address.closeSign}
      />
    );
  }
  if (link.isSearch) {
    return (
      <AppSignSearch
        groups={groups}
        query={query}
        lastSlug={lastSlug}
        onQuery={setQuery}
        onOpenSign={openSign}
        onLeave={address.closeSearch}
      />
    );
  }
  if (group) {
    return (
      <AppSignList
        key={group.id}
        group={group}
        lastSlug={lastSlug}
        onOpenSign={openSign}
        onLeave={address.closeGroup}
      />
    );
  }
  return (
    <AppSignGroups
      groups={groups}
      lastGroupId={lastGroupId}
      onOpenGroup={openGroup}
      onSearch={openSearch}
    />
  );
}
