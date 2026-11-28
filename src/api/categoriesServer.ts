import { cache } from "react";
import { getLocale } from "next-intl/server";
import { PUBLIC_CACHE, publicApiGet } from "@/api/publicApi";
import {
  normalizeCategoryDetail,
  normalizeCategoryList,
} from "@/api/categories";
import type { Category, CategoryWithSubjects } from "@/lib/types/category";

/** Server Components only. Public data, cached per locale (PUBLIC_CACHE). */
export const getCategoriesServer = cache(async (): Promise<Category[]> => {
  const rows = await publicApiGet<Category[]>("/categories", {
    locale: await getLocale(),
    cache: PUBLIC_CACHE.categories,
  });
  return normalizeCategoryList(rows);
});

export const getCategoryByIdServer = cache(
  async (id: number, locale?: string): Promise<CategoryWithSubjects> => {
    const row = await publicApiGet<CategoryWithSubjects>(`/categories/${id}`, {
      locale: locale ?? (await getLocale()),
      cache: PUBLIC_CACHE.categories,
    });
    return normalizeCategoryDetail(row, locale);
  },
);
