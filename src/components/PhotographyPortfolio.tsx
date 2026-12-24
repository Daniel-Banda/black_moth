
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

export interface PhotoItem {
  id: string;
  title: string;
  category: "Architecture" | "Hospitality" | "Editorial";
  location: string;
  year: string;
  gear: string;
  imageUrl?: string;
  aspectClass: string;
}

/* DATOS PERMANENTES DE LAS FOTOGRAFÍAS */

const photoData = [
  {
    id: "01",
    key: "concreteShadow",
    category: "Architecture",
    year: "2026",
    gear: "Sony a6700 • 24mm",
    imageUrl: "",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "02",
    key: "morningStillness",
    category: "Hospitality",
    year: "2026",
    gear: "Sony a6700 • 35mm",
    imageUrl: "",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "03",
    key: "warmMinimalism",
    category: "Architecture",
    year: "2026",
    gear: "Sony a6700 • 18mm",
    imageUrl: "",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "04",
    key: "afterDusk",
    category: "Editorial",
    year: "2026",
    gear: "Sony a6700 • 50mm",
    imageUrl: "",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "05",
    key: "courtyardGeometry",
    category: "Architecture",
    year: "2026",
    gear: "Sony a6700 • 24mm",
    imageUrl: "",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "06",
    key: "coastalTexture",
    category: "Hospitality",
    year: "2026",
    gear: "Sony a6700 • 35mm",
    imageUrl: "",
    aspectClass: "aspect-[16/10]",
  },
] as const;

/* IDENTIFICADORES INTERNOS DE CATEGORÍAS */

const categories = [
  "All",
  "Architecture",
  "Hospitality",
  "Editorial",
] as const;

export function PhotographyPortfolio() {
  const t = useTranslations("PhotographyPortfolio");

  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");

  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  /* CONSTRUIR FOTOGRAFÍAS EN EL IDIOMA ACTUAL */

  const photos: PhotoItem[] = photoData.map((photo) => ({
    id: photo.id,
    title: t(`photos.${photo.key}.title`),
    category: photo.category,
    location: t(`photos.${photo.key}.location`),
    year: photo.year,
    gear: photo.gear,
    imageUrl: photo.imageUrl,
    aspectClass: photo.aspectClass,
  }));

  /* FILTRADO */

  const filtered =
    activeCategory === "All"
      ? photos
      : photos.filter(
          (photo) => photo.category === activeCategory
        );

  /* NAVEGACIÓN DEL LIGHTBOX */

  const handlePrev = (event: React.MouseEvent) => {
    event.stopPropagation();

    setSelectedIndex((current) => {
      if (current === null || filtered.length === 0) {
        return null;
      }

      return (
        (current - 1 + filtered.length) %
        filtered.length
      );
    });
  };

  const handleNext = (event: React.MouseEvent) => {
    event.stopPropagation();

    setSelectedIndex((current) => {
      if (current === null || filtered.length === 0) {
        return null;
      }

      return (current + 1) % filtered.length;
    });
  };

  const selectedPhoto =
    selectedIndex !== null
      ? filtered[selectedIndex] ?? null
      : null;

  return (
    <section
      id="photography"
      className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-24 md:py-28 border-t border-[#DDD8CA]/10"
    >

      {/* ENCABEZADO Y FILTROS */}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
      >
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-[#939583] mb-2">
            {t("section")}
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-[#DDD8CA]">
            {t("heading")}
          </h2>
        </div>

        {/* FILTROS */}

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={`px-3 sm:px-4 py-1.5 rounded-full font-mono text-[9px] sm:text-[10px] uppercase tracking-widest transition-all cursor-pointer border ${
                activeCategory === category
                  ? "bg-[#DDD8CA] text-[#10110F] border-[#DDD8CA]"
                  : "border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#414936]"
              }`}
            >
              {t(`categories.${category}`)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* GRID MASONRY */}

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 md:gap-6 space-y-5 md:space-y-6">
        {filtered.map((photo, index) => (
          <motion.article
            key={photo.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: index * 0.05,
            }}
            onClick={() => setSelectedIndex(index)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                event.preventDefault();
                setSelectedIndex(index);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`${t("openPhoto")}: ${photo.title}`}
            className={`group relative break-inside-avoid ${photo.aspectClass} w-full rounded-3xl overflow-hidden bg-[#161714] border border-[#DDD8CA]/10 hover:border-[#414936] transition-all duration-500 cursor-pointer focus-visible:outline focus-visible:outline-[#DDD8CA]`}
          >

            {/* IMAGEN O PLACEHOLDER */}

            {photo.imageUrl ? (
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1b1d18] to-[#10110F]">

                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#939583]/60 mb-2">
                  {t(`categories.${photo.category}`)}
                </span>

                <p className="font-mono text-[11px] text-[#DDD8CA]/40">
                  {t("comingSoon")}
                </p>

              </div>
            )}

            {/* OVERLAY */}

            <div className="absolute inset-0 bg-gradient-to-t from-[#10110F]/90 via-[#10110F]/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-400 p-5 sm:p-6 flex flex-col justify-between">

              <div className="flex justify-between items-center gap-3 font-mono text-[10px] text-[#DDD8CA]/80">
                <span>{photo.id}</span>

                <span className="px-2.5 py-1 rounded-full bg-[#252C22]/80 tracking-widest uppercase">
                  {t(`categories.${photo.category}`)}
                </span>
              </div>

              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] text-[#939583] uppercase tracking-widest">
                    {photo.location} — {photo.year}
                  </p>

                  <h3 className="text-xl font-bold text-[#DDD8CA] mt-0.5">
                    {photo.title}
                  </h3>
                </div>

                <div className="w-9 h-9 rounded-full bg-[#873C22] flex items-center justify-center text-[#DDD8CA] shrink-0">
                  <ArrowUpRight size={16} />
                </div>
              </div>

            </div>
          </motion.article>
        ))}
      </div>

      {/* BOTÓN GALERÍA COMPLETA */}

      <div className="mt-14 flex justify-center">
        <Link
          href="/work?tab=photos"
          className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 rounded-full border border-[#DDD8CA]/20 font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#DDD8CA] hover:border-[#873C22] hover:bg-[#873C22] transition-all duration-300"
        >
          <span>{t("viewGallery")}</span>

          <ArrowUpRight
            size={15}
            className="shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </Link>
      </div>

      {/* LIGHTBOX A PANTALLA COMPLETA */}

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
            className="fixed inset-0 z-[60] bg-[#10110F]/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-8 overflow-y-auto overscroll-contain"
          >

            {/* BARRA SUPERIOR */}

            <div className="flex items-center justify-between gap-4 w-full max-w-6xl mx-auto shrink-0">

              <div className="font-mono text-[10px] sm:text-xs text-[#939583]">
                <span className="text-[#DDD8CA]">
                  {selectedPhoto.id}
                </span>

                <span className="mx-2 text-[#414936]">
                  /
                </span>

                <span className="uppercase tracking-widest">
                  {selectedPhoto.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="p-2.5 rounded-full border border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer shrink-0"
                aria-label={t("closePhoto")}
              >
                <X size={18} />
              </button>

            </div>

            {/* IMAGEN CENTRAL Y CONTROLES */}

            <div className="relative flex-1 min-h-0 flex items-center justify-center my-4 max-w-6xl w-full mx-auto">

              {/* ANTERIOR */}

              <button
                type="button"
                onClick={handlePrev}
                disabled={filtered.length <= 1}
                className="absolute left-0 md:-left-4 z-10 p-2.5 md:p-3 rounded-full bg-[#161714]/80 border border-[#DDD8CA]/15 text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-default"
                aria-label={t("previous")}
              >
                <ChevronLeft size={20} />
              </button>

              {/* FOTOGRAFÍA */}

              <motion.div
                key={selectedPhoto.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                onClick={(event) => event.stopPropagation()}
                className="w-full max-h-[70dvh] flex items-center justify-center"
              >
                {selectedPhoto.imageUrl ? (
                  <img
                    src={selectedPhoto.imageUrl}
                    alt={selectedPhoto.title}
                    className="max-h-[70dvh] max-w-full w-auto rounded-2xl object-contain"
                  />
                ) : (
                  <div className="w-full max-w-2xl aspect-[16/10] rounded-3xl border border-[#DDD8CA]/15 bg-[#161714] flex flex-col items-center justify-center text-center px-12 py-6 md:p-8">

                    <p className="font-mono text-[9px] sm:text-xs uppercase tracking-widest text-[#939583] mb-2">
                      {t(
                        `categories.${selectedPhoto.category}`
                      )}{" "}
                      — {selectedPhoto.location}
                    </p>

                    <p className="text-xl sm:text-2xl font-bold text-[#DDD8CA]">
                      {selectedPhoto.title}
                    </p>

                  </div>
                )}
              </motion.div>

              {/* SIGUIENTE */}

              <button
                type="button"
                onClick={handleNext}
                disabled={filtered.length <= 1}
                className="absolute right-0 md:-right-4 z-10 p-2.5 md:p-3 rounded-full bg-[#161714]/80 border border-[#DDD8CA]/15 text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-default"
                aria-label={t("next")}
              >
                <ChevronRight size={20} />
              </button>

            </div>

            {/* PIE DE FOTO TÉCNICO */}

            <div className="flex flex-wrap items-center justify-between gap-3 md:gap-4 w-full max-w-6xl mx-auto font-mono text-[9px] sm:text-[11px] uppercase tracking-widest text-[#939583] border-t border-[#DDD8CA]/10 pt-4 shrink-0">

              <span>{selectedPhoto.gear}</span>

              <span>
                {selectedPhoto.location} •{" "}
                {selectedPhoto.year}
              </span>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
