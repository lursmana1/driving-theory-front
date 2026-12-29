"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { AppCloseButton, AppScreenTop } from "@/components/AppParts/AppScreen";
import { Link } from "@/i18n/navigation";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { examVerdict, type ExamVerdict } from "@/utills/helpers/examVerdict";
import {
  formatExamDuration,
  resolveExamDurationSeconds,
} from "@/utills/helpers/formatExamDuration";
import type { ExamSession } from "@/utills/helpers/hooks/exam";
import { AppExamNumbers } from "./AppExamNumbers";

const TONE = {
  passed: "bg-hero-done",
  tooManyMistakes: "bg-hero-failed",
  timeOver: "bg-hero-failed",
} satisfies Record<ExamVerdict, string>;

type AppExamResultProps = {
  session: ExamSession;
  /** Not signed in: the attempt is not kept anywhere. */
  isGuest: boolean;
  /** Opens a mistake by its place in `wrongQuestions`. */
  onReview: (mistake: number) => void;
  onLeave: () => void;
};

/** Over the last question, a moment after its answer has changed colour: passed or not, every answer, what next. */
export function AppExamResult({
  session,
  isGuest,
  onReview,
  onLeave,
}: AppExamResultProps) {
  const t = useTranslations("AppExam");
  const tExam = useTranslations("Exam");
  const tAuth = useTranslations("Auth");
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titleRef.current?.focus({ preventScroll: true }), []);

  const { score, mistake, examRules, wrongQuestions, numberStates } = session;
  const verdict = examVerdict({ score, mistake }, examRules);
  const seconds = resolveExamDurationSeconds(
    session.elapsedSeconds,
    session.finishResult?.durationSeconds,
  );

  const total = `/ ${examRules.totalQuestions}`;
  const time = tExam("examDuration", { time: formatExamDuration(seconds) });
  const headline = {
    passed: { number: score, unit: total, note: time },
    tooManyMistakes: {
      number: mistake,
      unit: t("mistakesMade", { count: mistake }),
      note: `${t("allowed", { count: examRules.maxMistakes })} · ${time}`,
    },
    timeOver: { number: score, unit: total, note: t("timeOver") },
  }[verdict];

  const hasMistakes = wrongQuestions.length > 0;
  const reviewLabel = session.reviewReady
    ? tExam("reviewMistakes", { count: wrongQuestions.length })
    : tExam("loading");
  const restartLook = hasMistakes
    ? "rounded-control bg-surface-strong font-semibold text-fg"
    : examCtaPillBase;

  /** A tap on a red number opens that mistake. */
  const openMistake = (index: number) => {
    const id = String(session.safeQuestions[index].id);
    onReview(
      wrongQuestions.findIndex(({ question }) => String(question.id) === id),
    );
  };

  return (
    <div className="absolute inset-0 flex animate-app-page flex-col bg-canvas [animation-delay:700ms] [animation-fill-mode:both]">
      <div className={`shrink-0 pb-5 text-on-hero ${TONE[verdict]}`}>
        <AppScreenTop>
          <AppCloseButton label={tExam("leaveGo")} onClick={onLeave} />
        </AppScreenTop>
        <div className="px-4">
          <p className="text-3xl font-semibold tabular-nums">
            <span className="text-6xl leading-none font-bold">
              {headline.number}
            </span>{" "}
            {headline.unit}
          </p>
          <h2
            ref={titleRef}
            tabIndex={-1}
            className="mt-2 text-xl font-bold outline-none"
          >
            {t(verdict === "passed" ? "passed" : "failed")}
          </h2>
          <p className="mt-1 text-sm tabular-nums">{headline.note}</p>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5">
        <AppExamNumbers
          states={numberStates}
          canOpen={(state) => state === "wrong" && session.reviewReady}
          onOpen={openMistake}
        />
      </div>

      <div className="flex shrink-0 flex-col gap-2 px-4 pt-2 pb-safe-bar">
        {hasMistakes && (
          <button
            type="button"
            onClick={() => onReview(0)}
            disabled={!session.reviewReady}
            className={`h-12 active:scale-98 ${examCtaPillBase}`}
          >
            {reviewLabel}
          </button>
        )}
        <button
          type="button"
          onClick={session.handleRestart}
          className={`h-12 active:scale-98 ${restartLook}`}
        >
          {tExam("restart")}
        </button>
        {isGuest && (
          <p className="text-center text-sm text-fg-muted">
            {tExam("guestSaveTitle")} ·{" "}
            <Link
              href="/auth"
              className="inline-block py-2.5 font-semibold text-accent"
            >
              {tAuth("login")}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
