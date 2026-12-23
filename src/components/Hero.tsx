"use client";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#10110F]">
      {/* Video de fondo */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      >
        <source src="/videos/hero-showreel.mp4" type="video/mp4" />
      </video>

      {/* Gradiente sutil para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#10110F]/60 via-transparent to-[#10110F]" />
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Contenido central */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#939583] mb-6"
        >
          Independent Creative House / Mexico
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="text-center uppercase text-[#DDD8CA]"
        >
          <span className="block font-sans font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[0.01em] leading-none">
            A visual language
          </span>
          <span className="block font-[family-name:var(--font-kiona)] font-light text-xl sm:text-3xl md:text-4xl lg:text-[2.6rem] tracking-[0.08em] text-[#DDD8CA]/80 mt-3 leading-none">
            For spaces &amp; brands
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <a
            href="#work"
            className="px-7 py-3 rounded-full border border-[#DDD8CA]/25 text-xs font-mono uppercase tracking-widest hover:border-[#414936] hover:bg-[#252C22]/40 transition-all"
          >
            Selected Work
          </a>
        </motion.div>
      </div>
    </section>
  );
}