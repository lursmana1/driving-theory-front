import { describe, expect, it } from "vitest";
import type { Sponsor } from "@/CONSTS/sponsors";
import { adPositions, localizedText, runningSponsor } from "./adSlots";

const text = { ka: "კა", en: "en", ru: "ру" };
const sponsor: Sponsor = {
  brand: "X",
  logo: "car",
  place: text,
  title: text,
  text,
  cta: text,
  href: "#",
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
