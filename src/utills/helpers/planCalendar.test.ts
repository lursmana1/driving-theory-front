import { describe, expect, it } from "vitest";
import { planDayReminderIcs } from "./planCalendar";

const ics = planDayReminderIcs({
  studyDay: "2026-12-23",
  title: "prava.ge: day 3, ok",
  description: "Line one\nLine two; more",
  url: "https://prava.ge/plan/day/2",
  minutes: 40,
});

describe("planDayReminderIcs", () => {
  it("is one event with an alert", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1);
    expect(ics).toContain("BEGIN:VALARM");
    expect(ics.endsWith("END:VCALENDAR")).toBe(true);
  });

  it("starts in the evening of the study day and lasts the day's minutes", () => {
    expect(ics).toContain("DTSTART:20261223T150000Z");
    expect(ics).toContain("DTEND:20261223T154000Z");
  });

  it("escapes commas, semicolons and line breaks", () => {
    expect(ics).toContain("SUMMARY:prava.ge: day 3\\, ok");
    expect(ics).toContain("DESCRIPTION:Line one\\nLine two\\; more");
  });

  it("gives the same id for the same day, so a second download replaces the first", () => {
    expect(ics).toContain("UID:plan-2026-12-23@prava.ge");
  });
});
