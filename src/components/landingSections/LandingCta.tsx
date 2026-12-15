import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export default async function LandingCta() {
  const t = await getTranslations("Home");

  return (
    <section className="pb-12 md:pb-16" aria-labelledby="cta-title">
      <div className="section">
        {/* Drawn like a blue direction sign: solid board, white line inside the edge. */}
        <div className="rounded-panel bg-hero p-2 text-on-hero">
          <div className="flex flex-col gap-8 rounded-card border-2 border-on-hero px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:py-12">
            <div className="max-w-2xl">
              <h2
                id="cta-title"
                className="text-balance text-2xl font-bold tracking-tight sm:text-title lg:text-heading"
              >
                {t("ctaTitle")}
              </h2>
              <p className="mt-3 text-body leading-7">{t("ctaText")}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/plan"
                className="inline-flex min-h-12 items-center justify-center rounded-control bg-on-hero px-6 py-2.5 text-center text-base font-semibold text-hero transition-opacity hover:opacity-90"
              >
                {t("ctaBtn")}
              </Link>
              <Link
                href="/auth?mode=register"
                className="inline-flex min-h-12 items-center justify-center rounded-control border-2 border-on-hero px-6 py-2.5 text-center text-base font-semibold transition-colors hover:bg-on-hero/15"
              >
                {t("ctaRegister")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
