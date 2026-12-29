"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CategoryIcon } from "@/components/categoryComponents/CategoryIcon";
import { LineIcon } from "@/components/Icon/LineIcon";
import { licenseCategories } from "@/CONSTS/categories";
import { getCategoryIconSrc } from "@/CONSTS/categoryAssets";
import { getLocalizedSubjects } from "@/CONSTS/subjects";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";
import type { Category } from "@/lib/types/category";
import type { TicketFilter } from "@/utills/helpers/ticketDeck";
import { useTicketDeck } from "@/utills/helpers/hooks/useTicketDeck";

type AppTicketsChooserProps = {
  filter: TicketFilter;
  onChoose: (filter: TicketFilter) => void;
  onOpenTicket: (questionId: string) => void;
};

const SECTION_TITLE = "px-4 pb-2 text-sm font-semibold text-fg-muted";

/** The sheet's content: category and topic, or one ticket by its number. Nothing changes until the button. */
export function AppTicketsChooser({
  filter,
  onChoose,
  onOpenTicket,
}: AppTicketsChooserProps) {
  const t = useTranslations("AppTickets");
  const tTickets = useTranslations("Tickets");
  const locale = useLocale();
  const [draft, setDraft] = useState(filter);
  const [number, setNumber] = useState("");
  const { total } = useTicketDeck(draft, 0);

  const topics = [
    { id: null, name: tTickets("allSubjects") },
    ...getLocalizedSubjects(locale),
  ];

  const buttonLabel = () => {
    if (number) return t("openTicket", { id: number });
    if (total == null) return t("showAnyTickets");
    return t("showTickets", { count: total });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (number) onOpenTicket(number);
    else onChoose(draft);
  };

  return (
    <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
      <h2 className="px-4 pb-3 text-lg font-bold">{t("choose")}</h2>

      {/* The one part that scrolls, so that the long list of topics gets the sheet's whole height. */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-b border-line">
        <label className="flex items-center gap-3 px-4 pb-4 text-sm font-semibold text-fg-muted">
          <span className="flex-1">{t("ticketNumber")}</span>
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            value={number}
            onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))}
            placeholder={t("numberExample")}
            className="h-11 w-32 rounded-control border border-line bg-canvas px-3 text-base text-fg placeholder:text-fg-subtle"
          />
        </label>

        <div role="radiogroup" aria-label={t("category")}>
          <p className={SECTION_TITLE}>{t("category")}</p>
          <div className="flex gap-2 overflow-x-auto overscroll-x-contain px-4 pb-4 [scrollbar-width:none]">
            {licenseCategories.map((category) => (
              <CategoryChoice
                key={category.id}
                category={category}
                checked={category.id === draft.categoryId}
                onChange={() => setDraft({ ...draft, categoryId: category.id })}
              />
            ))}
          </div>
        </div>

        <div role="radiogroup" aria-label={tTickets("subjects")}>
          <p className={SECTION_TITLE}>{tTickets("subjects")}</p>
          {topics.map((topic) => (
            <TopicChoice
              key={topic.id}
              name={topic.name}
              checked={topic.id === draft.subjectId}
              onChange={() => setDraft({ ...draft, subjectId: topic.id })}
            />
          ))}
        </div>
      </div>

      <div className="shrink-0 px-4 pt-3 pb-safe-sheet">
        <button
          type="submit"
          disabled={!number && total === 0}
          className={`h-12 w-full px-3 ${examCtaPillBase}`}
        >
          {buttonLabel()}
        </button>
      </div>
    </form>
  );
}

/** The labels are `relative`: else the hidden inputs count as content far below the sheet and make it scroll. */
type ChoiceProps = { checked: boolean; onChange: () => void };

function CategoryChoice({
  category,
  checked,
  onChange,
}: ChoiceProps & { category: Category }) {
  const look = checked
    ? "bg-accent text-on-accent"
    : "bg-surface-strong text-fg-muted";
  return (
    <label
      className={`relative flex h-18 w-18 shrink-0 flex-col items-center justify-center gap-1 rounded-control text-center has-focus-visible:ring-2 has-focus-visible:ring-accent ${look}`}
    >
      <input
        type="radio"
        name="category"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <CategoryIcon
        src={getCategoryIconSrc(category.iconKey, category.id)}
        inverted={checked}
      />
      <span className="text-xs leading-tight font-medium">{category.name}</span>
    </label>
  );
}

function TopicChoice({
  name,
  checked,
  onChange,
}: ChoiceProps & { name: string }) {
  return (
    <label className="relative flex min-h-11 items-center justify-between gap-3 border-t border-line px-4 py-2 has-focus-visible:text-accent">
      <input
        type="radio"
        name="topic"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span className={checked ? "font-semibold" : ""}>{name}</span>
      {checked && (
        <LineIcon name="check" className="h-5 w-5 shrink-0 text-accent" />
      )}
    </label>
  );
}
