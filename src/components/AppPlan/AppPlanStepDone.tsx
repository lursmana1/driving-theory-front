"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { AppCloseButton, AppScreenTop } from "@/components/AppParts/AppScreen";
import { LineIcon } from "@/components/Icon/LineIcon";
import { PlanRoad } from "@/components/StudyPlan/PlanRoad";
import {
  FINISHED_TITLE,
  type FinishedKind,
} from "@/components/StudyPlan/planSteps";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import type { LessonCard } from "@/lib/types/studyPlan";
import type { PlanFlow } from "@/utills/helpers/hooks/usePlanDayRun";

type AppPlanStepDoneProps = {
  finished: FinishedKind;
  /** What the finished lesson taught. */
  cards?: LessonCard[];
  flow: PlanFlow;
};

/** Between two steps: well done, the signs just learned, then what comes next. */
export function AppPlanStepDone({
  finished,
  cards,
  flow,
}: AppPlanStepDoneProps) {
  const t = useTranslations("StudyPlan");
  const tClose = useTranslations("AppTickets")("close");
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titleRef.current?.focus({ preventScroll: true }), []);

  const { doneSteps, totalSteps, next, onNext, onToDay } = flow;
  const stepsDone = t("stepsDone", { done: doneSteps, total: totalSteps });
  const nextDetail =
    next && t("stepQuestions", { count: next.step.questionCount });

  return (
    <div className="flex min-h-0 flex-1 animate-app-page flex-col">
      <div className="shrink-0 bg-hero-done pb-5 text-on-hero">
        <AppScreenTop>
          <AppCloseButton label={tClose} onClick={onToDay} />
        </AppScreenTop>
        <div className="space-y-3 px-4">
          <div>
            <h2
              ref={titleRef}
              tabIndex={-1}
              className="text-title font-bold outline-none"
            >
              {t(FINISHED_TITLE[finished])}
            </h2>
            <p className="mt-1 text-sm">{stepsDone}</p>
          </div>
          <PlanRoad
            done={doneSteps}
            total={totalSteps}
            tone="board"
            label={stepsDone}
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 divide-y divide-line overflow-y-auto overscroll-contain px-4">
        {cards && (
          <section className="py-5">
            <h3 className="mb-3 font-bold">{t("learnedToday")}</h3>
            <CardSigns cards={cards} />
          </section>
        )}
        {next && (
          <section className="py-5">
            <h3 className="font-bold">{t("flowNext", { name: next.label })}</h3>
            <p className="mt-0.5 mb-3 text-sm text-fg-muted">{nextDetail}</p>
            {next.cards && <CardSigns cards={next.cards} />}
          </section>
        )}
      </div>

      <div className="flex shrink-0 flex-col gap-2 px-4 pt-2 pb-safe-bar">
        {next && (
          <button
            type="button"
            onClick={onNext}
            className={`flex h-12 items-center justify-center gap-2 active:scale-98 ${examCtaPillBase}`}
          >
            {t("stepContinue")}
            <LineIcon name="arrowRight" />
          </button>
        )}
        <button
          type="button"
          onClick={onToDay}
          className="h-12 rounded-control bg-surface-strong font-semibold active:scale-98"
        >
          {t("flowToDay")}
        </button>
      </div>
    </div>
  );
}

/** The lesson's signs as pictures; a rule has none, so it is named. */
function CardSigns({ cards }: { cards: LessonCard[] }) {
  const signs = cards.filter((card) => card.image);
  const rules = cards.filter((card) => !card.image);
  return (
    <>
      {signs.length > 0 && (
        <ul className="grid grid-cols-5 gap-2">
          {signs.map((card) => (
            <li key={card.id}>
              {/* eslint-disable-next-line @next/next/no-img-element -- static sign SVG */}
              <img
                src={card.image ?? undefined}
                alt={card.title}
                width={64}
                height={64}
                className="aspect-square w-full rounded-xs bg-plate object-contain p-1"
              />
            </li>
          ))}
        </ul>
      )}
      {rules.length > 0 && (
        <ul className="space-y-1 text-sm text-fg-muted">
          {rules.map((card) => (
            <li key={card.id}>{card.title}</li>
          ))}
        </ul>
      )}
    </>
  );
}
