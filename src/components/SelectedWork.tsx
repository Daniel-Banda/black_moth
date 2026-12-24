"use client";
import { useState } from "react";
import Link from "next/link";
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
  // Puedes poner un link de Vimeo embed (ej: "https://player.vimeo.com/video/123456789?autoplay=1&title=0&byline=0&portrait=0")
  // o dejarlo vacío mientras agregas tus videos
  vimeoUrl?: string;
}

const projects: Project[] = [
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

export function SelectedWork() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="work" className="w-full max-w-[1440px] mx-auto px-5 md:px-10 py-24 md:py-28">
      {/* Encabezado con animación de entrada */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="flex items-end justify-between mb-12"
      >
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-[#939583] mb-2">
            01 / Portfolio
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-[#DDD8CA]">
            Our Work
          </h2>
        </div>
        <p className="hidden md:block font-mono text-[11px] uppercase tracking-widest text-[#939583]">
          Haz clic para ver detalle
        </p>
      </motion.div>

      {/* Grid de tarjetas horizontales */}
      <div className="grid md:grid-cols-2 gap-5 md:gap-6">
        {projects.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: index * 0.08 }}
            onClick={() => setSelected(item)}
            className="group relative aspect-[16/9] md:aspect-[21/10] w-full rounded-3xl bg-[#161714] border border-[#DDD8CA]/10 p-6 md:p-8 flex flex-col justify-between overflow-hidden hover:border-[#414936] transition-all duration-500 cursor-pointer"
          >
            {/* Header de la tarjeta */}
            <div className="relative z-10 flex items-center justify-between font-mono text-xs text-[#939583]">
              <span>{item.id}</span>
              <span className="px-3 py-1 rounded-full bg-[#252C22]/60 text-[#DDD8CA] text-[10px] tracking-widest">
                {item.tag}
              </span>
            </div>

            {/* Footer de la tarjeta */}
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

            {/* Resplandor sutil al hacer hover */}
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#414936]/0 blur-3xl group-hover:bg-[#414936]/20 transition-all duration-700" />
          </motion.article>
        ))}
      </div>

      {/* Botón Ver más -> /work */}
      <div className="mt-12 flex justify-center">
        <Link
          href="/work"
          className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#DDD8CA]/20 font-mono text-xs uppercase tracking-widest text-[#DDD8CA] hover:border-[#873C22] hover:bg-[#873C22] transition-all duration-300"
        >
          <span>Ver más proyectos</span>
          <ArrowUpRight
            size={15}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </Link>
      </div>

      {/* Modal cinematográfico */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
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
              {/* Barra superior */}
              <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-[#DDD8CA]/10">
                <div className="flex items-center gap-3 font-mono text-xs text-[#939583]">
                  <span>{selected.id}</span>
                  <span className="text-[#414936]">/</span>
                  <span className="text-[#DDD8CA] uppercase tracking-widest">
                    {selected.title}
                  </span>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-full border border-[#DDD8CA]/15 text-[#939583] hover:text-[#DDD8CA] hover:border-[#873C22] transition-colors cursor-pointer"
                  aria-label="Cerrar modal"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Contenedor de video 16:9 */}
              <div className="relative aspect-video w-full bg-[#10110F] flex items-center justify-center">
                {selected.vimeoUrl ? (
                  <iframe
                    src={selected.vimeoUrl}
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

              {/* Ficha técnica */}
              <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <p className="text-sm text-[#DDD8CA]/80 max-w-xl leading-relaxed">
                  {selected.description}
                </p>
                <div className="flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-widest text-[#939583] shrink-0">
                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">Año</span>
                    <span className="text-[#DDD8CA]">{selected.year}</span>
                  </div>
                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">Locación</span>
                    <span className="text-[#DDD8CA]">{selected.location}</span>
                  </div>
                  <div>
                    <span className="block text-[#DDD8CA]/40 mb-1">Categoría</span>
                    <span className="text-[#873C22]">{selected.tag}</span>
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