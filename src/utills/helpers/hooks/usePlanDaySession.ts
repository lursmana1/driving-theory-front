"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import {
  forgetPlanPreview,
  getPlanDay,
  getPlanPreview,
} from "@/api/studyPlans";
import type {
  LessonCard,
  PlanDayStep,
  PlanLesson,
  SavedStudyPlan,
} from "@/lib/types/studyPlan";
import type { ExamQuestion } from "@/lib/types/exam";
import { usePlanRequest } from "./usePlanRequest";
import { usePlanSync } from "./usePlanSync";

/**
 * One plan day's data for `/plan/day/[index]`: the day itself (steps,
 * questions, cards) and the plan preview (all days, for status and dates),
 * with lookups by id. Nothing is fetched while there is no plan or the day
 * is outside it.
 */
export function usePlanDaySession(
  plan: SavedStudyPlan | null,
  index: number,
  locale: string,
) {
  const categoryId = plan?.categoryId;
  const dayCount = plan?.dayCount;
  const inPlan = dayCount != null && index < dayCount;
  const request = usePlanRequest(
    categoryId == null || dayCount == null || !inPlan
      ? null
      : `${categoryId}:${dayCount}:${index}:${locale}`,
    () =>
      Promise.all([
        getPlanDay(categoryId!, dayCount!, index, locale),
        getPlanPreview(categoryId!, { days: dayCount! }),
      ]),
  );
  const session = request.data?.[0] ?? null;
  const preview = request.data?.[1] ?? null;

  // The preview is cached for the study day, the day itself is fetched
  // fresh: if the server's schedule changed in between, their hashes differ.
  // Refetch both once, and record nothing while they disagree.
  const sessionHash = session?.hash;
  const previewHash = preview?.days[index]?.hash;
  const previewStale =
    !!sessionHash && !!previewHash && sessionHash !== previewHash;
  const refreshedStale = useRef(false);
  const { retry } = request;
  useEffect(() => {
    if (!previewStale || refreshedStale.current) return;
    refreshedStale.current = true;
    forgetPlanPreview(categoryId!, dayCount!);
    retry();
  }, [previewStale, categoryId, dayCount, retry]);
  const updatedDays = usePlanSync(
    plan,
    previewStale ? undefined : preview?.days,
  );

  const questionsById = useMemo(
    () =>
      new Map<string, ExamQuestion>(
        (session?.questions ?? []).map((q) => [String(q.id), q]),
      ),
    [session],
  );
  const cardsByLesson = useMemo(() => {
    const map = new Map<string, LessonCard[]>();
    for (const card of session?.cards ?? []) {
      const list = map.get(card.lessonId);
      if (list) list.push(card);
      else map.set(card.lessonId, [card]);
    }
    return map;
  }, [session]);
  const lessonById = useMemo(
    () =>
      new Map<string, PlanLesson>(
        (session?.lessons ?? []).map((l) => [l.id, l]),
      ),
    [session],
  );
  /** Loaded questions for ids, in order; unknown ids are skipped. */
  const questionsFor = useCallback(
    (ids: readonly number[]) =>
      ids.flatMap((id) => {
        const q = questionsById.get(String(id));
        return q ? [q] : [];
      }),
    [questionsById],
  );
  const questionsOf = useCallback(
    (step: PlanDayStep) => questionsFor(step.questionIds),
    [questionsFor],
  );

  return {
    inPlan,
    session,
    preview,
    error: request.error,
    retry,
    /** Plan days that started fresh because their content changed. */
    updatedDays,
    cardsByLesson,
    lessonById,
    questionsFor,
    questionsOf,
  };
}
