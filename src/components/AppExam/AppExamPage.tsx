"use client";

import { useTranslations } from "next-intl";
import type { FetchExamClientResult } from "@/api/examAttempts";
import {
  AppMessage,
  AppQuestionSkeleton,
} from "@/components/AppParts/AppMessage";
import {
  AppCloseButton,
  AppScreen,
  AppScreenTop,
} from "@/components/AppParts/AppScreen";
import { useRouter } from "@/i18n/navigation";
import { APP_EXAM_HREF } from "@/utills/helpers/appMode";
import type { ExamLoad } from "@/utills/helpers/hooks/exam";
import { AppExam } from "./AppExam";

type AppExamPageProps = { load: ExamLoad };

/** Why a loaded exam can't start. A guest gets too few questions without an error, and such an exam could never end. */
function examProblem({ error, questions, examRules }: FetchExamClientResult) {
  if (error === "load_failed") return "failed";
  return questions.length < examRules.totalQuestions ? "tooFew" : null;
}

/** `/exam` in the installed app: the exam, its shape while it loads, or why there is none. */
export default function AppExamPage({ load }: AppExamPageProps) {
  const t = useTranslations("AppExam");
  const tExam = useTranslations("Exam");
  const tTickets = useTranslations("AppTickets");
  const title = useTranslations("Header")("navExam");
  const router = useRouter();
  const exam = load.status === "ready" ? load.exam : null;
  const problem = exam && examProblem(exam);

  /** Back to where the exam was opened: its start, a day of the plan. A link from outside has nothing before it. */
  const leave = () => {
    if (window.history.length > 1) router.back();
    else router.replace(APP_EXAM_HREF);
  };

  if (exam && !problem) {
    return (
      <AppScreen title={title}>
        <AppExam
          key={load.examKey}
          exam={exam}
          onRestart={load.restart}
          onLeave={leave}
        />
      </AppScreen>
    );
  }
  return (
    <AppScreen title={title}>
      <AppScreenTop>
        <AppCloseButton label={tExam("leaveGo")} onClick={leave} />
      </AppScreenTop>
      {!problem && <AppQuestionSkeleton />}
      {problem === "tooFew" && (
        <AppMessage
          text={tExam("insufficientQuestions")}
          action={{ label: tExam("backToTopics"), onClick: leave }}
        />
      )}
      {problem === "failed" && (
        <AppMessage
          text={t("failedToLoad")}
          action={{ label: tTickets("retry"), onClick: load.restart }}
        />
      )}
    </AppScreen>
  );
}
