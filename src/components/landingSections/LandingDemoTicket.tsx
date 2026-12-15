"use client";

import Image from "next/image";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import type { LandingDemoQuestion } from "@/api/landingDemo";
import { QuestionAudioButton } from "@/components/QuestionAudio/QuestionAudioButton";
import { getQuestionTicketPath } from "@/utills/helpers/questionLinks";
import {
  getQuestionImageSrc,
  QUESTION_IMAGE,
} from "@/utills/helpers/getQuestionImageSrc";
import { LANDING } from "@/CONSTS/landing";
import { LandingIcon } from "./LandingIcons";
import { labelFormatter, type LandingLabels } from "./landingLabels";

type AnswerState = "idle" | "right" | "wrong" | "muted";

const ANSWER_CLASS = {
  idle: "text-fg hover:bg-surface-sunken",
  right: "bg-success-soft text-success-strong",
  wrong: "bg-danger-soft text-danger-strong",
  muted: "text-fg-subtle",
} satisfies Record<AnswerState, string>;

function answerState(
  answer: number,
  correct: number,
  picked: number | null,
): AnswerState {
  if (picked === null) return "idle";
  if (answer === correct) return "right";
  return answer === picked ? "wrong" : "muted";
}

type Props = { question: LandingDemoQuestion; labels: LandingLabels };

/** A real, playable ticket in the hero. SSR'd, so the question text is in the HTML. */
export default function LandingDemoTicket({ question, labels }: Props) {
  const t = labelFormatter(labels);
  const [picked, setPicked] = useState<number | null>(null);
  const correct = Number(question.correct_answer);
  const isRight = picked === correct;

  return (
    // Phones: the photo goes from edge to edge, like on the exam page.
    <article
      className="min-w-0 overflow-hidden border-y border-line bg-surface max-sm:-mx-6 sm:rounded-card sm:border-x"
      aria-labelledby="demo-question"
    >
      {/* Cuts off the photo's blank last part; the scale hides its thin white frame. */}
      <div className="relative aspect-[1006/464] overflow-hidden bg-surface-sunken">
        <Image
          src={getQuestionImageSrc(question.img)}
          alt={t("demoImageAlt", { id: question.id })}
          width={QUESTION_IMAGE.width}
          height={QUESTION_IMAGE.height}
          sizes="(max-width: 1024px) 100vw, 680px"
          className="w-full scale-102"
        />
      </div>

      <div className="px-6 pt-4 pb-5">
        <p className="flex justify-between gap-3 text-sm text-fg-subtle">
          <span>{t("demoLabel")}</span>
          <span className="tabular-nums">
            {t("demoTicket", { id: question.id })}
          </span>
        </p>
        <p
          id="demo-question"
          className="mt-2 text-lg font-semibold leading-snug text-fg"
        >
          {question.question}
        </p>

        <ol className="mt-4 divide-y divide-line overflow-hidden rounded-control border border-line">
          {question.answers.map((answer, index) => {
            const number = index + 1;
            const state = answerState(number, correct, picked);
            return (
              <li key={number}>
                <button
                  type="button"
                  disabled={picked !== null}
                  onClick={() => setPicked(number)}
                  className={`flex w-full items-center gap-4 px-4 py-3.5 text-left text-base font-medium transition-colors ${ANSWER_CLASS[state]}`}
                >
                  <span className="w-3 shrink-0 text-sm font-bold tabular-nums">
                    {number}
                  </span>
                  <span className="flex-1">{answer}</span>
                  {state === "right" && (
                    <LandingIcon name="check" className="h-5 w-5 shrink-0" />
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        <div aria-live="polite">
          {picked === null ? (
            <p className="mt-3 text-sm text-fg-subtle">{t("demoPick")}</p>
          ) : (
            <div className="mt-4 space-y-3">
              <p
                className={`font-semibold ${isRight ? "text-success-strong" : "text-danger-strong"}`}
              >
                {isRight ? t("demoCorrect") : t("demoWrong")}
              </p>

              {question.aiText && (
                <div className="border-t border-line pt-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-fg">
                      {t("demoAiLabel")}
                    </span>
                    {question.audio && (
                      <QuestionAudioButton
                        id={`landing-demo-${question.id}`}
                        src={question.audio}
                        size="labeled"
                        tone="surface"
                      />
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-6 text-fg-muted">
                    {question.aiText}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-x-5">
                <Link
                  href={getQuestionTicketPath(question.id, question)}
                  className={LANDING.textLink}
                >
                  {t("demoMore")}
                </Link>
                <button
                  type="button"
                  onClick={() => setPicked(null)}
                  className="min-h-11 text-sm font-medium text-fg-subtle transition-colors hover:text-fg"
                >
                  {t("demoRetry")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
