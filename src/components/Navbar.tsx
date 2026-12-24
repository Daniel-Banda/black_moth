
"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

import { MothLogo } from "./MothLogo";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const t = useTranslations("Navbar");
  const locale = useLocale();
  const pathname = usePathname();

  const navigation = [
    { label: t("home"), href: "/" },
    { label: t("videos"), href: "/work" },
    { label: t("photography"), href: "/work?tab=photos" },
    { label: t("contact"), href: "/contact" },
  ];

  /* DETECTAR SCROLL */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  /* CERRAR AL CAMBIAR DE PÁGINA O IDIOMA */

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, locale]);

  /* BLOQUEAR SCROLL */

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  /* CERRAR CON ESCAPE */

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  /* CERRAR AL REGRESAR A ESCRITORIO */

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");

    const handleResize = () => {
      if (media.matches) {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () =>
      media.removeEventListener("change", handleResize);
  }, []);

  return (
    <>
      {/* NAVBAR PRINCIPAL */}

      <header
        className={`fixed top-0 inset-x-0 z-50
          transition-all duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          ${
            menuOpen
              ? "bg-[#10110F] border-b border-[#DDD8CA]/10 py-4"
              : scrolled
                ? "bg-[#10110F]/80 backdrop-blur-lg border-b border-[#DDD8CA]/10 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
                : "bg-transparent border-b border-transparent py-6"
          }`}
      >
        <nav
          className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-10 flex items-center justify-between gap-3"
          aria-label={t("navigation")}
        >
          {/* LOGOTIPO */}

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 sm:gap-3 text-[#DDD8CA] hover:opacity-85 transition-opacity shrink-0"
            aria-label={`Black Moth - ${t("home")}`}
          >
            <MothLogo
              size={scrolled || menuOpen ? 29 : 33}
              className="text-[#DDD8CA] transition-all duration-300"
            />

            <span className="font-inter font-bold tracking-tight text-[16px] sm:text-[18px] md:text-[20px] whitespace-nowrap">
              black moth
              <span className="text-[#873C22]">.</span>
            </span>
          </Link>

          {/* NAVEGACIÓN DE ESCRITORIO */}

          <div className="hidden md:flex items-center gap-5 lg:gap-9 font-inter font-bold text-[13px] lg:text-[15px] uppercase tracking-[0.06em] text-[#DDD8CA]/85">

            <Link
              href="/"
              className="hover:text-[#DDD8CA] transition-colors duration-300"
            >
              {t("home")}
            </Link>

            <Link
              href="/work"
              className="hover:text-[#DDD8CA] transition-colors duration-300"
            >
              {t("videos")}
            </Link>

            <Link
              href="/work?tab=photos"
              className="hover:text-[#DDD8CA] transition-colors duration-300"
            >
              {t("photography")}
            </Link>

          </div>

          {/* CONTROLES DERECHOS */}

          <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 shrink-0">

            <LanguageSwitcher />

            {/* CONTACTO - ESCRITORIO */}

            <Link
              href="/contact"
              className={`hidden md:inline-flex items-center justify-center
                px-6 py-2.5 rounded-full
                font-inter font-bold
                text-[12px] lg:text-[13px]
                uppercase tracking-[0.06em]
                transition-all duration-300
                cursor-pointer shrink-0
                ${
                  scrolled
                    ? "bg-[#DDD8CA] text-[#10110F] hover:bg-[#873C22] hover:text-[#DDD8CA]"
                    : "border border-[#DDD8CA]/35 text-[#DDD8CA] bg-transparent hover:bg-[#DDD8CA] hover:text-[#10110F]"
                }`}
            >
              {t("contact")}
            </Link>

            {/* HAMBURGUESA - MÓVIL */}

            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              aria-label={
                menuOpen ? t("closeMenu") : t("openMenu")
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="relative flex md:hidden w-11 h-11 items-center justify-center cursor-pointer rounded-full focus-visible:outline focus-visible:outline-[#DDD8CA]"
            >
              <span
                className={`absolute h-[1.5px] bg-[#DDD8CA]
                  transition-all duration-500
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  ${
                    menuOpen
                      ? "w-6 translate-y-0 rotate-45"
                      : "w-7 -translate-y-[4px]"
                  }`}
              />

              <span
                className={`absolute h-[1.5px] bg-[#DDD8CA]
                  transition-all duration-500
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  ${
                    menuOpen
                      ? "w-6 translate-y-0 -rotate-45"
                      : "w-5 translate-x-1 translate-y-[4px]"
                  }`}
              />
            </button>

          </div>
        </nav>
      </header>

      {/* MENÚ MÓVIL FULLSCREEN */}

      <div
        id="mobile-navigation"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[45] md:hidden
          bg-[#10110F] text-[#DDD8CA]
          overflow-y-auto overscroll-contain
          transition-[opacity,transform,visibility]
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          ${
            menuOpen
              ? "visible opacity-100 translate-y-0"
              : "invisible opacity-0 -translate-y-4 pointer-events-none"
          }`}
      >
        <div
          className="relative flex flex-col min-h-[100dvh] px-6 pt-28 pb-8"
          style={{
            paddingBottom:
              "max(2rem, env(safe-area-inset-bottom))",
          }}
        >

          {/* ENCABEZADO */}

          <div
            className={`border-t border-[#DDD8CA]/15 pt-6 mb-8
              transition-all duration-500
              ${
                menuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
          >
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#DDD8CA]/40">
              01 / {t("navigation")}
            </p>
          </div>

          {/* ENLACES PRINCIPALES */}

          <nav
            aria-label={t("navigation")}
            className="flex flex-col"
          >
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`group flex items-center gap-3
                  py-5 border-b border-[#DDD8CA]/10
                  transition-all duration-500
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  ${
                    menuOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                style={{
                  transitionDelay: menuOpen
                    ? `${100 + index * 70}ms`
                    : "0ms",
                }}
              >

                {/* NUMERACIÓN */}

                <span className="font-mono text-[10px] text-[#873C22] tracking-widest shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* TÍTULO */}

                <span className="font-inter font-semibold text-[clamp(1.65rem,7vw,3rem)] tracking-[-0.045em] leading-tight group-hover:text-[#873C22] transition-colors duration-300">
                  {item.label}
                </span>

                {/* FLECHA */}

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="ml-auto shrink-0 text-[#DDD8CA]/40 group-hover:text-[#873C22] group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300"
                >
                  <path
                    d="M5 19L19 5M5 5H19V19"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

              </Link>
            ))}
          </nav>

          {/* PARTE INFERIOR */}

          <div
            className={`mt-auto pt-12
              transition-all duration-700
              ${
                menuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            style={{
              transitionDelay: menuOpen ? "400ms" : "0ms",
            }}
          >

            {/* REDES SOCIALES */}

            <div className="flex flex-wrap items-center gap-6 mb-8">
              <a
                href="https://instagram.com/blackmoth.mx"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#DDD8CA]/60 hover:text-[#DDD8CA] transition-colors"
              >
                Instagram ↗
              </a>

              <a
                href="https://vimeo.com/blackmothmx"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#DDD8CA]/60 hover:text-[#DDD8CA] transition-colors"
              >
                Vimeo ↗
              </a>
            </div>

            {/* FIRMA DE MARCA */}

            <div className="border-t border-[#DDD8CA]/15 pt-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-inter font-semibold text-sm tracking-tight">
                  Different by{" "}
                  <span className="font-script font-normal text-2xl">
                    instinct.
                  </span>
                </p>

                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.15em] text-[#DDD8CA]/35">
                  Colima, Mexico
                </p>
              </div>

              <MothLogo
                size={36}
                className="text-[#DDD8CA]/40 shrink-0"
              />
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
