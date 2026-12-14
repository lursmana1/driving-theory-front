"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  fetchExamClient,
  type FetchExamClientResult,
} from "@/api/examAttempts";
import type { CategoryExamRules } from "@/CONSTS/categories";
import type { ExamQuestion } from "@/lib/types/exam";
import { useAuth } from "@/contexts/UserContext";
import ExamQuiz from "./Quiz";
import ExamRestartOverlay from "./ExamRestartOverlay";

type ExamPageClientProps = {
  locale: string;
  categoryId: number;
  subjects: string;
};

type ExamLoadState = {
  restarting: boolean;
  questions: ExamQuestion[];
  attemptId: number | null;
  endDate: string | null;
  createdAt: string | null;
  examRules: CategoryExamRules | null;
  error?: FetchExamClientResult["error"];
  examKey: number;
};

export default function ExamPageClient({
  locale,
  categoryId,
  subjects,
}: ExamPageClientProps) {
  const { user, loading: authLoading } = useAuth();
  const t = useTranslations("Exam");
  const isAuthenticated = !!user;
  const [state, setState] = useState<ExamLoadState>({
    restarting: false,
    questions: [],
    attemptId: null,
    endDate: null,
    createdAt: null,
    examRules: null,
    examKey: 0,
  });

  const latest = useRef<{ current: boolean }>({ current: true });
  const requestKey = authLoading
    ? null
    : `${locale}:${categoryId}:${subjects}:${isAuthenticated}`;
  const [appliedKey, setAppliedKey] = useState<string | null>(null);
  const loading = requestKey == null || appliedKey !== requestKey;

  const beginRequest = useCallback(() => {
    latest.current.current = true;
    const cancelled = { current: false };
    latest.current = cancelled;
    return cancelled;
  }, []);

  // Wait for auth to resolve, otherwise a signed-in user starts an untracked exam.
  useEffect(() => {
    if (!requestKey) return;

    const cancelled = beginRequest();
    const key = requestKey;

    void (async () => {
      const result = await fetchExamClient({
        lang: locale,
        subjects: subjects || undefined,
        categories: String(categoryId),
        authenticated: isAuthenticated,
      });
      if (cancelled.current) return;

      setState((prev) => ({
        restarting: false,
        questions: result.questions,
        attemptId: result.attemptId,
        endDate: result.endDate,
        createdAt: result.createdAt,
        examRules: result.examRules,
        error: result.error,
        examKey: prev.examKey,
      }));
      setAppliedKey(key);
    })();

    return () => {
      cancelled.current = true;
    };
  }, [
    requestKey,
    beginRequest,
    locale,
    categoryId,
    subjects,
    isAuthenticated,
  ]);

  const onRestart = useCallback(() => {
    const cancelled = beginRequest();
    setState((prev) => ({ ...prev, restarting: true, error: undefined }));

    void (async () => {
      const result = await fetchExamClient({
        lang: locale,
        subjects: subjects || undefined,
        categories: String(categoryId),
        authenticated: isAuthenticated,
      });
      if (cancelled.current) return;

      setState((prev) => ({
        restarting: false,
        questions: result.questions,
        attemptId: result.attemptId,
        endDate: result.endDate,
        createdAt: result.createdAt,
        examRules: result.examRules,
        error: result.error,
        examKey: prev.examKey + 1,
      }));
    })();
  }, [beginRequest, locale, categoryId, subjects, isAuthenticated]);

  if (loading && !state.restarting) {
    return (
      <ExamMessage>
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-line border-t-accent" />
        <p className="mt-4 text-sm text-fg-muted">{t("loading")}</p>
      </ExamMessage>
    );
  }

  if (!state.questions.length || !state.examRules) {
    return (
      <ExamMessage>
        <p className="mb-4 max-w-md text-lg">
          {state.error === "insufficient_questions"
            ? t("insufficientQuestions")
            : t("questionsNotFound")}
        </p>
        <Link href="/subjectpicker" className="text-accent hover:underline">
          {t("backToTopics")}
        </Link>
      </ExamMessage>
    );
  }

  return (
    // Exactly one screen tall: the bars stay, the question scrolls.
    <div className="relative flex h-dvh flex-col bg-surface">
      {state.restarting && <ExamRestartOverlay />}
      <ExamQuiz
        key={state.examKey}
        questions={state.questions}
        attemptId={state.attemptId}
        endDate={state.endDate}
        createdAt={state.createdAt}
        examRules={state.examRules}
        onRestart={onRestart}
      />
    </div>
  );
}

/** A whole-page message: loading, or why there is no exam. */
function ExamMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-surface px-4 text-center font-georgian text-fg">
      <div>{children}</div>
    </div>
  );
}
