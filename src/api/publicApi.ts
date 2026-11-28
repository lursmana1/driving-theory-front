import { getApiBaseUrl } from "@/lib/apiBaseUrl";
import { ssrApiKeyHeader } from "@/lib/ssrApiKey";

/** A non-2xx answer from the API; `status` lets pages tell "no such item" (404) from an outage. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    path: string,
  ) {
    super(`API ${status} ${path}`);
    this.name = "ApiError";
  }
}

export function apiErrorStatus(err: unknown): number | undefined {
  return err instanceof ApiError ? err.status : undefined;
}

/**
 * Cache tags + lifetimes for public data (same answer for every visitor, varies only by language).
 * Tickets and categories change only on a bank sync or an admin edit; blogs get a new post now and then
 * (publishing also revalidates the "blogs" tag, see /api/indexnow).
 */
export const PUBLIC_CACHE = {
  questions: { tags: ["questions"], revalidate: 3600 },
  categories: { tags: ["categories"], revalidate: 3600 },
  blogs: { tags: ["blogs"], revalidate: 600 },
} as const;

type CacheRule = (typeof PUBLIC_CACHE)[keyof typeof PUBLIC_CACHE];

/**
 * Server-side GET of public API data through Next's data cache: no cookies (so one cached copy serves
 * everyone), Accept-Language per locale (part of the cache key). Many page views → one API call per
 * lifetime, which keeps the backend's rate limit and load out of the picture. Throws ApiError on non-2xx.
 */
export async function publicApiGet<T>(
  path: string,
  {
    locale,
    params,
    cache,
  }: {
    locale: string;
    params?: Record<string, string | number | undefined>;
    cache: CacheRule;
  },
): Promise<T> {
  const base = getApiBaseUrl();
  if (!base) throw new Error("NEXT_PUBLIC_API_URL is not set");

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined && value !== "") query.set(key, String(value));
  }
  const qs = query.toString();

  const res = await fetch(`${base}${path}${qs ? `?${qs}` : ""}`, {
    headers: {
      Accept: "application/json",
      "Accept-Language": locale,
      ...ssrApiKeyHeader(),
    },
    next: { revalidate: cache.revalidate, tags: [...cache.tags] },
    // Same limit as the old axios client: don't hang a page render on a stuck backend.
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new ApiError(res.status, path);
  return (await res.json()) as T;
}
