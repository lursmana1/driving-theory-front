import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { pickClientMessages } from "./clientMessages";

type ExtraMessagesProps = {
  /** On top of the ones every page has (`CLIENT_NAMESPACES`). */
  namespaces: readonly string[];
  children: ReactNode;
};

/** Texts that only one part of the site needs in the browser, so that the other pages don't carry them. */
export async function ExtraMessages({
  namespaces,
  children,
}: ExtraMessagesProps) {
  const [locale, messages] = await Promise.all([getLocale(), getMessages()]);
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={pickClientMessages(messages, namespaces)}
    >
      {children}
    </NextIntlClientProvider>
  );
}
