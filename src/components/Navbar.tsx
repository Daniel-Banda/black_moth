"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MothLogo } from "./MothLogo";

export function Navbar({ onOpenContact }: { onOpenContact: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "bg-[#10110F]/80 backdrop-blur-lg border-b border-[#DDD8CA]/10 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          : "bg-transparent border-b border-transparent py-6"
      }`}
    >
      <nav className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between">
        {/* Logo -> Inicio */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#DDD8CA] hover:opacity-85 transition-opacity"
        >
          <MothLogo size={scrolled ? 22 : 25} className="text-[#DDD8CA] transition-all duration-300" />
          <span className="font-sans font-bold tracking-tight text-sm md:text-[15px]">
            black moth<span className="text-[#873C22]">.</span>
          </span>
        </Link>

        {/* Enlaces principales */}
        <div className="hidden md:flex items-center gap-8 font-mono text-[11px] uppercase tracking-widest text-[#DDD8CA]/75">
          <Link href="/" className="hover:text-[#DDD8CA] transition-colors">
            Inicio
          </Link>
          <Link
            href="/work"
            className="hover:text-[#DDD8CA] transition-colors"
          >
            Videos
          </Link>
          <Link
            href="/work?tab=photos"
            className="hover:text-[#DDD8CA] transition-colors"
          >
            Fotos
          </Link>
        </div>

        {/* Botón Contacto */}
        <button
          onClick={onOpenContact}
          className={`px-5 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest transition-all duration-300 cursor-pointer ${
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