
"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

import { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("Language");

  const pathname = usePathname();
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  function changeLanguage(nextLocale: Locale) {
    if (nextLocale === locale || isPending) return;

    const href =
      pathname +
      window.location.search +
      window.location.hash;

    startTransition(() => {
      router.replace(href, {
        locale: nextLocale,
        scroll: false,
      });
    });
  }

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={`flex items-center gap-1.5 md:gap-2
        font-inter font-bold
        text-[10px] md:text-[11px] lg:text-[12px]
        tracking-[0.06em]
        shrink-0 transition-opacity duration-300
        ${isPending ? "opacity-50" : "opacity-100"}`}
    >
      {routing.locales.map((language, index) => (
        <div
          key={language}
          className="flex items-center gap-1.5 md:gap-2"
        >
          {index > 0 && (
            <span
              aria-hidden="true"
              className="text-[#DDD8CA]/20 font-normal"
            >
              /
            </span>
          )}

          <button
            type="button"
            onClick={() => changeLanguage(language)}
            disabled={isPending}
            aria-label={
              language === "en"
                ? t("english")
                : t("spanish")
            }
            aria-pressed={locale === language}
            className={`cursor-pointer transition-colors duration-300 ${
              locale === language
                ? "text-[#DDD8CA]"
                : "text-[#DDD8CA]/35 hover:text-[#DDD8CA]"
            }`}
          >
            {language.toUpperCase()}
          </button>
        </div>
      ))}
    </div>
  );
}
