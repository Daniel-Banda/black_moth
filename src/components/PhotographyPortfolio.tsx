"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

export interface PhotoItem {
  id: string;
  title: string;
  category: "Architecture" | "Hospitality" | "Editorial";
  location: string;
  year: string;
  gear: string;
  // Reemplaza por tu ruta local en public/photos/... o un enlace externo
  imageUrl?: string;
  aspectClass: string; // Controla la proporción para dar ritmo visual
}

const photos: PhotoItem[] = [
  {
    id: "01",
    title: "Concrete & Shadow",
    category: "Architecture",
    location: "Colima",
    year: "2026",
    gear: "Sony a6700 • 24mm",
    imageUrl: "",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "02",
    title: "Morning Stillness",
    category: "Hospitality",
    location: "Costa Alegre",
    year: "2026",
    gear: "Sony a6700 • 35mm",
    imageUrl: "",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "03",
    title: "Warm Minimalism",
    category: "Architecture",
    location: "Comala",
    year: "2026",
    gear: "Sony a6700 • 18mm",
    imageUrl: "",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "04",
    title: "After Dusk",
    category: "Editorial",
    location: "México",
    year: "2026",
    gear: "Sony a6700 • 50mm",
    imageUrl: "",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "05",
    title: "Courtyard Geometry",
    category: "Architecture",
    location: "Colima",
    year: "2026",
    gear: "Sony a6700 • 24mm",
    imageUrl: "",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "06",
    title: "Coastal Texture",
    category: "Hospitality",
    location: "Manzanillo",
    year: "2026",
    gear: "Sony a6700 • 35mm",
    imageUrl: "",
    aspectClass: "aspect-[16/10]",
  },
];

const categories = ["All", "Architecture", "Hospitality", "Editorial"] as const;

export function PhotographyPortfolio() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + filtered.length) % filtered.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filtered.length);
  };

  const selectedPhoto = selectedIndex !== null ? filtered[selectedIndex] : null;

  return (
    <section
      id="photography"
      className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-24 md:py-28 border-t border-[#DDD8CA]/10"
    >
      {/* Encabezado y filtros */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
      >
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-[#939583] mb-2">
            02 / Stills
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-[#DDD8CA]">
            Photography
          </h2>
        </div>

        {/* Botones de filtro */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIndex(null);
              }}
              className={`px-4 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-widest transition-all cursor-pointer border ${
                activeCategory === cat
                  ? "bg-[#DDD8CA] text-[#10110F] border-[#DDD8CA]"
                  : "border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#414936]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid tipo Masonry en 2-3 columnas */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 md:gap-6 space-y-5 md:space-y-6">
        {filtered.map((photo, index) => (
          <motion.article
            key={photo.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: index * 0.05 }}
            onClick={() => setSelectedIndex(index)}
            className={`group relative break-inside-avoid ${photo.aspectClass} w-full rounded-3xl overflow-hidden bg-[#161714] border border-[#DDD8CA]/10 hover:border-[#414936] transition-all duration-500 cursor-pointer`}
          >
            {/* Imagen o placeholder editorial */}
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
                  Agrega tu foto en <span className="text-[#DDD8CA]/70">imageUrl</span>
                </p>
              </div>
            )}

            {/* Overlay al hacer hover */}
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
      </div>

      {/* Botón Ver más -> /work?tab=photos */}
      <div className="mt-14 flex justify-center">
        <Link
          href="/work?tab=photos"
          className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#DDD8CA]/20 font-mono text-xs uppercase tracking-widest text-[#DDD8CA] hover:border-[#873C22] hover:bg-[#873C22] transition-all duration-300"
        >
          <span>Ver galería completa</span>
          <ArrowUpRight
            size={15}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </Link>
      </div>

      {/* Lightbox a pantalla completa */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#10110F]/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-8"
          >
            {/* Barra superior */}
            <div className="flex items-center justify-between w-full max-w-6xl mx-auto">
              <div className="font-mono text-xs text-[#939583]">
                <span className="text-[#DDD8CA]">{selectedPhoto.id}</span>
                <span className="mx-2 text-[#414936]">/</span>
                <span className="uppercase tracking-widest">
                  {selectedPhoto.title}
                </span>
              </div>
              <button
                onClick={() => setSelectedIndex(null)}
                className="p-2.5 rounded-full border border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
                aria-label="Cerrar foto"
              >
                <X size={18} />
              </button>
            </div>

            {/* Imagen central con controles */}
            <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto">
              <button
                onClick={handlePrev}
                className="absolute left-0 md:-left-4 z-10 p-3 rounded-full bg-[#161714]/80 border border-[#DDD8CA]/15 text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
                aria-label="Anterior"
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
                onClick={handleNext}
                className="absolute right-0 md:-right-4 z-10 p-3 rounded-full bg-[#161714]/80 border border-[#DDD8CA]/15 text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
                aria-label="Siguiente"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Pie de foto técnico */}
            <div className="flex flex-wrap items-center justify-between gap-4 w-full max-w-6xl mx-auto font-mono text-[11px] uppercase tracking-widest text-[#939583] border-t border-[#DDD8CA]/10 pt-4">
              <span>{selectedPhoto.gear}</span>
              <span>
                {selectedPhoto.location} • {selectedPhoto.year}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}