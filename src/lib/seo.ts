
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://blackmoth.com.mx";

export const SITE_NAME = "BLACKMOTH";

export type Locale = (typeof routing.locales)[number];

export type SitePath =
  | "/"
  | "/work"
  | "/contact"
  | "/privacidad"
  | "/terminos";

export const INDEXABLE_PATHS = [
  "/",
  "/work",
  "/contact",
] as const satisfies readonly SitePath[];

export function getLocalizedUrl(
  locale: Locale,
  path: SitePath = "/"
): string {
  const normalizedPath = path === "/" ? "" : path;

  return `${SITE_URL}/${locale}${normalizedPath}`;
}

export function getLanguageAlternates(
  path: SitePath = "/"
): Record<string, string> {
  return {
    en: getLocalizedUrl("en", path),
    es: getLocalizedUrl("es", path),
    "x-default": getLocalizedUrl(
      routing.defaultLocale,
      path
    ),
  };
}

type PageMetadataOptions = {
  locale: Locale;
  path: SitePath;
  title: string;
  description: string;
  index?: boolean;
};

export function createPageMetadata({
  locale,
  path,
  title,
  description,
  index = true,
}: PageMetadataOptions): Metadata {
  const url = getLocalizedUrl(locale, path);

  return {
    metadataBase: new URL(SITE_URL),

    title,
    description,

    alternates: {
      canonical: url,
      languages: getLanguageAlternates(path),
    },

    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: locale === "es" ? "es_MX" : "en_US",
      alternateLocale: [
        locale === "es" ? "en_US" : "es_MX",
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
    },

    robots: {
      index,
      follow: true,

      googleBot: {
        index,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
