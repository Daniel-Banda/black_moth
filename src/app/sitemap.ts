
import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";

import {
  INDEXABLE_PATHS,
  getLocalizedUrl,
  getLanguageAlternates,
} from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_PATHS.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: getLocalizedUrl(locale, path),

      alternates: {
        languages: getLanguageAlternates(path),
      },
    }))
  );
}
