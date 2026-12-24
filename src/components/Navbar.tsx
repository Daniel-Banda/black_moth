
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MothLogo } from "./MothLogo";

export function Navbar({
  onOpenContact,
}: {
  onOpenContact: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);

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

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40
        transition-all duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        ${
          scrolled
            ? "bg-[#10110F]/80 backdrop-blur-lg border-b border-[#DDD8CA]/10 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
            : "bg-transparent border-b border-transparent py-6"
        }`}
    >
      <nav className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between">

        {/* LOGOTIPO — ENLACE A INICIO */}
        <Link
          href="/"
          className="flex items-center gap-3 text-[#DDD8CA] hover:opacity-85 transition-opacity shrink-0"
          aria-label="Black Moth - Inicio"
        >
          <MothLogo
            size={scrolled ? 29 : 33}
            className="text-[#DDD8CA] transition-all duration-300"
          />

          <span className="font-inter font-bold tracking-tight text-[18px] md:text-[20px] whitespace-nowrap">
            black moth<span className="text-[#873C22]">.</span>
          </span>
        </Link>

        {/* ENLACES DE NAVEGACIÓN */}
        <div className="hidden md:flex items-center gap-9 font-inter font-bold text-[14px] lg:text-[15px] uppercase tracking-[0.06em] text-[#DDD8CA]/85">

          <Link
            href="/"
            className="hover:text-[#DDD8CA] transition-colors duration-300"
          >
            Inicio
          </Link>

          <Link
            href="/work"
            className="hover:text-[#DDD8CA] transition-colors duration-300"
          >
            Videos
          </Link>

          <Link
            href="/work?tab=photos"
            className="hover:text-[#DDD8CA] transition-colors duration-300"
          >
            Fotos
          </Link>

        </div>

        {/* BOTÓN CONTACTO */}
        <button
          type="button"
          onClick={onOpenContact}
          className={`px-5 md:px-6 py-2.5 rounded-full
            font-inter font-bold
            text-[11px] md:text-[12px] lg:text-[13px]
            uppercase tracking-[0.06em]
            transition-all duration-300
            cursor-pointer shrink-0
            ${
              scrolled
                ? "bg-[#DDD8CA] text-[#10110F] hover:bg-[#873C22] hover:text-[#DDD8CA]"
                : "border border-[#DDD8CA]/35 text-[#DDD8CA] bg-transparent hover:bg-[#DDD8CA] hover:text-[#10110F]"
            }`}
        >
          Contact
        </button>

      </nav>
    </header>
  );
}
