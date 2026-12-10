import { describe, expect, it } from "vitest";
import { EXAM_YARDS } from "@/data/yardExam/yards";
import {
  examYardHref,
  examYardNames,
  getExamYard,
  getYardMap,
  isCompleteYardOrder,
  isYardMapInside,
  yardHasCityRoutes,
} from "./examYards";
import { YARD_MAPS } from "@/data/yardExam/yardMaps";

describe("exam yard data", () => {
  it("lists every element exactly once for each yard", () => {
    for (const yard of EXAM_YARDS) {
      expect(isCompleteYardOrder(yard.order), yard.slug).toBe(true);
    }
  });

  it("has unique slugs", () => {
    const slugs = EXAM_YARDS.map((yard) => yard.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("isCompleteYardOrder", () => {
  it("rejects a missing or repeated element", () => {
    expect(
      isCompleteYardOrder([
        "parallel",
        "zigzag",
        "deadend",
        "garage",
        "figure8",
      ]),
    ).toBe(false);
    expect(
      isCompleteYardOrder([
        "parallel",
        "parallel",
        "deadend",
        "garage",
        "figure8",
        "hill",
      ]),
    ).toBe(false);
  });
});

describe("getExamYard / examYardNames", () => {
  it("finds a yard and declines its Georgian name", () => {
    const gori = getExamYard("gori");
    if (!gori) throw new Error("gori missing");
    expect(examYardNames(gori, "ka")).toEqual({
      city: "გორი",
      cityGen: "გორის",
      cityLoc: "გორში",
    });
    expect(examYardNames(gori, "ru")).toEqual({
      city: "Гори",
      cityGen: "Гори",
      cityLoc: "Гори",
    });
  });

  it("returns null for an unknown slug", () => {
    expect(getExamYard("tbilisi")).toBeNull();
  });
});

describe("links", () => {
  it("builds the page URL", () => {
    expect(examYardHref("batumi")).toBe("/yard-exam/batumi");
  });

  it("knows which yards have city-exam routes", () => {
    expect(yardHasCityRoutes("gori")).toBe(true);
    expect(yardHasCityRoutes("akhalkalaki")).toBe(false);
  });
});

describe("yard plans", () => {
  it("belong to known yards and keep everything inside the plan", () => {
    for (const [slug, map] of Object.entries(YARD_MAPS)) {
      expect(getExamYard(slug), slug).not.toBeNull();
      expect(map && isYardMapInside(map), slug).toBe(true);
    }
  });

  it("exist for every yard", () => {
    for (const yard of EXAM_YARDS) {
      expect(getYardMap(yard.slug), yard.slug).not.toBeNull();
    }
  });

  it("returns null for a yard without a plan", () => {
    expect(getYardMap("no-such-yard")).toBeNull();
  });
});

describe("isYardMapInside", () => {
  it("rejects an element that sticks out of the plan", () => {
    const gori = getYardMap("gori");
    expect(gori).not.toBeNull();
    if (!gori) return;
    const outside = { ...gori.elements.hill, x: gori.width - 10 };
    expect(
      isYardMapInside({
        ...gori,
        elements: { ...gori.elements, hill: outside },
      }),
    ).toBe(false);
  });

  it("rejects a second area of an element that sticks out of the plan", () => {
    const rustavi = getYardMap("rustavi");
    expect(rustavi).not.toBeNull();
    if (!rustavi) return;
    expect(isYardMapInside(rustavi)).toBe(true);
    const outside = { x: rustavi.width - 10, y: 900, w: 90, h: 100 };
    expect(
      isYardMapInside({ ...rustavi, moreAreas: { garage: [outside] } }),
    ).toBe(false);
  });
});
