"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { projectData, photoData, photoCategories } from "@/data/portfolio";
import type { Project } from "@/components/SelectedWork";
import type { PhotoItem } from "@/components/PhotographyPortfolio";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Play,
  ChevronLeft,
  ChevronRight,
  Film,
  Camera,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

type PhotoCategory = (typeof photoCategories)[number];

function WorkContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("Work");
  const tv = useTranslations("SelectedWork");
  const tp = useTranslations("PhotographyPortfolio");
  const activeTab = searchParams.get("tab") === "photos" ? "photos" : "videos";
  const [activePhotoCategory, setActivePhotoCategory] = useState<PhotoCategory>("All");
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  const videoProjects: Project[] = projectData.map((p) => ({
    ...p,
    title: tv(`projects.${p.key}.title`),
    tag: tv(`projects.${p.key}.tag`),
    client: tv(`projects.${p.key}.client`),
    location: tv(`projects.${p.key}.location`),
    description: tv(`projects.${p.key}.description`),
  }));
  const photoProjects: PhotoItem[] = photoData.map((p) => ({
    ...p,
    title: tp(`photos.${p.key}.title`),
    location: tp(`photos.${p.key}.location`),
  }));
  const selectedVideo = activeTab === "videos"
    ? videoProjects.find((p) => p.id === selectedVideoId) ?? null
    : null;

  function changeTab(tab: "videos" | "photos") {
    setSelectedVideoId(null);
    setSelectedPhotoIdx(null);
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    router.replace(`${pathname}?${params.toString()}${window.location.hash}`, { scroll: false });
  }

  // Fotos filtradas según la categoría seleccionada
  const filteredPhotos =
    activePhotoCategory === "All"
      ? photoProjects
      : photoProjects.filter((photo) => photo.category === activePhotoCategory);

  const selectedPhoto =
    activeTab === "photos" && selectedPhotoIdx !== null ? filteredPhotos[selectedPhotoIdx] ?? null : null;

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIdx === null) return;
    setSelectedPhotoIdx(
      (selectedPhotoIdx - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIdx === null) return;
    setSelectedPhotoIdx((selectedPhotoIdx + 1) % filteredPhotos.length);
  };

  return (
    <main className="min-h-screen bg-[#10110F] text-[#DDD8CA]">
      <Navbar />

      {/* Encabezado de la página */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 pt-36 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#DDD8CA]/10">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-[#939583] mb-3">
              {t("archive", { year: 2026 })}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#DDD8CA]">
              {tv("heading")}
            </h1>
          </div>

          {/* Selector principal Videos / Fotos */}
          <div className="inline-flex items-center p-1.5 rounded-full bg-[#161714] border border-[#DDD8CA]/15 w-fit">
            <button
              onClick={() => {
                changeTab("videos");
              }}
              className={`relative flex items-center gap-2 px-3 sm:px-6 py-2.5 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-widest transition-colors cursor-pointer ${
                activeTab === "videos"
                  ? "text-[#10110F]"
                  : "text-[#939583] hover:text-[#DDD8CA]"
              }`}
            >
              {activeTab === "videos" && (
                <motion.span
                  layoutId="workTabPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#DDD8CA]"
                />
              )}
              <Film size={14} className="relative z-10" />
              <span className="relative z-10">
                {t("videos", { count: videoProjects.length })}
              </span>
            </button>

            <button
              onClick={() => {
                changeTab("photos");
              }}
              className={`relative flex items-center gap-2 px-3 sm:px-6 py-2.5 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-widest transition-colors cursor-pointer ${
                activeTab === "photos"
                  ? "text-[#10110F]"
                  : "text-[#939583] hover:text-[#DDD8CA]"
              }`}
            >
              {activeTab === "photos" && (
                <motion.span
                  layoutId="workTabPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#DDD8CA]"
                />
              )}
              <Camera size={14} className="relative z-10" />
              <span className="relative z-10">
                {t("photos", { count: photoProjects.length })}
              </span>
            </button>
          </div>
        </div>

        {/* Contenido dinámico según la pestaña */}
        <div className="pt-10">
          <AnimatePresence mode="wait">
            {activeTab === "videos" ? (
              <motion.div
                key="videos-grid"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="grid md:grid-cols-2 gap-6 pt-2"
              >
                {videoProjects.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => setSelectedVideoId(item.id)}
                    className="group relative aspect-[16/9] md:aspect-[21/10] w-full rounded-3xl bg-[#161714] border border-[#DDD8CA]/10 p-6 md:p-8 flex flex-col justify-between overflow-hidden hover:border-[#414936] transition-all duration-500 cursor-pointer"
                  >
                    <div className="relative z-10 flex items-center justify-between font-mono text-xs text-[#939583]">
                      <span>{item.id}</span>
                      <span className="px-3 py-1 rounded-full bg-[#252C22]/60 text-[#DDD8CA] text-[10px] uppercase tracking-widest">
                        {item.tag}
                      </span>
                    </div>

                    <div className="relative z-10 flex items-end justify-between">
                      <div>
                        <p className="font-mono text-[11px] text-[#939583] mb-1.5">
                          {item.client} — {item.year}
                        </p>
                        <h3 className="text-2xl md:text-4xl font-bold text-[#DDD8CA] group-hover:translate-x-2 transition-transform duration-300">
                          {item.title}
                        </h3>
                      </div>

                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-[#DDD8CA]/15 flex items-center justify-center text-[#DDD8CA] group-hover:bg-[#873C22] group-hover:border-[#873C22] transition-all duration-300 shrink-0">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>

                    <div className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#414936]/0 blur-3xl group-hover:bg-[#414936]/20 transition-all duration-700" />
                  </article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="photos-section"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                {/* Submenú de categorías de fotografía */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                  <div className="flex flex-wrap items-center gap-2">
                    {photoCategories.map((cat) => {
                      const count =
                        cat === "All"
                          ? photoProjects.length
                          : photoProjects.filter((p) => p.category === cat).length;
                      const isActive = activePhotoCategory === cat;

                      return (
                        <button
                          key={cat}
                          onClick={() => {
                            setActivePhotoCategory(cat);
                            setSelectedPhotoIdx(null);
                          }}
                          className={`relative px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-all cursor-pointer ${
                            isActive
                              ? "border-[#873C22] bg-[#873C22] text-[#DDD8CA]"
                              : "border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#414936]"
                          }`}
                        >
                          {tp(`categories.${cat}`)}{" "}
                          <span className={isActive ? "text-[#DDD8CA]/80" : "text-[#939583]/60"}>
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#939583]">
                    {t("showingPhotos", { count: filteredPhotos.length })}
                  </p>
                </div>

                {/* Grid de fotografías filtrado */}
                <motion.div
                  layout
                  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredPhotos.map((photo, index) => (
                      <motion.article
                        key={photo.id}
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => setSelectedPhotoIdx(index)}
                        className="group relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-[#161714] border border-[#DDD8CA]/10 hover:border-[#414936] transition-all duration-500 cursor-pointer"
                      >
                        {photo.imageUrl ? (
                          <img
                            src={photo.imageUrl}
                            alt={photo.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1b1d18] to-[#10110F]">
                            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#939583]/60 mb-2">
                              {tp(`categories.${photo.category}`)}
                            </span>
                            <p className="font-mono text-[11px] text-[#DDD8CA]/40">
                              {tp("comingSoon")}
                            </p>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-[#10110F]/90 via-[#10110F]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 p-6 flex flex-col justify-between">
                          <div className="flex justify-between items-center font-mono text-[10px] text-[#DDD8CA]/80">
                            <span>{photo.id}</span>
                            <span className="px-2.5 py-1 rounded-full bg-[#252C22]/80 tracking-widest uppercase">
                              {tp(`categories.${photo.category}`)}
                            </span>
                          </div>

                          <div className="flex items-end justify-between">
                            <div>
                              <p className="font-mono text-[10px] text-[#939583] uppercase tracking-widest">
                                {photo.location} — {photo.year}
                              </p>
                              <h3 className="text-xl font-bold text-[#DDD8CA] mt-0.5">
                                {photo.title}
                              </h3>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-[#873C22] flex items-center justify-center text-[#DDD8CA]">
                              <ArrowUpRight size={16} />
                            </div>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Footer />

      {/* Modal de Video */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideoId(null)}
            className="fixed inset-0 z-[60] bg-[#10110F]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl bg-[#161714] border border-[#DDD8CA]/15 max-h-[calc(100dvh-2rem)] overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-[#DDD8CA]/10">
                <div className="flex items-center gap-3 font-mono text-xs text-[#939583]">
                  <span>{selectedVideo.id}</span>
                  <span className="text-[#414936]">/</span>
                  <span className="text-[#DDD8CA] uppercase tracking-widest">
                    {selectedVideo.title}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedVideoId(null)}
                type="button"
                aria-label={tv("closeModal")}
                  className="p-2 rounded-full border border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-[#10110F] flex items-center justify-center">
                {selectedVideo.vimeoUrl ? (
                  <iframe
                    src={selectedVideo.vimeoUrl}
                    title={selectedVideo.title}
                    className="w-full h-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="text-center px-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full border border-[#DDD8CA]/20 bg-[#252C22]/40 flex items-center justify-center text-[#DDD8CA]">
                      <Play size={22} className="ml-1" />
                    </div>
                    <p className="font-mono text-xs uppercase tracking-widest text-[#939583]">
                      {tv("comingSoon")}
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <p className="text-sm text-[#DDD8CA]/80 max-w-xl leading-relaxed">
                  {selectedVideo.description}
                </p>
                <div className="flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-widest text-[#939583] shrink-0">
                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">{tv("year")}</span>
                    <span className="text-[#DDD8CA]">{selectedVideo.year}</span>
                  </div>
                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">{tv("location")}</span>
                    <span className="text-[#DDD8CA]">
                      {selectedVideo.location}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">
                      {tv("category")}
                    </span>
                    <span className="text-[#873C22]">{selectedVideo.tag}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox de Fotografía */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhotoIdx(null)}
            className="fixed inset-0 z-[60] bg-[#10110F]/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-8"
          >
            <div className="flex items-center justify-between w-full max-w-6xl mx-auto">
              <div className="font-mono text-xs text-[#939583]">
                <span className="text-[#DDD8CA]">{selectedPhoto.id}</span>
                <span className="mx-2 text-[#414936]">/</span>
                <span className="uppercase tracking-widest">
                  {selectedPhoto.title}
                </span>
              </div>
              <button
                onClick={() => setSelectedPhotoIdx(null)}
                type="button"
                aria-label={tp("closePhoto")}
                className="p-2.5 rounded-full border border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto">
              <button
                onClick={handlePrevPhoto}
                type="button"
                aria-label={tp("previous")}
                className="absolute left-0 md:-left-4 z-10 p-3 rounded-full bg-[#161714]/80 border border-[#DDD8CA]/15 text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>

              <motion.div
                key={selectedPhoto.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-h-[70dvh] flex items-center justify-center"
              >
                {selectedPhoto.imageUrl ? (
                  <img
                    src={selectedPhoto.imageUrl}
                    alt={selectedPhoto.title}
                    className="max-h-[70dvh] max-w-full w-auto rounded-2xl object-contain"
                  />
                ) : (
                  <div className="w-full max-w-2xl aspect-[16/10] rounded-3xl border border-[#DDD8CA]/15 bg-[#161714] flex flex-col items-center justify-center text-center p-8">
                    <p className="font-mono text-xs uppercase tracking-widest text-[#939583] mb-2">
                      {tp(`categories.${selectedPhoto.category}`)} — {selectedPhoto.location}
                    </p>
                    <p className="text-2xl font-bold text-[#DDD8CA]">
                      {selectedPhoto.title}
                    </p>
                  </div>
                )}
              </motion.div>

              <button
                onClick={handleNextPhoto}
                type="button"
                aria-label={tp("next")}
                className="absolute right-0 md:-right-4 z-10 p-3 rounded-full bg-[#161714]/80 border border-[#DDD8CA]/15 text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 w-full max-w-6xl mx-auto font-mono text-[11px] uppercase tracking-widest text-[#939583] border-t border-[#DDD8CA]/10 pt-4">
              <span>{selectedPhoto.gear}</span>
              <span>
                {selectedPhoto.location} • {selectedPhoto.year}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

export default function WorkPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#10110F]" />}>
      <WorkContent />
    </Suspense>
  );
}