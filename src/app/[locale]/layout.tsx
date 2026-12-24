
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

/* =========================================
   SITE CONFIGURATION
   ========================================= */

const siteUrl = "https://blackmoth.com.mx";
const siteName = "BLACKMOTH";

/* =========================================
   FONTS
   ========================================= */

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

/* =========================================
   TYPES
   ========================================= */

type Props = {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

/* =========================================
   STATIC LOCALES
   ========================================= */

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

/* =========================================
   SEO METADATA
   ========================================= */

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

  const title = t("title");
  const description = t("description");

  const ogLocale =
    locale === "es" ? "es_MX" : "en_US";

  const alternateOgLocale =
    locale === "es" ? "en_US" : "es_MX";

  return {
    metadataBase: new URL(siteUrl),

    title,
    description,

    applicationName: siteName,

    authors: [
      {
        name: siteName,
        url: siteUrl,
      },
    ],

    creator: siteName,
    publisher: siteName,

    /* OPEN GRAPH */

    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      locale: ogLocale,
      alternateLocale: [alternateOgLocale],
    },

    /* TWITTER / X */

    twitter: {
      card: "summary_large_image",
      title,
      description,
    },

    /* SEARCH ENGINE ROBOTS */

    robots: {
      index: true,
      follow: true,

      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/* =========================================
   ROOT LOCALE LAYOUT
   ========================================= */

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
