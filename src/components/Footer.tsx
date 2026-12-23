
"use client";

import { useEffect, useState } from "react";
import { MothLogo } from "./MothLogo";

export function Footer({ onOpenContact }: { onOpenContact: () => void }) {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-[#DDD8CA]/10 bg-[#10110F] pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Parte superior: CTA grande */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-20 border-b border-[#DDD8CA]/10">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-[#939583] mb-4">
              02 / Contact
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#DDD8CA] leading-tight">
              Different by{" "}
              <span className="font-script font-normal text-5xl md:text-7xl text-[#DDD8CA]">
                instinct.
              </span>
            </h2>
          </div>

          <button
            onClick={onOpenContact}
            className="w-fit px-8 py-4 rounded-full bg-[#873C22] text-[#DDD8CA] font-mono text-xs uppercase tracking-widest hover:bg-[#a04829] transition-colors cursor-pointer"
          >
            Let&apos;s create
          </button>
        </div>

        {/* Parte inferior: links y créditos */}
        <div className="pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono text-xs text-[#939583]">
          <div className="flex items-center gap-3 text-[#DDD8CA]">
            <MothLogo size={26} className="text-[#DDD8CA]" />
            <span className="font-sans font-bold tracking-tight text-sm">
              black moth<span className="text-[#873C22]">.</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 uppercase tracking-widest text-[11px]">
            <a
              href="mailto:hola@blackmoth.studio"
              className="hover:text-[#DDD8CA] transition-colors"
            >
              hola@blackmoth.studio
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#DDD8CA] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://vimeo.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#DDD8CA] transition-colors"
            >
              Vimeo
            </a>
          </div>

          <p className="text-[11px] text-[#939583]/70">
            © {year ?? 2027} black moth. — México
          </p>
        </div>
      </div>

      {/* Marca de agua gigante y sutil en el fondo */}
      <div className="pointer-events-none select-none flex justify-center mt-8 opacity-[0.04]">
        <MothLogo size={520} className="text-[#DDD8CA]" />
      </div>
    </footer>
  );
}
