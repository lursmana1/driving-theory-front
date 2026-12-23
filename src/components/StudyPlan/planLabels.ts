"use client";

import { useCallback } from "react";
import { useLocale } from "next-intl";
import { getSubjectName } from "@/CONSTS/subjects";
import type { PlanDay } from "@/lib/types/studyPlan";
import { formatPlanDayShort } from "./planDates";

/** Short plan date in the page locale ("Thu, 5 Nov"). */
export function usePlanDateFormat() {
  const locale = useLocale();
  return useCallback(
    (day: string) => formatPlanDayShort(day, locale),
    [locale],
  );
}

/** Distinct subject names of a day, in order (parts of one subject merge). */
export function useDayTopics() {
  const locale = useLocale();
  return useCallback(
    (day: Pick<PlanDay, "lessons">) => [
      ...new Set(day.lessons.map((l) => getSubjectName(l.subjectId, locale))),
    ],
    [locale],
  );
}
