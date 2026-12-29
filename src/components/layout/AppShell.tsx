"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { AppPageTop } from "@/components/AppParts/AppPageTop";
import Header from "@/layoutComponents/Header/Header";
import { ServiceWorkerRegister } from "@/components/Pwa/ServiceWorkerRegister";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/CONSTS/subjects";
import { APP_HOME_HREF, APP_QUERY, appPathFor } from "@/utills/helpers/appMode";
import { appLanguage } from "@/utills/helpers/appLanguage";
import { ensureTheme } from "@/utills/helpers/theme";
import { APP_TAB_BAR_QUERY, showsAppTabBar } from "@/utills/helpers/appTabBar";
import { showsSiteFooter } from "@/utills/helpers/footerPlacement";
import { useMediaQuery } from "@/utills/helpers/hooks/useMediaQuery";
import { isUnderPath } from "@/utills/helpers/pathMatch";

/** antd theme provider in its own chunk: pages without antd never download antd's runtime. */
const AntdTheme = dynamic(() => import("./AntdTheme"));

/** The bottom bar in its own chunk: only the installed app downloads it, and it is never in the website's HTML. */
const AppTabBar = dynamic(
  () => import("@/layoutComponents/AppTabBar/AppTabBar"),
);

/**
 * The only routes that render antd components (prefix match): the auth forms (antd Form) and the
 * admin blog editor. Everything else uses the browser's own elements via `src/components/ui/`,
 * so it never downloads antd (~100 KB gzip).
 */
const ANTD_PATH_PREFIXES = ["/auth", "/createblog"];

/** Screens with a top row of their own instead of the site header. */
const NO_HEADER_PREFIXES = ["/exam", "/auth", APP_HOME_HREF];

function usesAntd(pathname: string): boolean {
  return ANTD_PATH_PREFIXES.some((prefix) => isUnderPath(pathname, prefix));
}

export function AppShell({
  children,
  locale,
  footer,
}: {
  children: React.ReactNode;
  locale: AppLocale;
  /** The server-rendered site footer, passed in from the layout. */
  footer: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMinimalChrome = NO_HEADER_PREFIXES.some((prefix) =>
    isUnderPath(pathname, prefix),
  );
  const router = useRouter();
  const isApp = useMediaQuery(APP_QUERY);
  const hasRoomForTabBar = useMediaQuery(APP_TAB_BAR_QUERY);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(ensureTheme, []);

  // The app has its own version of some pages; links all over the site still lead to the website's. It also stays in the
  // learner's language, whatever a link or a step back opens.
  useEffect(() => {
    if (!isApp) return;
    const { search, hash } = window.location;
    const appPath = appPathFor(pathname, search, hash);
    const language = appLanguage.read() ?? locale;
    if (!appPath && language === locale) return;
    router.replace(appPath ?? `${pathname}${search}${hash}`, {
      locale: language,
    });
  }, [isApp, pathname, locale, router]);

  const Top = isApp ? AppPageTop : Header;

  return (
    <>
      {!isMinimalChrome && <Top />}
      {usesAntd(pathname) ? <AntdTheme>{children}</AntdTheme> : children}
      {showsSiteFooter(pathname) && footer}
      {hasRoomForTabBar && showsAppTabBar(pathname) && (
        <AppTabBar key={pathname} />
      )}
      <ServiceWorkerRegister />
    </>
  );
}
