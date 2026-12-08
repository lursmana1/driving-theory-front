import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { pickClientMessages } from "@/i18n/clientMessages";
import { UserProvider } from "@/contexts/UserContext";
import { AppShell } from "@/components/layout/AppShell";
import SiteFooter from "@/layoutComponents/Footer/SiteFooter";

export const dynamicParams = true;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <UserProvider>
      <NextIntlClientProvider
        locale={locale}
        messages={pickClientMessages(messages)}
      >
        <AppShell locale={locale} footer={<SiteFooter />}>
          {children}
        </AppShell>
      </NextIntlClientProvider>
    </UserProvider>
  );
}
