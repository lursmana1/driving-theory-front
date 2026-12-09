/*
 * Facts for the "how to get a driving licence" guide (`/driving-licence`, `/driving-licence/registration`).
 * Every number here is copied from the Public Service Agency's pages in `LICENCE_SOURCES`, read on
 * `LICENCE_FACTS_CHECKED`. Re-check them every 1–2 months: the agency changes fees and rules without notice.
 * The texts in `messages/*.json` (`DrivingLicence`) take the numbers from here, never write their own.
 */

export const DRIVING_LICENCE_HREF = "/driving-licence";
export const LICENCE_REGISTRATION_HREF = "/driving-licence/registration";

/** The day the facts below were last compared with sa.gov.ge (shown on the pages as "checked on"). */
export const LICENCE_FACTS_CHECKED = "2026-12-08";

export const LICENCE_SOURCES = {
  categoryB: "https://www.sa.gov.ge/p/b1,b",
  age: "https://www.sa.gov.ge/p/driver-license/age",
  theoryBooking: "https://www.sa.gov.ge/p/teoriajavshani",
  cityBooking: "https://www.sa.gov.ge/p/praqtikajavshani",
} as const;

/** The agency's own booking site; the guide links straight to it. */
export const EXAM_BOOKING_URLS = {
  theory: "https://exam-booking.sa.gov.ge/theory-exam",
  city: "https://exam-booking.sa.gov.ge/practical-exam",
  cancel: "https://exam-booking.sa.gov.ge/cancel-exam",
} as const;

export const AGENCY_HOTLINE = "1272";
export const AGENCY_PHONE_ABROAD = "+995 32 2 41 91 91";

/** Category B / B1 fees for an adult, in lari (sa.gov.ge/p/b1,b). */
export const LICENCE_FEES_GEL = {
  licenceProduction: 15,
  theoryExit: 40,
  theoryFirst: 55,
  theoryRetake: 40,
  cityExit: 90,
  expressOneDay: 50,
  expressTwoDays: 40,
} as const;

/** Time limits of the exam stages and bookings (sa.gov.ge/p/b1,b and the two booking-rules pages). */
export const LICENCE_DEADLINES = {
  yardAfterTheoryDays: 30,
  yardFreeRetakeEveryDays: 7,
  cityAfterYardDays: 365,
  cityFirstAfterYardDays: 15,
  cityRetakeEveryDays: 30,
  freeCancelHours: 72,
  theoryArriveMinutes: 10,
  cityArriveMinutes: 15,
  theoryNoShowWaitDays: 7,
  cityNoShowRebookDays: 30,
  cityNoShowBanDays: 90,
  licenceReadyWorkdays: 5,
} as const;

/** Yard exam score (sa.gov.ge/p/b1,b): you start with these points and fail above `maxPenalty` penalty points. */
export const YARD_EXAM_SCORE = { start: 100, maxPenalty: 39 } as const;

/**
 * How the yard exam works in practice (checked 2026-12-08; not written on the agency's pages): no booking, you queue at
 * an exam centre after passing theory. One try a week is free, extra tries are paid, and the free day allows one more
 * try than other days.
 */
export const YARD_EXAM_PRACTICE = {
  extraTryGel: 40,
  maxTriesOnFreeDay: 2,
  maxTriesOtherDays: 1,
} as const;

/** The unscheduled city exam, held on Saturdays (checked 2026-12-08; not written on the agency's pages). */
export const CITY_EXAM_UNSCHEDULED_GEL = 250;

/** Minimum age per category (sa.gov.ge/p/driver-license/age), in the agency's order. */
export const LICENCE_MIN_AGES = [
  { category: "AM", age: 16 },
  { category: "A1", age: 17 },
  { category: "A2", age: 18 },
  { category: "A", age: 24 },
  { category: "B1", age: 16 },
  { category: "B", age: 17 },
  { category: "BE", age: 18 },
  { category: "C1", age: 18 },
  { category: "C1E", age: 18 },
  { category: "C", age: 21 },
  { category: "CE", age: 21 },
  { category: "D1", age: 21 },
  { category: "D1E", age: 21 },
  { category: "D", age: 24 },
  { category: "DE", age: 24 },
  { category: "T", age: 17 },
  { category: "S", age: 18 },
] as const;

/** Category A at 21 instead of 24 when A2 has been held for at least this many years. */
export const CATEGORY_A_WITH_A2_AGE = 21;
export const CATEGORY_A_WITH_A2_YEARS = 2;
