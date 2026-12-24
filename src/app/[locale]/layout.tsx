
import { Suspense, type ReactNode } from "react";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import {
  getMessages,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "../../i18n/routing";

type Props = {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export default function LocaleLayout({
  children,
  params,
}: Props) {
  return (
    <Suspense fallback={<LocaleFallback />}>
      <LocaleProvider params={params}>
        {children}
      </LocaleProvider>
    </Suspense>
  );
}

async function LocaleProvider({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
    >
      {children}
    </NextIntlClientProvider>
  );
}

function LocaleFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#10110F] text-[#DDD8CA]">
      <p className="font-mono text-xs uppercase tracking-[0.3em] animate-pulse">
        BLACKMOTH
      </p>
    </div>
  );
}
