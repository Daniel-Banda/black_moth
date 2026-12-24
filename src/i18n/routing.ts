import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: true,

  localeCookie: {
    name: "blackmoth_locale",
    maxAge: 60 * 60 * 24 * 365,
  },
});