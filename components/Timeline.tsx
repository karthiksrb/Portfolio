"use client";

import { motion } from "framer-motion";
import { aboutTimeline } from "@/content/portfolio";

export default function Timeline() {
  return (
    <div className="w-full flex flex-col select-text" aria-label="Professional and education timeline">
      {/* Decorative timeline head header */}
      <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        <span>System Log // Chronological Hops</span>
      </div>

      <div className="relative border-l border-border/80 pl-6 ml-3 flex flex-col gap-8">
        {aboutTimeline.map((item, idx) => {
          const isSpecial = item.id === "opportunities" || item.id === "android-pos";

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative group flex flex-col gap-1.5"
            >
              {/* Vertical timeline node indicator */}
              <div className="absolute -left-[30px] top-1 p-0.5 bg-background transition-colors duration-300">
                {isSpecial ? (
                  <div className="w-3.5 h-3.5 rounded-full border border-accent bg-accent/20 flex items-center justify-center relative">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent animate-ping absolute" />
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                ) : (
                  <div className="w-3.5 h-3.5 rounded-full border border-border group-hover:border-accent bg-card transition-colors duration-300" />
                )}
              </div>

              {/* Header metadata */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-heading text-sm font-bold text-foreground">
                  {item.title}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground border border-border bg-card/50 px-2 py-0.5 rounded">
                  {item.stage}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm font-sans text-muted-foreground leading-relaxed max-w-2xl select-text">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
