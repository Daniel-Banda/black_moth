
import "../../components/black-moth/black-moth-preloader.css";
import "../globals.css";

import BlackMothPreloader from "@/components/black-moth/BlackMothPreloader";
import CookieConsent from "@/components/CookieConsent";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import {
  Space_Grotesk,
  Pinyon_Script,
  IBM_Plex_Mono,
  Inter,
} from "next/font/google";

import {
  NextIntlClientProvider,
  hasLocale,
} from "next-intl";

import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  variable: "--font-pinyon",
  weight: ["400"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  weight: ["400", "500"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-local",
  display: "swap",
});

type Props = {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export async function generateMetadata({
  params,
}: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({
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
    <html lang={locale} className="scroll-smooth">
      <body
        className={`
          ${spaceGrotesk.variable}
          ${pinyonScript.variable}
          ${ibmPlexMono.variable}
          ${inter.variable}
          bg-[#10110F]
          text-[#DDD8CA]
          font-sans
          antialiased
          selection:bg-[#873C22]
          selection:text-[#DDD8CA]
        `}
      >
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
        >
          <BlackMothPreloader oncePerSession />

          {children}

          <CookieConsent />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
