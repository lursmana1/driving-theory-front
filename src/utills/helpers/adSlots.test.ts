import { describe, expect, it } from "vitest";
import type { Sponsor } from "@/CONSTS/sponsors";
import {
  adPositions,
  callHref,
  localizedText,
  runningSponsor,
  slotSponsor,
  siteDomain,
  sponsorSiteHref,
  whatsAppHref,
} from "./adSlots";

const text = { ka: "კა", en: "en", ru: "ру" };
const sponsor: Sponsor = {
  brand: "X",
  logo: "/images/sponsors/x.jpg",
  place: text,
  phone: "599 40 18 51",
  title: text,
  text,
  from: "2026-12-01",
  to: "2026-12-31",
};

describe("runningSponsor", () => {
  it("shows the sponsor on the first and last day of the deal", () => {
    expect(runningSponsor(sponsor, new Date("2026-12-01T10:00:00Z"))).toBe(
      sponsor,
    );
    expect(runningSponsor(sponsor, new Date("2026-12-31T10:00:00Z"))).toBe(
      sponsor,
    );
  });

  it("hides it before and after the deal, and when the slot is empty", () => {
    expect(
      runningSponsor(sponsor, new Date("2026-11-30T10:00:00Z")),
    ).toBeNull();
    expect(
      runningSponsor(sponsor, new Date("2027-01-01T10:00:00Z")),
    ).toBeNull();
    expect(runningSponsor(undefined)).toBeNull();
  });

  it("runs without end when there are no dates", () => {
    const open = { ...sponsor, from: undefined, to: undefined };
    expect(runningSponsor(open, new Date("2030-01-01"))).toBe(open);
  });
});

describe("slotSponsor", () => {
  const other = { ...sponsor, brand: "Y" };
  const sponsors = { tickets: sponsor };
  const citySponsors = { gori: other };

  it("takes a site-wide slot's sponsor and a city slot's sponsor for that city", () => {
    expect(slotSponsor({ slot: "tickets" }, sponsors, citySponsors)).toBe(
      sponsor,
    );
    expect(
      slotSponsor({ slot: "city", city: "gori" }, sponsors, citySponsors),
    ).toBe(other);
  });

  it("leaves a city without a deal, or a city slot without a city, empty", () => {
    expect(
      slotSponsor({ slot: "city", city: "rustavi" }, sponsors, citySponsors),
    ).toBeUndefined();
    expect(
      slotSponsor({ slot: "city" }, sponsors, citySponsors),
    ).toBeUndefined();
    expect(
      slotSponsor({ slot: "plan" }, sponsors, citySponsors),
    ).toBeUndefined();
  });
});

describe("callHref", () => {
  it("dials the local number with Georgia's code, spaces dropped", () => {
    expect(callHref("599 40 18 51")).toBe("tel:+995599401851");
  });
});

describe("whatsAppHref", () => {
  it("opens a chat with the number in international digits", () => {
    expect(whatsAppHref("599 40 18 51")).toBe("https://wa.me/995599401851");
  });
});

describe("adPositions", () => {
  it("places a card after every n-th ticket, at most twice", () => {
    expect(adPositions(10, 4, 2)).toEqual([3, 7]);
    expect(adPositions(10, 5, 2)).toEqual([4]);
    expect(adPositions(30, 5, 2)).toEqual([4, 9]);
  });

  it("never places one after the last ticket or on a short page", () => {
    expect(adPositions(5, 5, 2)).toEqual([]);
    expect(adPositions(3, 5, 2)).toEqual([]);
    expect(adPositions(1, 5, 2)).toEqual([]);
  });
});

describe("localizedText", () => {
  it("picks the page language, Georgian for an unknown one", () => {
    expect(localizedText(text, "ru")).toBe("ру");
    expect(localizedText(text, "de")).toBe("კა");
  });
});

describe("siteDomain", () => {
  it("shows the host without www, path or query", () => {
    expect(siteDomain("https://avtoskolarbola.ge")).toBe("avtoskolarbola.ge");
    expect(siteDomain("https://www.school.ge/prices?lang=ka")).toBe(
      "school.ge",
    );
  });
});

describe("sponsorSiteHref", () => {
  it("tags the link with prava.ge as the source and the slot as the content", () => {
    const url = new URL(
      sponsorSiteHref("https://school.ge/prices", { slot: "tickets" }),
    );
    expect(url.origin + url.pathname).toBe("https://school.ge/prices");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      utm_source: "prava.ge",
      utm_medium: "referral",
      utm_campaign: "partner",
      utm_content: "tickets",
    });
  });

  it("names the city in the content of the city slot", () => {
    const url = new URL(
      sponsorSiteHref("https://school.ge", { slot: "city", city: "gori" }),
    );
    expect(url.searchParams.get("utm_content")).toBe("city-gori");
  });

  it("keeps the site's own query and replaces old UTM tags", () => {
    const url = new URL(
      sponsorSiteHref("https://school.ge/?lang=ka&utm_source=old", {
        slot: "plan",
      }),
    );
    expect(url.searchParams.get("lang")).toBe("ka");
    expect(url.searchParams.getAll("utm_source")).toEqual(["prava.ge"]);
  });
});
