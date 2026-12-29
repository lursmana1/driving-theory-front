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
 * One plan day's data: the day itself (steps, questions, cards) and the plan
 * preview (all days, for status and dates; it is small and comes first), with
 * lookups by id. Nothing is fetched while there is no plan or the day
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
  const planKey =
    categoryId == null || dayCount == null || !inPlan
      ? null
      : `${categoryId}:${dayCount}`;
  const previewRequest = usePlanRequest(planKey, () =>
    getPlanPreview(categoryId!, { days: dayCount! }),
  );
  const dayRequest = usePlanRequest(
    planKey && `${planKey}:${index}:${locale}`,
    () => getPlanDay(categoryId!, dayCount!, index, locale),
  );
  const session = dayRequest.data;
  const preview = previewRequest.data;
  const { retry: retryPreview } = previewRequest;
  const { retry: retryDay } = dayRequest;
  const retry = useCallback(() => {
    retryPreview();
    retryDay();
  }, [retryPreview, retryDay]);

  // The preview is cached for the study day, the day itself is fetched
  // fresh: if the server's schedule changed in between, their hashes differ.
  // Refetch both once, and record nothing while they disagree.
  const sessionHash = session?.hash;
  const previewHash = preview?.days[index]?.hash;
  const previewStale =
    !!sessionHash && !!previewHash && sessionHash !== previewHash;
  const refreshedStale = useRef(false);
  useEffect(() => {
    if (!previewStale || refreshedStale.current) return;
    refreshedStale.current = true;
    forgetPlanPreview(categoryId!, dayCount!);
    retry();
  }, [previewStale, categoryId, dayCount, retry]);
  const updatedDays = usePlanSync(
    plan,
    session && !previewStale ? preview?.days : undefined,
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
    error: dayRequest.error ?? previewRequest.error,
    retry,
    /** Plan days that started fresh because their content changed. */
    updatedDays,
    cardsByLesson,
    lessonById,
    questionsFor,
    questionsOf,
  };
}
