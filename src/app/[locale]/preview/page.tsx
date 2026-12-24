
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { routing } from "../../../i18n/routing";
import { Link } from "../../../i18n/navigation";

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

export default function PreviewPage({ params }: Props) {
  return (
    <Suspense fallback={<PreviewFallback />}>
      <PreviewContent params={params} />
    </Suspense>
  );
}

function PreviewFallback() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#10110F] text-[#DDD8CA]">
      <p className="font-mono text-xs uppercase tracking-[0.3em] animate-pulse">
        BLACKMOTH
      </p>
    </main>
  );
}

async function PreviewContent({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("Test");
  const nav = await getTranslations("Navbar");
  const footer = await getTranslations("Footer");

  return (
    <main
      lang={locale}
      className="min-h-screen flex flex-col items-center justify-center bg-[#10110F] text-[#DDD8CA] px-6"
    >
      <div className="w-full max-w-4xl text-center">

        <p className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-[#939583]">
          BLACKMOTH / LOCALIZED ROUTING
        </p>

        <nav className="mb-16 flex flex-wrap justify-center gap-6 text-sm text-[#DDD8CA]/70">
          <span>{nav("home")}</span>
          <span>{nav("work")}</span>
          <span>{nav("videos")}</span>
          <span>{nav("photography")}</span>
          <span>{nav("contact")}</span>
        </nav>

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
          {routing.locales.map((language) => (
            <Link
              key={language}
              href="/preview"
              locale={language}
              aria-current={
                locale === language ? "page" : undefined
              }
              className={`border px-8 py-3 text-sm transition-colors ${
                locale === language
                  ? "bg-[#DDD8CA] text-[#10110F] border-[#DDD8CA]"
                  : "border-[#DDD8CA]/30 hover:border-[#DDD8CA]"
              }`}
            >
              {language.toUpperCase()}
            </Link>
          ))}
        </div>

        <footer className="mt-20 border-t border-[#DDD8CA]/10 pt-8">
          <p className="text-2xl">
            {footer("headline")}{" "}
            <span className="italic">
              {footer("headlineAccent")}
            </span>
          </p>

          <p className="mt-4 font-mono text-xs tracking-widest text-[#939583]">
            {footer("tagline")}
          </p>

          <p className="mt-4 text-sm text-[#DDD8CA]/50">
            {footer("location")}
          </p>
        </footer>

      </div>
    </main>
  );
}
