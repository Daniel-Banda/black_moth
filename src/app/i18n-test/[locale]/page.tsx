
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "../../../i18n/routing";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export default function I18nTestPage({ params }: Props) {
  return (
    <Suspense fallback={<TestFallback />}>
      <I18nTestContent params={params} />
    </Suspense>
  );
}

function TestFallback() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#10110F] text-[#DDD8CA]">
      <p className="font-mono text-xs uppercase tracking-[0.3em] animate-pulse">
        BLACKMOTH
      </p>
    </main>
  );
}

async function I18nTestContent({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "Test",
  });

  return (
    <main
      lang={locale}
      className="
        min-h-screen
        flex flex-col
        items-center justify-center
        bg-[#10110F]
        text-[#DDD8CA]
        px-6
        font-inter
      "
    >
      <div className="w-full max-w-3xl text-center">

        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-[#939583]">
          BLACKMOTH / I18N TEST
        </p>

        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight">
          {t("title")}
        </h1>

        <p className="mt-6 text-lg text-[#DDD8CA]/70">
          {t("description")}
        </p>

        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[#939583]">
          {t("language")} — {locale}
        </p>

        <div className="mt-12 flex justify-center gap-3">

          <Link
            href="/i18n-test/en"
            aria-current={locale === "en" ? "page" : undefined}
            className={`
              border px-8 py-3
              text-sm transition-colors
              ${
                locale === "en"
                  ? "bg-[#DDD8CA] text-[#10110F] border-[#DDD8CA]"
                  : "border-[#DDD8CA]/30 hover:border-[#DDD8CA]"
              }
            `}
          >
            EN
          </Link>

          <Link
            href="/i18n-test/es"
            aria-current={locale === "es" ? "page" : undefined}
            className={`
              border px-8 py-3
              text-sm transition-colors
              ${
                locale === "es"
                  ? "bg-[#DDD8CA] text-[#10110F] border-[#DDD8CA]"
                  : "border-[#DDD8CA]/30 hover:border-[#DDD8CA]"
              }
            `}
          >
            ES
          </Link>

        </div>

        <Link
          href="/"
          className="mt-12 inline-block font-mono text-xs uppercase tracking-widest text-[#939583] hover:text-[#DDD8CA] transition-colors"
        >
          ← BLACKMOTH
        </Link>

      </div>
    </main>
  );
}
