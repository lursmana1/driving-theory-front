import { useEffect, useState } from "react";
import { getCategoryById } from "@/api/categories";
import type { Subject } from "@/lib/types/subject";

/** A category's topics with their question counts; null until they are there (or without a connection). */
export function useCategorySubjects(
  categoryId: number,
  locale: string,
): Subject[] | null {
  const [loaded, setLoaded] = useState<{ key: string; subjects: Subject[] }>();
  const key = `${categoryId}:${locale}`;

  useEffect(() => {
    let isOld = false;
    getCategoryById(categoryId, locale)
      .then(({ subjects }) => {
        if (!isOld) setLoaded({ key, subjects });
      })
      .catch(() => {
        // The names are in the app too; only the counts are missing then.
      });
    return () => {
      isOld = true;
    };
  }, [key, categoryId, locale]);

  return loaded?.key === key ? loaded.subjects : null;
}
