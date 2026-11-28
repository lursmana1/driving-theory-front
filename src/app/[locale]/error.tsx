"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/**
 * Shown when a page fails to render, e.g. the API is busy or rate-limited.
 * Next sends it with status 500, so Google retries the URL instead of dropping it like a 404.
 */
export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("ErrorPage");

  // Keep the real error in the browser console for debugging.
  useEffect(() => {
    // eslint-disable-next-line no-console -- the only trace of a failed render on the client
    console.error(error);
  }, [error]);

  return (
    <main className="section flex min-h-[70vh] flex-col items-center justify-center py-16 text-center font-georgian">
      <h1 className="text-2xl font-semibold text-fg sm:text-3xl">{t("title")}</h1>
      <p className="mt-3 text-fg-muted">{t("text")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-12 items-center justify-center rounded-control bg-accent px-6 text-sm font-semibold text-on-accent transition hover:bg-accent-strong"
        >
          {t("retry")}
        </button>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-control border border-line bg-surface px-6 text-sm font-semibold text-fg transition hover:bg-surface-muted"
        >
          {t("home")}
        </Link>
      </div>
    </main>
  );
}
