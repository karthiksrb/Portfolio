"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certificatesData, Certificate } from "@/content/portfolio";
import { Award, X, Maximize2 } from "lucide-react";
import Image from "next/image";

export default function Certificates() {
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  return (
    <div className="w-full flex flex-col" aria-label="Certificates details">
      {/* Decorative timeline head header */}
      <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        <span>Verification Vault // Training Logs</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {certificatesData.map((cert) => (
          <div
            key={cert.title}
            className="p-4 rounded-xl border border-border bg-card/40 backdrop-blur-sm flex flex-col gap-3 group hover:border-accent/40 transition-all duration-300 relative overflow-hidden"
          >
            {/* Visual credential aspect holder */}
            <div className="relative aspect-[4/3] w-full bg-background rounded-lg border border-border overflow-hidden flex items-center justify-center">
              <Image
                src={cert.imageUrl}
                alt={cert.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                }}
              />
              {/* Fallback Display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-background select-none pointer-events-none z-0">
                <Award size={32} className="text-muted-foreground/30 mb-2" />
                <span className="text-[9px] text-muted-foreground font-mono uppercase tracking-wider">L1/L2 Credentials</span>
                <span className="font-heading text-xs font-bold text-foreground mt-1 max-w-[85%] line-clamp-2">{cert.title}</span>
              </div>

              {/* Action cover */}
              <div className="absolute inset-0 bg-[#0A0E17]/85 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 z-10">
                <button
                  onClick={() => setActiveCert(cert)}
                  className="px-4 py-2 border border-accent/30 rounded-lg bg-background text-accent flex items-center gap-1.5 text-xs font-bold hover:bg-accent hover:text-background transition-all duration-200"
                  aria-label={`Enlarge credential for ${cert.title}`}
                >
                  <Maximize2 size={12} />
                  <span>VIEW CREDENTIAL</span>
                </button>
              </div>
            </div>

            {/* Cert Meta */}
            <div className="flex flex-col gap-0.5 mt-1 select-text">
              <span className="font-heading text-xs font-bold text-foreground truncate">{cert.title}</span>
              <span className="text-[10px] text-muted-foreground font-mono">{cert.issuer}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 bg-[#030712]/95 z-50 flex items-center justify-center p-4 cursor-zoom-out"
            role="dialog"
            aria-modal="true"
            aria-label={`Enlarged certificate: ${activeCert.title}`}
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-card border border-border p-2 rounded-xl flex flex-col cursor-default shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveCert(null)}
                className="absolute right-4 top-4 p-1.5 rounded-lg border border-border bg-background hover:text-accent hover:border-accent text-muted-foreground z-10 transition-colors"
                aria-label="Close credentials preview"
              >
                <X size={15} />
              </button>

              <div className="relative aspect-[4/3] w-full bg-background rounded-lg overflow-hidden">
                <Image
                  src={activeCert.imageUrl}
                  alt={activeCert.title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <div className="p-3 flex justify-between items-center text-xs font-mono border-t border-border mt-2 bg-[#0e0e11]/50 rounded-b-lg">
                <span className="text-foreground font-bold uppercase tracking-wider">{activeCert.title}</span>
                <span className="text-muted-foreground">{activeCert.issuer}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
