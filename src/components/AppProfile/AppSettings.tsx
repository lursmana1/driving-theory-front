"use client";

import { hasLocale, useLocale, useTranslations } from "next-intl";
import { AppSegments } from "@/components/AppParts/AppSegments";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/CONSTS/subjects";
import { LOCALE_NAMES, routing } from "@/i18n/routing";
import { appLanguage } from "@/utills/helpers/appLanguage";
import { useTheme } from "@/utills/helpers/hooks/useTheme";
import { setTheme } from "@/utills/helpers/theme";

const LANGUAGES = routing.locales.map((value) => ({
  value,
  label: LOCALE_NAMES[value],
}));

/** The theme and the language of the app. */
export function AppSettings() {
  const t = useTranslations("Header");
  const tA11y = useTranslations("A11y");
  const theme = useTheme();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const chooseLanguage = (next: AppLocale) => {
    appLanguage.save(next);
    router.replace(pathname, { locale: next });
  };

  return (
    <section className="space-y-3 px-4 py-5">
      <AppSegments
        label={tA11y("theme")}
        options={[
          { value: "light", label: t("themeLight"), icon: "sun" },
          { value: "dark", label: t("themeDark"), icon: "moon" },
        ]}
        value={theme}
        onChange={setTheme}
      />
      <AppSegments
        label={t("selectLanguage")}
        options={LANGUAGES}
        value={hasLocale(routing.locales, locale) ? locale : null}
        onChange={chooseLanguage}
      />
    </section>
  );
}
