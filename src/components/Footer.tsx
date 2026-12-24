
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MothLogo } from "./MothLogo";

export function Footer() {
  const t = useTranslations("Footer");
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  function openCookiePreferences() {
    window.dispatchEvent(
      new Event("blackmoth:cookie-preferences")
    );
  }

  return (
    <footer className="border-t border-[#10110F]/10 bg-[#DDD8CA] text-[#10110F] pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Parte superior: CTA grande */}

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-16 border-b border-[#10110F]/15">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-[#10110F]/60 mb-4">
              {t("section")}
            </p>

            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#10110F] leading-tight">
              {t("headline")}{" "}
              <span className="font-script font-normal text-5xl md:text-7xl text-[#10110F]">
                {t("headlineAccent")}
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-block w-fit px-8 py-4 rounded-full bg-[#873C22] text-[#DDD8CA] font-mono text-xs uppercase tracking-widest hover:bg-[#10110F] transition-colors cursor-pointer"
          >
            {t("cta")}
          </Link>
        </div>

        {/* Parte media: Enlaces organizados por columnas */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-10 py-14 border-b border-[#10110F]/15">

          {/* Columna 1: Navegación */}

          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#10110F]/50 mb-4">
              {t("sitemap")}
            </p>

            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#873C22] transition-colors"
                >
                  {t("home")}
                </Link>
              </li>

              <li>
                <Link
                  href="/work"
                  className="hover:text-[#873C22] transition-colors"
                >
                  {t("videos")}
                </Link>
              </li>

              <li>
                <Link
                  href="/work?tab=photos"
                  className="hover:text-[#873C22] transition-colors"
                >
                  {t("photography")}
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#873C22] transition-colors cursor-pointer"
                >
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 2: Redes */}

          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#10110F]/50 mb-4">
              {t("socials")}
            </p>

            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a
                  href="https://instagram.com/blackmoth.mx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#873C22] transition-colors"
                >
                  Instagram
                </a>
              </li>

              <li>
                <a
                  href="https://vimeo.com/blackmothmx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#873C22] transition-colors"
                >
                  Vimeo
                </a>
              </li>

              {/*
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#873C22] transition-colors"
                >
                  YouTube
                </a>
              </li>

              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#873C22] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              */}
            </ul>
          </div>

          {/* Columna 3: Contacto */}

          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#10110F]/50 mb-4">
              {t("contact")}
            </p>

            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a
                  href="mailto:blackmoth.inbox@gmail.com"
                  className="block break-all hover:text-[#873C22] transition-colors"
                >
                  blackmoth.inbox@gmail.com
                </a>
              </li>

              <li className="text-[#10110F]/70 font-normal">
                {t("location")}
              </li>
            </ul>
          </div>

          {/* Columna 4: Legales */}

          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#10110F]/50 mb-4">
              {t("legal")}
            </p>

            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link
                  href="/privacidad"
                  className="hover:text-[#873C22] transition-colors"
                >
                  {t("privacy")}
                </Link>
              </li>

              <li>
                <Link
                  href="/terminos"
                  className="hover:text-[#873C22] transition-colors"
                >
                  {t("terms")}
                </Link>
              </li>

              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="cursor-pointer text-left hover:text-[#873C22] transition-colors focus-visible:outline focus-visible:outline-offset-4"
                >
                  {t("cookies")}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Parte inferior: Marca y copyright */}

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#10110F]/65">
          <div className="flex items-center gap-3 text-[#10110F]">
            <MothLogo
              size={24}
              className="text-[#10110F]"
            />

            <span className="font-sans font-bold tracking-tight text-sm">
              black moth
              <span className="text-[#873C22]">.</span>
            </span>
          </div>

          <p>
            © {year ?? 2026} black moth. — {t("tagline")}
          </p>
        </div>
      </div>
    </footer>
  );
}
