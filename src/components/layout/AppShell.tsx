"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Header from "@/layoutComponents/Header/Header";
import { ServiceWorkerRegister } from "@/components/Pwa/ServiceWorkerRegister";
import { usePathname } from "@/i18n/navigation";
import { ensureTheme } from "@/utills/helpers/theme";
import { showsSiteFooter } from "@/utills/helpers/footerPlacement";

/** antd theme provider in its own chunk: pages without antd never download antd's runtime. */
const AntdTheme = dynamic(() => import("./AntdTheme"));

/**
 * The only routes that render antd components (prefix match): the auth forms (antd Form) and the
 * admin blog editor. Everything else uses the browser's own elements via `src/components/ui/`,
 * so it never downloads antd (~100 KB gzip).
 */
const ANTD_PATH_PREFIXES = ["/auth", "/createblog"];

function usesAntd(pathname: string): boolean {
  return ANTD_PATH_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function AppShell({
  children,
  locale,
  footer,
}: {
  children: React.ReactNode;
  locale: string;
  /** The server-rendered site footer, passed in from the layout. */
  footer: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMinimalChrome =
    pathname === "/exam" ||
    pathname.startsWith("/exam/") ||
    pathname === "/auth" ||
    pathname.startsWith("/auth/");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(ensureTheme, []);

  return (
    <>
      {!isMinimalChrome && <Header />}
      {usesAntd(pathname) ? <AntdTheme>{children}</AntdTheme> : children}
      {showsSiteFooter(pathname) && footer}
      <ServiceWorkerRegister />
    </>
  );
}
