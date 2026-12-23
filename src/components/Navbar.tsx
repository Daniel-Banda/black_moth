"use client";
import { useEffect, useState } from "react";
import { MothLogo } from "./MothLogo";

export function Navbar({ onOpenContact }: { onOpenContact: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#10110F]/80 backdrop-blur-md border-b border-[#DDD8CA]/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Logo geométrico + Nombre */}
        <a
          href="#"
          className="flex items-center gap-3 text-xl font-bold tracking-tight text-[#DDD8CA]"
        >
          <MothLogo size={30} className="text-[#DDD8CA]" />
          <span>
            black moth<span className="text-[#873C22]">.</span>
          </span>
        </a>

        {/* Menú minimalista sin Insights */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs tracking-widest uppercase text-[#939583]">
          <a href="#work" className="hover:text-[#DDD8CA] transition-colors">
            Work
          </a>
          <button
            onClick={onOpenContact}
            className="px-5 py-2.5 rounded-full bg-[#873C22] text-[#DDD8CA] hover:bg-[#a04829] transition-colors cursor-pointer"
          >
            Let&apos;s create
          </button>
        </nav>
      </div>
    </header>
  );
}