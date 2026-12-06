/* eslint-disable no-console -- one line in the Coolify server log is how the owner checks it ran */
import { submitToIndexNow } from "@/lib/indexNow";
import { getMetadataBaseUrl, isCanonicalHost } from "@/lib/site-metadata";

/**
 * After a deploy, tell Bing (and every IndexNow engine) to recrawl the whole sitemap, so changed
 * titles / texts show up in days instead of weeks (Bing had read most pages only once, weeks earlier).
 *
 * Runs once per server start, only on the live prod container: Coolify sets COOLIFY_CONTAINER_NAME
 * there; anywhere else set INDEXNOW_ON_START=1 to opt in (or =0 on prod to switch it off).
 * The sitemap and key file are read from this same server, so the URLs match the new build even
 * while the old container still answers prava.ge.
 */
const START_DELAY_MS = 90_000;

function isEnabled(): boolean {
  const flag = process.env.INDEXNOW_ON_START;
  if (flag === "0") return false;
  if (process.env.NODE_ENV !== "production" || !isCanonicalHost()) return false;
  return flag === "1" || Boolean(process.env.COOLIFY_CONTAINER_NAME);
}

async function fetchSitemap(origin: string): Promise<string> {
  const res = await fetch(`${origin}/sitemap.xml`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`${origin}/sitemap.xml HTTP ${res.status}`);
  return res.text();
}

async function submitSitemap(): Promise<void> {
  // `npm start` listens on 0.0.0.0:3000; if that ever changes, the live sitemap is nearly the same.
  const local = `http://127.0.0.1:${process.env.PORT ?? "3000"}`;
  const xml = await fetchSitemap(local).catch(() => fetchSitemap(getMetadataBaseUrl()));
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
  const status = await submitToIndexNow(urls);
  console.info(`[indexnow] deploy: ${urls.length} URLs, HTTP ${status}`);
}

export function scheduleIndexNowOnStart(): void {
  if (!isEnabled()) return;
  const timer = setTimeout(() => {
    submitSitemap().catch((err: unknown) => {
      console.warn(`[indexnow] deploy submit failed: ${err instanceof Error ? err.message : String(err)}`);
    });
  }, START_DELAY_MS);
  timer.unref();
}
