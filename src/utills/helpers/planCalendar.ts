/** Evening hour (UTC; Tbilisi is UTC+4) of the reminder: after school and work, before bed. */
export const PLAN_REMINDER_UTC_HOUR = 15;

type DayReminder = {
  /** Study day `YYYY-MM-DD` the plan day opens. */
  studyDay: string;
  title: string;
  description: string;
  url: string;
  minutes: number;
};

/** `2026-12-23` + hour → `20261223T150000Z`. */
function icsTime(day: string, hour: number, plusMinutes = 0): string {
  const start = Date.parse(`${day}T00:00:00Z`) + hour * 3_600_000;
  return new Date(start + plusMinutes * 60_000)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

/** Escapes the characters an `.ics` text value reserves. */
function icsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * An iCalendar file with one reminder for a plan day (a calendar app alerts
 * even when the site is closed, on every phone, with no account or push).
 * Folding long lines is skipped on purpose: the texts here are short.
 */
export function planDayReminderIcs({
  studyDay,
  title,
  description,
  url,
  minutes,
}: DayReminder): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//prava.ge//plan//EN",
    "BEGIN:VEVENT",
    `UID:plan-${studyDay}@prava.ge`,
    `DTSTAMP:${icsTime(studyDay, PLAN_REMINDER_UTC_HOUR)}`,
    `DTSTART:${icsTime(studyDay, PLAN_REMINDER_UTC_HOUR)}`,
    `DTEND:${icsTime(studyDay, PLAN_REMINDER_UTC_HOUR, minutes)}`,
    `SUMMARY:${icsText(title)}`,
    `DESCRIPTION:${icsText(description)}`,
    `URL:${url}`,
    "BEGIN:VALARM",
    "TRIGGER:PT0M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsText(title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Saves `text` as a file through a temporary link (the browser's own download, nothing is sent anywhere). */
export function downloadTextFile(name: string, text: string, mime: string) {
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}
