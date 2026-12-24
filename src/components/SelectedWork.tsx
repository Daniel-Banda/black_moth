
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Play } from "lucide-react";

export interface Project {
  id: string;
  title: string;
  tag: string;
  client: string;
  year: string;
  location: string;
  description: string;
  vimeoUrl?: string;
}

/* DATOS PERMANENTES DE LOS PROYECTOS */

const projectData = [
  {
    id: "01",
    key: "brandFilm",
    year: "2026",
    vimeoUrl: "",
  },
  {
    id: "02",
    key: "hospitality",
    year: "2026",
    vimeoUrl: "",
  },
  {
    id: "03",
    key: "fpvCinema",
    year: "2026",
    vimeoUrl: "",
  },
  {
    id: "04",
    key: "realEstate",
    year: "2026",
    vimeoUrl: "",
  },
] as const;

export function SelectedWork() {
  const t = useTranslations("SelectedWork");

  const [selectedId, setSelectedId] = useState<string | null>(
    null
  );

  /* CONSTRUIR PROYECTOS EN EL IDIOMA ACTUAL */

  const projects: Project[] = projectData.map((project) => ({
    id: project.id,
    year: project.year,
    vimeoUrl: project.vimeoUrl,
    title: t(`projects.${project.key}.title`),
    tag: t(`projects.${project.key}.tag`),
    client: t(`projects.${project.key}.client`),
    location: t(`projects.${project.key}.location`),
    description: t(`projects.${project.key}.description`),
  }));

  const selected =
    projects.find((project) => project.id === selectedId) ?? null;

  return (
    <section
      id="work"
      className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-24 md:py-28"
    >

      {/* ENCABEZADO */}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="flex items-end justify-between mb-12 gap-4"
      >
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-[#939583] mb-2">
            {t("section")}
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-[#DDD8CA]">
            {t("heading")}
          </h2>
        </div>

        <p className="hidden md:block font-mono text-[11px] uppercase tracking-widest text-[#939583]">
          {t("hint")}
        </p>
      </motion.div>

      {/* GRID DE PROYECTOS */}

      <div className="grid md:grid-cols-2 gap-5 md:gap-6">
        {projects.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: index * 0.08,
            }}
            onClick={() => setSelectedId(item.id)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                event.preventDefault();
                setSelectedId(item.id);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`${t("hint")}: ${item.title}`}
            className="group relative aspect-[16/9] md:aspect-[21/10] w-full rounded-3xl bg-[#161714] border border-[#DDD8CA]/10 p-5 sm:p-6 md:p-8 flex flex-col justify-between overflow-hidden hover:border-[#414936] transition-all duration-500 cursor-pointer focus-visible:outline focus-visible:outline-[#DDD8CA]"
          >

            {/* HEADER DE TARJETA */}

            <div className="relative z-10 flex items-center justify-between gap-3 font-mono text-xs text-[#939583]">
              <span>{item.id}</span>

              <span className="px-3 py-1 rounded-full bg-[#252C22]/60 text-[#DDD8CA] text-[9px] sm:text-[10px] uppercase tracking-widest">
                {item.tag}
              </span>
            </div>

            {/* FOOTER DE TARJETA */}

            <div className="relative z-10 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] sm:text-[11px] text-[#939583] mb-1.5">
                  {item.client} — {item.year}
                </p>

                <h3 className="text-xl sm:text-2xl md:text-4xl font-bold text-[#DDD8CA] group-hover:translate-x-2 transition-transform duration-300">
                  {item.title}
                </h3>
              </div>

              <div className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-[#DDD8CA]/15 flex items-center justify-center text-[#DDD8CA] group-hover:bg-[#873C22] group-hover:border-[#873C22] transition-all duration-300 shrink-0">
                <ArrowUpRight size={18} />
              </div>
            </div>

            {/* RESPLANDOR */}

            <div className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#414936]/0 blur-3xl group-hover:bg-[#414936]/20 transition-all duration-700" />

          </motion.article>
        ))}
      </div>

      {/* BOTÓN VER MÁS */}

      <div className="mt-12 flex justify-center">
        <Link
          href="/work"
          className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#DDD8CA]/20 font-mono text-xs uppercase tracking-widest text-[#DDD8CA] hover:border-[#873C22] hover:bg-[#873C22] transition-all duration-300"
        >
          <span>{t("viewMore")}</span>

          <ArrowUpRight
            size={15}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </Link>
      </div>

      {/* MODAL CINEMATOGRÁFICO */}

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-[60] bg-[#10110F]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.96,
                y: 12,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
                y: 12,
              }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              className="w-full max-w-4xl max-h-[calc(100dvh-2rem)] md:max-h-[calc(100dvh-4rem)] rounded-3xl bg-[#161714] border border-[#DDD8CA]/15 overflow-y-auto overscroll-contain shadow-2xl"
            >

              {/* BARRA SUPERIOR */}

              <div className="flex items-center justify-between gap-4 px-5 sm:px-6 md:px-8 py-5 border-b border-[#DDD8CA]/10">
                <div className="flex items-center gap-3 font-mono text-xs text-[#939583]">
                  <span>{selected.id}</span>

                  <span className="text-[#414936]">/</span>

                  <span className="text-[#DDD8CA] uppercase tracking-widest">
                    {selected.title}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="p-2 rounded-full border border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer shrink-0"
                  aria-label={t("closeModal")}
                >
                  <X size={16} />
                </button>
              </div>

              {/* VIDEO */}

              <div className="relative aspect-video w-full bg-[#10110F] flex items-center justify-center">
                {selected.vimeoUrl ? (
                  <iframe
                    src={selected.vimeoUrl}
                    title={selected.title}
                    className="w-full h-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="text-center px-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 rounded-full border border-[#DDD8CA]/20 bg-[#252C22]/40 flex items-center justify-center text-[#DDD8CA]">
                      <Play
                        size={22}
                        className="ml-1"
                      />
                    </div>

                    <p className="font-mono text-xs uppercase tracking-widest text-[#939583]">
                      {t("comingSoon")}
                    </p>
                  </div>
                )}
              </div>

              {/* FICHA TÉCNICA */}

              <div className="p-5 sm:p-6 md:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">

                <p className="text-sm text-[#DDD8CA]/80 max-w-xl leading-relaxed">
                  {selected.description}
                </p>

                <div className="flex flex-wrap gap-4 sm:gap-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#939583] shrink-0">

                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">
                      {t("year")}
                    </span>

                    <span className="text-[#DDD8CA]">
                      {selected.year}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">
                      {t("location")}
                    </span>

                    <span className="text-[#DDD8CA]">
                      {selected.location}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">
                      {t("category")}
                    </span>

                    <span className="text-[#873C22]">
                      {selected.tag}
                    </span>
                  </div>

                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
