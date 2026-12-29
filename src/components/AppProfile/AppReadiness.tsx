"use client";

import { useTranslations } from "next-intl";
import { getReadinessHeadlineKey } from "@/components/Profile/profileUtils";
import { getCategoryById } from "@/CONSTS/categories";
import { useReadiness } from "@/utills/helpers/hooks/useReadiness";

/** How likely the exam is to go well, 0–100, from the exams taken in one category. */
export function AppReadiness({ categoryId }: { categoryId: number }) {
  const t = useTranslations("Profile");
  const readiness = useReadiness(categoryId);

  const renderScore = () => {
    if (readiness === "loading") return null;
    if (readiness === "failed") {
      return <p className="text-sm text-fg-muted">{t("readinessError")}</p>;
    }
    const headline = getReadinessHeadlineKey(readiness);
    if (headline === "readinessLabelNone") {
      return <p className="text-sm text-fg-muted">{t(headline)}</p>;
    }
    return <ReadinessBar score={Math.round(readiness.readinessScore)} />;
  };

  return (
    // The place is kept while it loads.
    <section className="relative min-h-17 px-4 pb-4">
      <h3 className="mb-2 leading-7 font-semibold">
        {t("readinessTitle")}{" "}
        <span className="font-normal text-fg-muted">
          {getCategoryById(categoryId)?.name}
        </span>
      </h3>
      {renderScore()}
    </section>
  );
}

function ReadinessBar({ score }: { score: number }) {
  return (
    <>
      <p className="absolute top-0 right-4 text-2xl leading-7 font-bold tabular-nums">
        {score}
      </p>
      <div
        aria-hidden
        className="h-1.5 overflow-hidden rounded-full bg-surface-strong"
      >
        <div
          className="h-full rounded-full bg-success"
          style={{ width: `${score}%` }}
        />
      </div>
    </>
  );
}
