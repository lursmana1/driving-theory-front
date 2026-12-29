import { useCallback, useEffect, useRef, useState } from "react";
import { takeExam } from "@/api/examAhead";
import type { FetchExamClientResult } from "@/api/examAttempts";
import { useAuth } from "@/contexts/UserContext";

export type ExamChoice = {
  locale: string;
  categoryId: number;
  /** Subject ids with commas; empty = all of them. */
  subjects: string;
};

/** `restarting`: the last exam is still there while the next one loads. */
type ExamLoadStatus = "loading" | "restarting" | "ready";

/** Loads the exam of `/exam`, and the next one on a restart. */
export function useExamLoad({ locale, categoryId, subjects }: ExamChoice) {
  const { user, loading: authLoading } = useAuth();
  const isAuthenticated = !!user;
  const [exam, setExam] = useState<FetchExamClientResult | null>(null);
  const [restarting, setRestarting] = useState(false);
  /** Counts the restarts: the `key` of the exam's component, so that each one starts afresh. */
  const [examKey, setExamKey] = useState(0);

  const latest = useRef<{ current: boolean }>({ current: true });
  // Wait for auth to resolve, otherwise a signed-in user starts an untracked exam.
  const requestKey = authLoading
    ? null
    : `${locale}:${categoryId}:${subjects}:${isAuthenticated}`;
  const [appliedKey, setAppliedKey] = useState<string | null>(null);

  const load = useCallback(() => {
    latest.current.current = true;
    const cancelled = { current: false };
    latest.current = cancelled;
    const result = takeExam({
      lang: locale,
      subjects: subjects || undefined,
      categories: String(categoryId),
      authenticated: isAuthenticated,
    });
    return { cancelled, result };
  }, [locale, categoryId, subjects, isAuthenticated]);

  useEffect(() => {
    if (!requestKey) return;
    const { cancelled, result } = load();
    void result.then((next) => {
      if (cancelled.current) return;
      setExam(next);
      setRestarting(false);
      setAppliedKey(requestKey);
    });
    return () => {
      cancelled.current = true;
    };
  }, [requestKey, load]);

  const restart = useCallback(() => {
    const { cancelled, result } = load();
    setRestarting(true);
    void result.then((next) => {
      if (cancelled.current) return;
      setExam(next);
      setRestarting(false);
      setExamKey((key) => key + 1);
    });
  }, [load]);

  const status = (): ExamLoadStatus => {
    if (restarting) return "restarting";
    return requestKey && appliedKey === requestKey ? "ready" : "loading";
  };

  return { status: status(), exam, examKey, restart };
}

export type ExamLoad = ReturnType<typeof useExamLoad>;
