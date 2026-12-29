import { describe, expect, it } from "vitest";
import { getAppSignGroups } from "./appSigns";
import { getSigns } from "./signs";

const markingName = (number: string) => `marking ${number}`;

describe("getAppSignGroups", () => {
  it.each(["ka", "en", "ru"])("has everything for every sign in %s", (lang) => {
    const signs = getAppSignGroups(lang, markingName).flatMap(
      (group) => group.signs,
    );
    expect(signs).toHaveLength(getSigns(lang).length);
    for (const { name, text, audio } of signs) {
      expect(name).not.toBe("");
      expect(text).toBeTruthy();
      expect(audio).toMatch(new RegExp(`/audio/${lang}/card_\\w+\\.webm$`));
    }
  });

  it("shows different signs of the same group in its row", () => {
    for (const { kind, signs, examples } of getAppSignGroups(
      "ka",
      markingName,
    )) {
      expect(examples).toHaveLength(kind === "marking" ? 3 : 5);
      expect(new Set(examples).size).toBe(examples.length);
      const own = signs.map(({ image }) => image);
      expect(own).toEqual(expect.arrayContaining(examples));
    }
  });
});
