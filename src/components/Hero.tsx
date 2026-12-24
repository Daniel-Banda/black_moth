
"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

export function Hero() {
  const t = useTranslations("Hero");

  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacityText = useTransform(
    scrollYProgress,
    [0, 0.6],
    [1, 0]
  );

  const yText = useTransform(
    scrollYProgress,
    [0, 0.6],
    [0, -60]
  );

  const opacityOverlay = useTransform(
    scrollYProgress,
    [0, 0.8],
    [0.35, 0.8]
  );

  const videoScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.08]
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#10110F]"
    >
      <section className="relative h-[100svh] w-full flex flex-col justify-between p-5 sm:p-8 md:p-14 overflow-hidden bg-[#10110F]">

        {/* Background video */}
        <motion.div
          style={{ scale: videoScale }}
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover brightness-90 contrast-110"
          >
            <source
              src="/videos/hero-showreel.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>

        {/* Dynamic dark overlay */}
        <motion.div
          style={{ opacity: opacityOverlay }}
          className="absolute inset-0 bg-[#10110F] pointer-events-none z-10"
        />

        {/* Film grain */}
        <div className="absolute inset-0 film-grain pointer-events-none z-10" />

        {/* Subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#10110F]/20 via-transparent to-[#10110F]/40 pointer-events-none z-10" />

        {/* Top spacer */}
        <div className="relative z-20 h-20" />

        {/* Main title */}
        <motion.div
          style={{
            opacity: opacityText,
            y: yText,
          }}
          className="relative z-20 text-center mx-auto px-1 sm:px-2 max-w-5xl w-full flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.4,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <h1 className="uppercase drop-shadow-2xl">
              <span className="font-metropolis text-[clamp(1.25rem,6.5vw,1.875rem)] md:text-7xl font-bold tracking-tighter text-[#E6E1D7] block">
                {t("headline")}
              </span>

              <span className="font-kiona text-[clamp(1rem,5vw,1.5rem)] md:text-5xl font-normal tracking-tighter text-[#E1DACB]/80 block -mt-1 sm:-mt-2 md:-mt-3">
                {t("headlineSecondary")}
              </span>
            </h1>
          </motion.div>
        </motion.div>

        {/* Bottom information */}
        <motion.div
          style={{ opacity: opacityText }}
          className="relative z-20 flex justify-between items-end w-full gap-3"
        >
          {/* Bottom left */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.8,
            }}
            className="flex items-center gap-1.5 sm:gap-2 text-[#E6E1D7]/60 font-mono text-[9px] sm:text-[10px] md:text-xs tracking-tight uppercase"
          >
            <span>{t("origin")}</span>

            <span className="w-3 sm:w-6 md:w-10 h-px bg-[#E6E1D7]/40 inline-block shrink-0" />

            <span>{t("reach")}</span>
          </motion.div>

          {/* Bottom right */}
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.8,
            }}
            href="#work"
            className="group flex items-center gap-1.5 sm:gap-3 font-mono text-[9px] sm:text-[10px] md:text-xs tracking-tight text-[#E6E1D7]/70 hover:text-[#E6E1D7] uppercase transition-colors duration-300"
          >
            <span className="border-b border-[#E6E1D7]/30 group-hover:border-[#E6E1D7] pb-1 transition-colors duration-300">
              {t("selectedWork")}
            </span>

            <span className="text-base shrink-0 group-hover:translate-y-1 transition-transform duration-300">
              ↓
            </span>
          </motion.a>
        </motion.div>

      </section>
    </div>
  );
}
