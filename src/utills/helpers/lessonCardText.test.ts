import { describe, expect, it } from "vitest";
import { lessonCardContent } from "./lessonCardText";

const ka = {
  title: "სასწავლო სვლა",
  body: "სასწავლო სვლა აკრძალულია.",
  tutor: "მოკლე ტექსტი.",
  audio: "https://x/ka.webm",
};

describe("lessonCardContent", () => {
  it("keeps Georgian cards as they are", () => {
    expect(lessonCardContent(ka, "ka")).toEqual({
      text: ka.tutor,
      audio: ka.audio,
    });
  });

  it("keeps an untranslated card (all Georgian) on en pages", () => {
    expect(lessonCardContent(ka, "en")).toEqual({
      text: ka.tutor,
      audio: ka.audio,
    });
  });

  it("uses the English body, without Georgian audio, when only the tutor fell back", () => {
    const card = { ...ka, title: "Learner driving", body: "It is banned." };
    expect(lessonCardContent(card, "en")).toEqual({
      text: "It is banned.",
      audio: null,
    });
  });

  it("uses an own-language tutor text and its audio", () => {
    const card = {
      title: "Учебная езда",
      body: "Запрещена.",
      tutor: "Коротко.",
      audio: null,
    };
    expect(lessonCardContent(card, "ru")).toEqual({
      text: "Коротко.",
      audio: null,
    });
  });

  it("falls back to the body when there is no tutor text", () => {
    expect(lessonCardContent({ ...ka, tutor: null }, "ka").text).toBe(ka.body);
  });
});
