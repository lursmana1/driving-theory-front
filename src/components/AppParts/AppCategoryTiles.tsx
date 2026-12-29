"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { CategoryIcon } from "@/components/categoryComponents/CategoryIcon";
import { licenseCategories } from "@/CONSTS/categories";
import { getCategoryIconSrc } from "@/CONSTS/categoryAssets";
import type { Category } from "@/lib/types/category";

type AppCategoryTilesProps = {
  value: number;
  onChange: (categoryId: number) => void;
};

/** The licence categories as one row that slides sideways. */
export function AppCategoryTiles({ value, onChange }: AppCategoryTilesProps) {
  const t = useTranslations("AppTickets");
  const rowRef = useRef<HTMLDivElement>(null);

  // A category from the far end of the row would be out of sight. A frame later: in a sheet the row has no width yet.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const row = rowRef.current;
      const tile = row?.querySelector("input:checked")?.parentElement;
      if (!row || !tile) return;
      if (tile.offsetLeft + tile.offsetWidth <= row.clientWidth) return;
      row.scrollLeft =
        tile.offsetLeft - (row.clientWidth - tile.offsetWidth) / 2;
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={rowRef}
      role="radiogroup"
      aria-label={t("category")}
      className="relative flex shrink-0 gap-2 overflow-x-auto overscroll-x-contain px-4 [scrollbar-width:none]"
    >
      {licenseCategories.map((category) => (
        <CategoryTile
          key={category.id}
          category={category}
          checked={category.id === value}
          onChange={() => onChange(category.id)}
        />
      ))}
    </div>
  );
}

type CategoryTileProps = {
  category: Category;
  checked: boolean;
  onChange: () => void;
};

/** The label is `relative`: else the hidden input counts as content far away and makes a sheet scroll. */
function CategoryTile({ category, checked, onChange }: CategoryTileProps) {
  const look = checked
    ? "bg-accent text-on-accent"
    : "bg-surface-strong text-fg-muted";
  return (
    <label
      className={`relative flex h-18 w-18 shrink-0 flex-col items-center justify-center gap-1 rounded-control text-center has-focus-visible:ring-2 has-focus-visible:ring-accent has-focus-visible:ring-inset ${look}`}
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
