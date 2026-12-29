import { useEffect, useState } from "react";
import { getCategoryById } from "@/api/categories";
import type { Subject } from "@/lib/types/subject";

/** Outside React: a list that is opened again has its counts at once. */
const known = new Map<string, Subject[]>();

/** A category's topics with their question counts; null until they are there (or without a connection). */
export function useCategorySubjects(
  categoryId: number,
  locale: string,
): Subject[] | null {
  /** Only to draw again once they are there. */
  const [, setLoadedKey] = useState<string>();
  const key = `${categoryId}:${locale}`;

  useEffect(() => {
    if (known.has(key)) return;
    let isOld = false;
    getCategoryById(categoryId, locale)
      .then(({ subjects }) => {
        known.set(key, subjects);
        if (!isOld) setLoadedKey(key);
      })
      .catch(() => {
        // The names are in the app too; only the counts are missing then.
      });
    return () => {
      isOld = true;
    };
  }, [key, categoryId, locale]);

  return known.get(key) ?? null;
}
