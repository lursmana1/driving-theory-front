"use client";

import { useTranslations } from "next-intl";

export default function ExamRestartOverlay() {
  const t = useTranslations("Exam");

  return (
    <div
      className="absolute inset-0 z-100 flex flex-col items-center justify-center bg-surface animate-fade-in"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-accent" />
      <p className="mt-4 font-georgian text-sm text-fg-muted">
        {t("loadingNewQuestions")}
      </p>
    </div>
  );
}
