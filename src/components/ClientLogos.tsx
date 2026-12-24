
"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const clients = [
  {
    name: "NOMA STUDIO",
    logo: (
      <svg viewBox="0 0 180 40" className="h-6 md:h-7 w-auto fill-current">
        <rect x="0" y="10" width="20" height="20" rx="4" />
        <circle cx="10" cy="20" r="4" fill="#10110F" />
        <text x="30" y="26" className="font-sans font-bold text-[16px] tracking-[0.14em]">
          NOMA
        </text>
      </svg>
    ),
  },
  {
    name: "CASA SOLA",
    logo: (
      <svg viewBox="0 0 190 40" className="h-6 md:h-7 w-auto fill-current">
        <path d="M12 8 L24 20 L12 32 L0 20 Z" />
        <text x="34" y="25" className="font-mono font-medium text-[14px] tracking-[0.22em]">
          CASA SOLA
        </text>
      </svg>
    ),
  },
  {
    name: "VÉRTICE",
    logo: (
      <svg viewBox="0 0 180 40" className="h-6 md:h-7 w-auto fill-current">
        <path d="M0 10 L10 30 L20 10 H15 L10 21 L5 10 Z" />
        <text x="28" y="26" className="font-sans font-semibold text-[16px] tracking-[0.18em]">
          VÉRTICE
        </text>
      </svg>
    ),
  },
  {
    name: "AURA HOTEL",
    logo: (
      <svg viewBox="0 0 180 40" className="h-6 md:h-7 w-auto fill-current">
        <circle cx="12" cy="20" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <text x="30" y="26" className="font-sans font-light text-[16px] tracking-[0.28em]">
          AURA
        </text>
      </svg>
    ),
  },
  {
    name: "MONOLITO",
    logo: (
      <svg viewBox="0 0 200 40" className="h-6 md:h-7 w-auto fill-current">
        <rect x="0" y="8" width="6" height="24" />
        <rect x="10" y="14" width="6" height="18" />
        <rect x="20" y="8" width="6" height="24" />
        <text x="36" y="26" className="font-sans font-bold text-[14px] tracking-[0.2em]">
          MONOLITO
        </text>
      </svg>
    ),
  },
  {
    name: "KŌBŌ LAB",
    logo: (
      <svg viewBox="0 0 170 40" className="h-6 md:h-7 w-auto fill-current">
        <path d="M0 20 H20 M10 10 V30" stroke="currentColor" strokeWidth="3" />
        <text x="30" y="26" className="font-mono font-medium text-[15px] tracking-[0.2em]">
          KŌBŌ
        </text>
      </svg>
    ),
  },
];

export function ClientLogos() {
  const t = useTranslations("ClientLogos");

  // Duplicamos la lista para que el loop infinito no tenga cortes
  const duplicated = [...clients, ...clients];

  return (
    <section className="relative w-full bg-[#10110F] border-y border-[#DDD8CA]/10 py-10 overflow-hidden">

      {/* Gradientes laterales */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-[#10110F] to-transparent z-10" />

      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-[#10110F] to-transparent z-10" />

      <div className="flex flex-col gap-6">

        {/* Encabezado */}
        <p className="text-center font-mono text-[10px] tracking-[0.28em] uppercase text-[#939583]/70">
          {t("heading")}
        </p>

        {/* Carrusel infinito */}
        <div className="flex overflow-hidden group">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 28,
            }}
            className="flex shrink-0 items-center gap-16 md:gap-24 pr-16 md:pr-24 text-[#DDD8CA]/45 group-hover:[animation-play-state:paused]"
          >
            {duplicated.map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="shrink-0 hover:text-[#DDD8CA] transition-colors duration-300"
                title={client.name}
              >
                {client.logo}
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
