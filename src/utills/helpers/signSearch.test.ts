import { describe, expect, it } from "vitest";
import { fitsSignSearch, signSearchWords } from "./signSearch";

const fits = (name: string, query: string) =>
  fitsSignSearch(name, signSearchWords(query));

describe("search by a sign's name", () => {
  it("finds a word in every case of the noun", () => {
    expect(fits("ტრამვაის გაჩერების ადგილი", "გაჩერება")).toBe(true);
    expect(fits("გაჩერება აკრძალულია", " გაჩერება ")).toBe(true);
    expect(fits("დგომა აკრძალულია", "გაჩერება")).toBe(false);
  });

  it("needs every word, in any order, and ignores capital letters", () => {
    expect(fits("No stopping", "STOP no")).toBe(true);
    expect(fits("No stopping", "stop parking")).toBe(false);
  });

  it("fits everything while nothing is typed", () => {
    expect(fits("გაჩერება აკრძალულია", "  ")).toBe(true);
  });
});
