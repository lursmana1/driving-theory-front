import { describe, expect, it } from "vitest";
import { countTopicQuestions, examHref, toggleTopic } from "./examTopics";

const SUBJECTS = [
  { id: 1, name: "a", questionsCount: 43 },
  { id: 2, name: "b", questionsCount: 7 },
  { id: 5, name: "c", questionsCount: 20 },
];
const ALL = SUBJECTS.map(({ id }) => id);

describe("examHref", () => {
  it("leaves the topics out when all of them are chosen", () => {
    expect(examHref(3, null)).toBe("/exam?category=3");
  });

  it("names the chosen topics", () => {
    const params = new URLSearchParams(examHref(1, [2, 5]).split("?")[1]);
    expect(params.get("subjects")).toBe("2,5");
  });
});

describe("toggleTopic", () => {
  it("takes one topic away from all of them", () => {
    expect(toggleTopic(null, 2, ALL)).toEqual([1, 5]);
  });

  it("keeps the list's order, not the order of the taps", () => {
    expect(toggleTopic([5], 1, ALL)).toEqual([1, 5]);
  });

  it("is `all` again once the last one is back", () => {
    expect(toggleTopic([1, 5], 2, ALL)).toBeNull();
  });

  it("can become empty", () => {
    expect(toggleTopic([2], 2, ALL)).toEqual([]);
  });
});

describe("countTopicQuestions", () => {
  it("counts the chosen topics, or all of them", () => {
    expect(countTopicQuestions([2, 5], SUBJECTS)).toBe(27);
    expect(countTopicQuestions(null, SUBJECTS)).toBe(70);
    expect(countTopicQuestions([], SUBJECTS)).toBe(0);
  });
});
