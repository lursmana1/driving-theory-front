import { describe, expect, it } from "vitest";
import { EXAM_CITIES } from "@/CONSTS/cityRoutes";
import { examCityList, factsYear, firstTryCostGel } from "./drivingLicence";

describe("firstTryCostGel", () => {
  it("adds the first theory exam and the city exam", () => {
    expect(firstTryCostGel({ theoryFirst: 55, cityExit: 90 })).toBe(145);
  });
});

describe("examCityList", () => {
  it("lists every exam city in the page's language", () => {
    const list = examCityList("en");
    expect(list.split(", ")).toHaveLength(EXAM_CITIES.length);
    expect(list.startsWith("Rustavi")).toBe(true);
  });

  it("uses Georgian names on Georgian pages", () => {
    expect(examCityList("ka")).toContain("ქუთაისი");
  });
});

describe("factsYear", () => {
  it("takes the year of the check date", () => {
    expect(factsYear("2026-12-08")).toBe("2026");
  });
});
