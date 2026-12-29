"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { AppCategoryTiles } from "@/components/AppParts/AppCategoryTiles";
import { AppScreen, AppScreenTop } from "@/components/AppParts/AppScreen";
import ExamImagePreloader from "@/components/ExamQuiz/ExamImagePreloader";
import { getExamRules } from "@/CONSTS/categories";
import { EXAM_DURATION_SECONDS } from "@/CONSTS/QuizExamConstats";
import { Link } from "@/i18n/navigation";
import HeaderLogo from "@/layoutComponents/Header/HeaderLogo";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import { examHref, type ExamTopics } from "@/utills/helpers/examTopics";
import { useExamAhead } from "@/utills/helpers/hooks/exam/useExamAhead";
import { useSavedTickets } from "@/utills/helpers/hooks/useSavedTickets";
import { withPlace } from "@/utills/helpers/ticketDeck";
import { AppExamTopicsRow } from "./AppExamTopicsRow";

/** A road with everything on it: arrows, a car, a sign. */
const PHOTO = "/ticket_media/new/ticketIMG-64.jpg";

/** The app's start of an exam (`/app/exam`): what waits, the category, the topics, one button. */
export default function AppExamStart() {
  const title = useTranslations("Header")("navExam");
  const { saved, save } = useSavedTickets();
  if (!saved) return null;

  const { categoryId } = saved.filter;
  // The learner has one category in the whole app: the tickets go on with it too.
  const chooseCategory = (next: number) =>
    save(withPlace(saved, { categoryId: next, subjectId: null }));

  return (
    <AppScreen title={title}>
      <AppScreenTop>
        <HeaderLogo />
        <p aria-hidden className="text-lg font-bold">
          {title}
        </p>
      </AppScreenTop>
      <ExamStartBody categoryId={categoryId} onCategory={chooseCategory} />
    </AppScreen>
  );
}

type ExamStartBodyProps = {
  categoryId: number;
  onCategory: (categoryId: number) => void;
};

function ExamStartBody({ categoryId, onCategory }: ExamStartBodyProps) {
  const t = useTranslations("AppExam");
  const locale = useLocale();
  /** Chosen for one category only: another one starts with all topics. */
  const [choice, setChoice] = useState<{ for: number; topics: ExamTopics }>({
    for: categoryId,
    topics: null,
  });
  const topics = choice.for === categoryId ? choice.topics : null;
  const questions = useExamAhead(locale, categoryId, topics);

  // The exam's screen ahead of the tap: the button only prefetches the page around it.
  useEffect(() => void import("./AppExamPage"), []);

  const { totalQuestions, maxMistakes } = getExamRules(categoryId);
  const facts = [
    { value: totalQuestions, unit: t("questionsUnit") },
    { value: EXAM_DURATION_SECONDS / 60, unit: t("minutesUnit") },
    { value: maxMistakes, unit: t("allowedUnit", { count: maxMistakes }) },
  ];

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {/* Lower on a small phone, so that the row of topics is on the first screen too. */}
        <div className="relative aspect-[1006/472] max-h-[max(6rem,100dvh-28rem)] w-full overflow-hidden">
          <Image
            src={PHOTO}
            alt=""
            fill
            priority
            sizes="(min-width: 672px) 672px, 100vw"
            className="scale-102 object-cover object-top"
          />
        </div>
        <dl className="flex gap-8 px-4 py-4.5">
          {facts.map(({ value, unit }) => (
            <div key={unit} className="flex flex-col-reverse justify-end">
              <dt className="mt-0.5 text-sm text-fg-muted">{unit}</dt>
              <dd className="text-5xl leading-none font-bold tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <AppCategoryTiles value={categoryId} onChange={onCategory} />
        <AppExamTopicsRow
          key={categoryId}
          categoryId={categoryId}
          topics={topics}
          onChoose={(next) => setChoice({ for: categoryId, topics: next })}
        />
      </div>

      <div className="shrink-0 px-4 pt-2 pb-3">
        <Link
          href={examHref(categoryId, topics)}
          prefetch
          className={`flex h-14 items-center justify-center text-lg active:scale-98 ${examCtaPillBase}`}
        >
          {t("start")}
        </Link>
      </div>
      <ExamImagePreloader questions={questions} currentIndex={-1} />
    </>
  );
}
