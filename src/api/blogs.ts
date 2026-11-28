import { cache } from "react";
import { PUBLIC_CACHE, publicApiGet } from "@/api/publicApi";
import { routing } from "@/i18n/routing";
import type { Blog, BlogsResponse } from "@/lib/types/blog";

/**
 * Older posts (1–23) store the title with a „ | prava.ge“ suffix. The page shows
 * the title as its h1 and the metadata template adds the site name itself, so
 * drop the suffix here (the stored data stays as it is).
 */
const SITE_SUFFIX = /\s*[|–—-]\s*prava\.ge\s*$/i;

function withCleanTitle<T extends Blog>(blog: T): T {
  return typeof blog.name === "string"
    ? { ...blog, name: blog.name.replace(SITE_SUFFIX, "") }
    : blog;
}

export async function getBlogs(
  page: number,
  size: number,
): Promise<BlogsResponse> {
  const res = await publicApiGet<BlogsResponse>("/blogs", {
    // Posts are Georgian only: one cached copy for every locale.
    locale: routing.defaultLocale,
    params: { page, size },
    cache: PUBLIC_CACHE.blogs,
  });
  return { ...res, data: res.data.map(withCleanTitle) };
}

/** Shared by metadata and the page so one request is reused. */
export const getBlog = cache(async (id: string): Promise<Blog> => {
  const blog = await publicApiGet<Blog>(`/blogs/${id}`, {
    locale: routing.defaultLocale,
    cache: PUBLIC_CACHE.blogs,
  });
  return withCleanTitle(blog);
});
