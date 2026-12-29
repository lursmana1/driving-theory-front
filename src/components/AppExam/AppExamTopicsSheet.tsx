"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { getExamRules } from "@/CONSTS/categories";
import { useAuth } from "@/contexts/UserContext";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import type { Subject } from "@/lib/types/subject";
import {
  countTopicQuestions,
  toggleTopic,
  type ExamTopics,
} from "@/utills/helpers/examTopics";

type AppExamTopicsSheetProps = {
  categoryId: number;
  subjects: readonly Subject[];
  /** Whether the question counts are known (they come from the server). */
  isCounted: boolean;
  topics: ExamTopics;
  onChoose: (topics: ExamTopics) => void;
};

/** The sheet's content: which topics the exam is made of. Nothing changes until the button. */
export function AppExamTopicsSheet({
  categoryId,
  subjects,
  isCounted,
  topics,
  onChoose,
}: AppExamTopicsSheetProps) {
  const t = useTranslations("AppExam");
  const tPicker = useTranslations("SubjectPicker");
  const tTickets = useTranslations("Tickets");
  const { user } = useAuth();
  const [draft, setDraft] = useState(topics);

  const allIds = subjects.map(({ id }) => id);
  const { totalQuestions } = getExamRules(categoryId);
  const count = countTopicQuestions(draft, subjects);
  // With fewer questions than the exam has it could not be passed or even finished.
  const isTooFew = draft?.length === 0 || (isCounted && count < totalQuestions);

  const hint = () => {
    if (isTooFew) return t("tooFewQuestions", { count, total: totalQuestions });
    // Only an account has a readiness score.
    return draft && user ? tPicker("partialNotCountedHint") : null;
  };

  return (
    <>
      <h2 className="shrink-0 px-4 pb-3 text-lg font-bold">
        {t("chooseTopics")}
      </h2>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-b border-line">
        <TopicCheckbox
          name={tTickets("allSubjects")}
          checked={!draft}
          onChange={() => setDraft(draft ? null : [])}
        />
        {subjects.map(({ id, name }) => (
          <TopicCheckbox
            key={id}
            name={name}
            checked={!draft || draft.includes(id)}
            onChange={() => setDraft(toggleTopic(draft, id, allIds))}
          />
        ))}
      </div>
      <div className="shrink-0 space-y-2 px-4 pt-3 pb-safe-sheet">
        <p role="status" className="text-sm text-fg-muted empty:hidden">
          {hint()}
        </p>
        <button
          type="button"
          onClick={() => onChoose(draft)}
          disabled={isTooFew}
          className={`h-12 w-full ${examCtaPillBase}`}
        >
          {t("choose")}
        </button>
      </div>
    </>
  );
}

type TopicCheckboxProps = {
  name: string;
  checked: boolean;
  onChange: () => void;
};

function TopicCheckbox({ name, checked, onChange }: TopicCheckboxProps) {
  return (
    <label className="flex min-h-12 items-center justify-between gap-3 border-t border-line px-4 py-2">
      <span className={checked ? "" : "text-fg-muted"}>{name}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="ui-checkbox"
      />
    </label>
  );
}
