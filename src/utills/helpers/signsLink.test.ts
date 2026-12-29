import { describe, expect, it } from "vitest";
import {
  readSignsLink,
  signsLinkOfPage,
  signsQuery,
  type SignsLink,
} from "./signsLink";

const read = (query: string | Record<string, string>) =>
  readSignsLink(new URLSearchParams(query));

describe("the address of the app's signs", () => {
  it("reads back what it writes", () => {
    const links: SignsLink[] = [
      { isSearch: false, groupId: null, slug: null },
      { isSearch: false, groupId: 101, slug: null },
      { isSearch: false, groupId: 1, slug: "1-4-1--1-4-6" },
      { isSearch: true, groupId: 3, slug: "3-27" },
    ];
    for (const link of links) expect(read(signsQuery(link))).toEqual(link);
  });

  it("shows the list of groups for a group that does not exist", () => {
    const list = { isSearch: false, groupId: null, slug: null };
    expect(read("group=77&sign=1-1")).toEqual(list);
    expect(read("sign=1-1")).toEqual(list);
  });
});

describe("a website link in the app", () => {
  it("leads to the list, the group or the sign", () => {
    expect(signsLinkOfPage("/signs", "")).toEqual({});
    expect(signsLinkOfPage("/signs", "#1-8")).toEqual({
      groupId: 1,
      slug: "1-8",
    });
    expect(signsLinkOfPage("/signs/category/road-markings", "")).toEqual({
      groupId: 101,
      slug: null,
    });
    expect(signsLinkOfPage("/signs/category/prohibitory", "#3-27")).toEqual({
      groupId: 3,
      slug: "3-27",
    });
  });

  it("is not about signs anywhere else", () => {
    expect(signsLinkOfPage("/tickets/1", "")).toBeNull();
    expect(signsLinkOfPage("/app/signs", "")).toBeNull();
  });
});
