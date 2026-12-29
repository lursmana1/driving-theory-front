import {
  DEFAULT_SIGN_GROUP_ID,
  SIGN_GROUP_SLUGS,
  signGroupIdBySlug,
} from "@/CONSTS/signGroups";

/** What is open on the app's signs screen. Nothing at all: the list of groups. */
export type SignsLink = {
  isSearch: boolean;
  groupId: number | null;
  /** One sign of the group, over it or over the search. */
  slug: string | null;
};

/** The query of the app's signs screen; read back by `readSignsLink`. */
export function signsQuery({
  isSearch,
  groupId,
  slug,
}: Partial<SignsLink>): Record<string, string> {
  return {
    ...(isSearch && { search: "1" }),
    ...(groupId != null && { group: String(groupId) }),
    ...(slug && { sign: slug }),
  };
}

export function readSignsLink(params: Pick<URLSearchParams, "get">): SignsLink {
  const group = params.get("group");
  const isKnown = group != null && group in SIGN_GROUP_SLUGS;
  return {
    isSearch: params.get("search") != null,
    groupId: isKnown ? Number(group) : null,
    slug: isKnown ? params.get("sign") : null,
  };
}

/** The same for the website's `/signs` and `/signs/category/<group>`, both with `#<sign>`; null for other pages. */
export function signsLinkOfPage(
  pathname: string,
  hash: string,
): Partial<SignsLink> | null {
  const page = pathname.match(/^\/signs(?:\/category\/([\w-]+))?$/);
  if (!page) return null;
  const slug = decodeURIComponent(hash.slice(1)) || null;
  if (page[1]) return { groupId: signGroupIdBySlug(page[1]), slug };
  // `/signs` itself is the page of the warning signs, but as a plain link it means „the signs“.
  return slug ? { groupId: DEFAULT_SIGN_GROUP_ID, slug } : {};
}
