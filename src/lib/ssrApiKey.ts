/**
 * Server-side API calls send SSR_API_KEY (server env, never NEXT_PUBLIC_) so the backend lets them
 * skip its 120/min-per-IP limit: all of them come from this one server, for every visitor and crawler.
 * Backend side: `SsrThrottlerGuard` (GET only). Empty when the key is not set (local dev works without it).
 */
export function ssrApiKeyHeader(): Record<string, string> {
  const key = process.env.SSR_API_KEY?.trim();
  return key ? { "x-ssr-key": key } : {};
}
