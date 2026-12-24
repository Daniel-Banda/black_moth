"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ClientLogos } from "@/components/ClientLogos";
import { SelectedWork } from "@/components/SelectedWork";
import { PhotographyPortfolio } from "@/components/PhotographyPortfolio";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#10110F] text-[#DDD8CA]">
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <Hero />
      <ClientLogos />
      <SelectedWork />
      <PhotographyPortfolio />
      <Footer onOpenContact={() => setContactOpen(true)} />

      {/* Modal de contacto animado */}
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
                  aria-label="Cerrar contacto"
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