"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/content/portfolio";
import { Terminal, Server, Cpu, Database, Eye, Cloud, CheckSquare, ShieldCheck } from "lucide-react";

export default function Skills() {
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "programming":
        return <Terminal size={14} className="text-accent" />;
      case "backend":
        return <Server size={14} className="text-accent" />;
      case "android":
        return <Cpu size={14} className="text-accent" />;
      case "payment":
        return <ShieldCheck size={14} className="text-accent" />;
      case "database":
        return <Database size={14} className="text-accent" />;
      case "frontend":
        return <Eye size={14} className="text-accent" />;
      case "cloud & tools":
        return <Cloud size={14} className="text-accent" />;
      case "testing & debugging":
        return <CheckSquare size={14} className="text-accent" />;
      default:
        return <Server size={14} className="text-accent" />;
    }
  };

  return (
    <div className="w-full flex flex-col" aria-label="Skills categories matrix">
      <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        <span>Stack Matrix // Capabilities List</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="p-5 rounded-lg border border-border bg-card/40 backdrop-blur-sm flex flex-col gap-4 group hover:border-accent/40 hover:bg-card/75 transition-all duration-300 shadow-sm"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <div className="flex items-center gap-2">
                {getCategoryIcon(cat.category)}
                <span className="font-heading text-sm font-bold text-foreground">{cat.category}</span>
              </div>
              <span className="font-mono text-[9px] text-muted-foreground bg-background border border-border px-1.5 py-0.5 rounded">
                LEN.{cat.skills.length}
              </span>
            </div>
            
            {/* Skills Badges */}
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-sans font-medium px-2.5 py-1 rounded bg-background border border-border text-foreground hover:border-accent hover:text-accent hover:scale-[1.02] transition-all duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
