"use client";

import { useCallback } from "react";
import { useLocale } from "next-intl";
import { getSubjectName } from "@/CONSTS/subjects";
import type { PlanDay } from "@/lib/types/studyPlan";
import { daySubjects } from "@/utills/helpers/planTopics";
import { formatPlanDayShort } from "./planDates";

/** Short plan date in the page locale ("Thu, 5 Nov"). */
export function usePlanDateFormat() {
  const locale = useLocale();
  return useCallback(
    (day: string) => formatPlanDayShort(day, locale),
    [locale],
  );
}

/** Names of a day's topics (`daySubjects`). */
export function useDayTopics() {
  const locale = useLocale();
  return useCallback(
    (day: Pick<PlanDay, "lessons">) =>
      daySubjects(day).map((id) => getSubjectName(id, locale)),
    [locale],
  );
}
