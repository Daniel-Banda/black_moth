"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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

// --- DATOS DE VIDEOS ---
interface VideoProject {
  id: string;
  title: string;
  tag: string;
  client: string;
  year: string;
  location: string;
  description: string;
  vimeoUrl?: string;
}

const videoProjects: VideoProject[] = [
  {
    id: "01",
    title: "Brand Film",
    tag: "DIRECTION",
    client: "Proyecto Destacado",
    year: "2026",
    location: "México",
    description:
      "Dirección creativa y narrativa audiovisual construida con luz direccional, ritmo preciso y estética low-key.",
    vimeoUrl: "",
  },
  {
    id: "02",
    title: "Hospitality",
    tag: "CINEMATOGRAPHY",
    client: "Hotel & Experiencia",
    year: "2026",
    location: "Colima / Costa",
    description:
      "Pieza atmosférica enfocada en arquitectura, texturas y experiencia sensorial para marcas de hospitalidad.",
    vimeoUrl: "",
  },
  {
    id: "03",
    title: "FPV Cinema",
    tag: "AERIAL",
    client: "One-Take / Dinámico",
    year: "2026",
    location: "México",
    description:
      "Vuelos cinematográficos en interiores y exteriores con transiciones fluidas que conectan espacios sin cortes.",
    vimeoUrl: "",
  },
  {
    id: "04",
    title: "Real Estate",
    tag: "ARCHITECTURE",
    client: "Desarrollo Inmobiliario",
    year: "2026",
    location: "Colima",
    description:
      "Recorridos visuales minimalistas que resaltan el diseño arquitectónico, la luz natural y el valor de la marca.",
    vimeoUrl: "",
  },
];

// --- DATOS DE FOTOGRAFÍA ---
const photoCategories = ["All", "Architecture", "Hospitality", "Editorial"] as const;
type PhotoCategory = (typeof photoCategories)[number];

interface PhotoItem {
  id: string;
  title: string;
  category: Exclude<PhotoCategory, "All">;
  location: string;
  year: string;
  gear: string;
  imageUrl?: string;
}

const photoProjects: PhotoItem[] = [
  {
    id: "01",
    title: "Concrete & Shadow",
    category: "Architecture",
    location: "Colima",
    year: "2026",
    gear: "Sony a6700 • 24mm",
    imageUrl: "",
  },
  {
    id: "02",
    title: "Morning Stillness",
    category: "Hospitality",
    location: "Costa Alegre",
    year: "2026",
    gear: "Sony a6700 • 35mm",
    imageUrl: "",
  },
  {
    id: "03",
    title: "Warm Minimalism",
    category: "Architecture",
    location: "Comala",
    year: "2026",
    gear: "Sony a6700 • 18mm",
    imageUrl: "",
  },
  {
    id: "04",
    title: "After Dusk",
    category: "Editorial",
    location: "México",
    year: "2026",
    gear: "Sony a6700 • 50mm",
    imageUrl: "",
  },
  {
    id: "05",
    title: "Courtyard Geometry",
    category: "Architecture",
    location: "Colima",
    year: "2026",
    gear: "Sony a6700 • 24mm",
    imageUrl: "",
  },
  {
    id: "06",
    title: "Coastal Texture",
    category: "Hospitality",
    location: "Manzanillo",
    year: "2026",
    gear: "Sony a6700 • 35mm",
    imageUrl: "",
  },
];

function WorkContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<"videos" | "photos">("videos");
  const [activePhotoCategory, setActivePhotoCategory] = useState<PhotoCategory>("All");
  const [selectedVideo, setSelectedVideo] = useState<VideoProject | null>(null);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  // Permite abrir directo en /work?tab=photos o /work?tab=videos
  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab === "photos") setActiveTab("photos");
    if (tab === "videos") setActiveTab("videos");
  }, [searchParams]);

  // Fotos filtradas según la categoría seleccionada
  const filteredPhotos =
    activePhotoCategory === "All"
      ? photoProjects
      : photoProjects.filter((photo) => photo.category === activePhotoCategory);

  const selectedPhoto =
    selectedPhotoIdx !== null ? filteredPhotos[selectedPhotoIdx] : null;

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
      <Navbar onOpenContact={() => setContactOpen(true)} />

      {/* Encabezado de la página */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 pt-36 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#DDD8CA]/10">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-[#939583] mb-3">
              Archive / 2026
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#DDD8CA]">
              Our Work
            </h1>
          </div>

          {/* Selector principal Videos / Fotos */}
          <div className="inline-flex items-center p-1.5 rounded-full bg-[#161714] border border-[#DDD8CA]/15 w-fit">
            <button
              onClick={() => {
                setActiveTab("videos");
                setSelectedPhotoIdx(null);
              }}
              className={`relative flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer ${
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
                Videos ({videoProjects.length})
              </span>
            </button>

            <button
              onClick={() => {
                setActiveTab("photos");
                setSelectedVideo(null);
              }}
              className={`relative flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer ${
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
                Fotos ({photoProjects.length})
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
                    onClick={() => setSelectedVideo(item)}
                    className="group relative aspect-[16/9] md:aspect-[21/10] w-full rounded-3xl bg-[#161714] border border-[#DDD8CA]/10 p-6 md:p-8 flex flex-col justify-between overflow-hidden hover:border-[#414936] transition-all duration-500 cursor-pointer"
                  >
                    <div className="relative z-10 flex items-center justify-between font-mono text-xs text-[#939583]">
                      <span>{item.id}</span>
                      <span className="px-3 py-1 rounded-full bg-[#252C22]/60 text-[#DDD8CA] text-[10px] tracking-widest">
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
                          {cat}{" "}
                          <span className={isActive ? "text-[#DDD8CA]/80" : "text-[#939583]/60"}>
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#939583]">
                    Mostrando {filteredPhotos.length}{" "}
                    {filteredPhotos.length === 1 ? "foto" : "fotos"}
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
                              {photo.category}
                            </span>
                            <p className="font-mono text-[11px] text-[#DDD8CA]/40">
                              Agrega tu foto en{" "}
                              <span className="text-[#DDD8CA]/70">imageUrl</span>
                            </p>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-[#10110F]/90 via-[#10110F]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 p-6 flex flex-col justify-between">
                          <div className="flex justify-between items-center font-mono text-[10px] text-[#DDD8CA]/80">
                            <span>{photo.id}</span>
                            <span className="px-2.5 py-1 rounded-full bg-[#252C22]/80 tracking-widest uppercase">
                              {photo.category}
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

      <Footer onOpenContact={() => setContactOpen(true)} />

      {/* Modal de Video */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 bg-[#10110F]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl bg-[#161714] border border-[#DDD8CA]/15 overflow-hidden shadow-2xl"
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
                  onClick={() => setSelectedVideo(null)}
                  className="p-2 rounded-full border border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-[#10110F] flex items-center justify-center">
                {selectedVideo.vimeoUrl ? (
                  <iframe
                    src={selectedVideo.vimeoUrl}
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
                      Agrega tu link de Vimeo en{" "}
                      <span className="text-[#DDD8CA]">vimeoUrl</span>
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
                    <span className="block text-[#DDD8CA]/40 mb-1">Año</span>
                    <span className="text-[#DDD8CA]">{selectedVideo.year}</span>
                  </div>
                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">Locación</span>
                    <span className="text-[#DDD8CA]">
                      {selectedVideo.location}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">
                      Categoría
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
            className="fixed inset-0 z-50 bg-[#10110F]/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-8"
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
                className="p-2.5 rounded-full border border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto">
              <button
                onClick={handlePrevPhoto}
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
                className="w-full max-h-[70vh] flex items-center justify-center"
              >
                {selectedPhoto.imageUrl ? (
                  <img
                    src={selectedPhoto.imageUrl}
                    alt={selectedPhoto.title}
                    className="max-h-[70vh] w-auto rounded-2xl object-contain"
                  />
                ) : (
                  <div className="w-full max-w-2xl aspect-[16/10] rounded-3xl border border-[#DDD8CA]/15 bg-[#161714] flex flex-col items-center justify-center text-center p-8">
                    <p className="font-mono text-xs uppercase tracking-widest text-[#939583] mb-2">
                      {selectedPhoto.category} — {selectedPhoto.location}
                    </p>
                    <p className="text-2xl font-bold text-[#DDD8CA]">
                      {selectedPhoto.title}
                    </p>
                  </div>
                )}
              </motion.div>

              <button
                onClick={handleNextPhoto}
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

      {/* Modal de Contacto */}
      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setContactOpen(false)}
            className="fixed inset-0 z-50 bg-[#10110F]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-[#161714] border border-[#DDD8CA]/15 p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-[#DDD8CA]">
                  Let&apos;s create.
                </h3>
                <button
                  onClick={() => setContactOpen(false)}
                  className="p-2 rounded-full border border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="text-sm text-[#939583] mb-6 leading-relaxed">
                Cuéntanos sobre tu proyecto audiovisual, marca o locación.
              </p>
              <a
                href="mailto:hola@blackmoth.studio"
                className="block w-full text-center py-3.5 rounded-full bg-[#873C22] text-[#DDD8CA] font-mono text-xs uppercase tracking-widest hover:bg-[#a04829] transition-colors"
              >
                hola@blackmoth.studio
              </a>
            </motion.div>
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