"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { AppCategoryTiles } from "@/components/AppParts/AppCategoryTiles";
import { LineIcon } from "@/components/Icon/LineIcon";
import BottomSheet from "@/components/ui/BottomSheet";
import { getCategoryById } from "@/CONSTS/categories";
import { examCtaPillBase } from "@/layoutComponents/Header/headerStyles";

type AppTicketsCategoryProps = {
  categoryId: number;
  onCategory: (categoryId: number) => void;
  onOpenTicket: (questionId: string) => void;
};

const SECTION_TITLE = "px-4 pb-2 text-sm font-semibold text-fg-muted";

/** „B, B1 ⌄“ in the top row: another category, or one ticket by its number, in a sheet. */
export function AppTicketsCategory({
  categoryId,
  onCategory,
  onOpenTicket,
}: AppTicketsCategoryProps) {
  const t = useTranslations("AppTickets");
  const [isOpen, setIsOpen] = useState(false);
  const [number, setNumber] = useState("");

  const choose = (next: number) => {
    setIsOpen(false);
    onCategory(next);
  };
  const openTicket = (e: FormEvent) => {
    e.preventDefault();
    if (number) onOpenTicket(number);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className="ml-auto flex h-11 shrink-0 items-center gap-1 text-sm font-semibold text-accent"
      >
        {getCategoryById(categoryId)?.name}
        <LineIcon name="chevronDown" className="h-4 w-4" />
      </button>

      <BottomSheet
        open={isOpen}
        onClose={() => setIsOpen(false)}
        label={t("choose")}
        closeLabel={t("close")}
        dimmed
      >
        <h2 className="px-4 pb-3 text-lg font-bold">{t("choose")}</h2>
        <p className={SECTION_TITLE}>{t("category")}</p>
        {/* Again with every opening: the row then starts at the category in use. */}
        <AppCategoryTiles
          key={String(isOpen)}
          value={categoryId}
          onChange={choose}
        />
        <form onSubmit={openTicket} className="pt-5 pb-safe-sheet">
          <label htmlFor="ticket-number" className={`block ${SECTION_TITLE}`}>
            {t("ticketNumber")}
          </label>
          <div className="flex gap-2 px-4">
            <input
              id="ticket-number"
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={number}
              onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))}
              placeholder={t("numberExample")}
              className="h-12 min-w-0 flex-1 rounded-control bg-surface-strong px-4 text-base placeholder:text-fg-subtle"
            />
            <button
              type="submit"
              disabled={!number}
              className={`h-12 px-6 ${examCtaPillBase}`}
            >
              {t("open")}
            </button>
          </div>
        </form>
      </BottomSheet>
    </>
  );
}
