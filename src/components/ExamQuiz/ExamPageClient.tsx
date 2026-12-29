"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { APP_QUERY } from "@/utills/helpers/appMode";
import { useExamLoad, type ExamChoice } from "@/utills/helpers/hooks/exam";
import { useMediaQuery } from "@/utills/helpers/hooks/useMediaQuery";
import ExamQuiz from "./Quiz";
import ExamRestartOverlay from "./ExamRestartOverlay";

/** The installed app's look of the same exam; the website never downloads it. */
const AppExamPage = dynamic(() => import("@/components/AppExam/AppExamPage"));

export default function ExamPageClient(choice: ExamChoice) {
  const t = useTranslations("Exam");
  const isApp = useMediaQuery(APP_QUERY);
  const load = useExamLoad(choice);
  const { status, exam, examKey, restart } = load;

  if (isApp) return <AppExamPage load={load} />;

  if (status === "loading") {
    return (
      <div className="bg-stage min-h-dvh flex items-center justify-center">
        <div className="flex flex-col items-center text-stage-fg">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-stage-fg/30 border-t-stage-fg" />
          <p className="mt-4 font-georgian text-sm text-stage-fg/90">{t("loading")}</p>
        </div>
      </div>
    );
  }

  if (exam?.error === "insufficient_questions") {
    return (
      <div className="bg-stage min-h-dvh flex items-center justify-center">
        <div className="text-stage-fg text-center max-w-md px-4">
          <p className="text-lg mb-4 font-georgian">
            {t("insufficientQuestions")}
          </p>
          <Link href="/subjectpicker" className="text-stage-highlight hover:underline">
            {t("backToTopics")}
          </Link>
        </div>
      </div>
    );
  }

  if (!exam?.questions.length) {
    return (
      <div className="bg-stage min-h-dvh flex items-center justify-center">
        <div className="text-stage-fg text-center">
          <p className="text-lg mb-4">{t("questionsNotFound")}</p>
          <Link href="/subjectpicker" className="text-stage-highlight hover:underline">
            {t("backToTopics")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    // Exactly one screen tall: the header and the question numbers stay, the question scrolls.
    <div className="bg-stage h-dvh flex flex-col relative">
      {status === "restarting" && <ExamRestartOverlay />}
      <div className="mx-auto flex min-h-0 w-full max-w-page flex-1 flex-col sm:px-8 lg:px-10">
        <ExamQuiz
          key={examKey}
          questions={exam.questions}
          attemptId={exam.attemptId}
          endDate={exam.endDate}
          createdAt={exam.createdAt}
          examRules={exam.examRules}
          onRestart={restart}
        />
      </div>
    </div>
  );
}
