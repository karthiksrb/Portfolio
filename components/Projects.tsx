"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "@/content/portfolio";
import { GitBranch, Info, List, Server, FileText, ChevronDown, Sparkles } from "lucide-react";

export default function Projects() {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full flex flex-col" aria-label="Projects specifications">
      {/* Decorative timeline head header */}
      <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        <span>Repository Case Studies // Engineering Builds</span>
      </div>

      <div className="flex flex-col gap-6">
        {projectsData.map((project) => {
          const isExpanded = expandedProjectId === project.id;

          return (
            <div
              key={project.id}
              className={`p-6 rounded-xl border bg-card/40 backdrop-blur-sm transition-all duration-300 ${
                isExpanded ? "border-accent shadow-md shadow-accent/5" : "border-border hover:border-accent/30"
              }`}
            >
              {/* Card Header Section */}
              <div className="flex justify-between items-start gap-4">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-heading text-lg font-bold text-foreground flex items-center gap-2">
                    <Sparkles size={14} className="text-accent" />
                    <span>{project.title}</span>
                  </h3>
                  <p className="text-sm font-sans text-muted-foreground leading-relaxed mt-1 select-text">
                    {project.overview}
                  </p>
                </div>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-border bg-background hover:text-accent hover:border-accent transition-all duration-200 text-muted-foreground self-start"
                    aria-label={`View code for ${project.title}`}
                  >
                    <GitBranch size={15} />
                  </a>
                )}
              </div>

              {/* Technologies Badges */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-background border border-border text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Case Study Details Toggle Button */}
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-border">
                <button
                  onClick={() => toggleExpand(project.id)}
                  className="text-xs font-mono text-accent hover:underline flex items-center gap-1 px-3 py-1.5 rounded-lg border border-accent/20 bg-accent/2 hover:bg-accent/5 transition-all duration-250"
                >
                  <span>{isExpanded ? "COLLAPSE CASE STUDY" : "VIEW CASE STUDY"}</span>
                  <ChevronDown size={12} className={`transition-transform duration-250 ${isExpanded ? "rotate-180" : ""}`} />
                </button>
                <span className="text-[10px] text-muted-foreground font-mono">
                  {isExpanded ? "STATUS: ACTIVE_SPECS" : "STATUS: MINIMIZED"}
                </span>
              </div>

              {/* Case Study Body */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 pt-6 border-t border-border flex flex-col gap-6 select-text text-sm">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Column 1: Problem & Solution */}
                        <div className="flex flex-col gap-5">
                          <div className="flex flex-col gap-2">
                            <span className="font-heading text-xs font-bold text-foreground flex items-center gap-1.5 uppercase tracking-wider">
                              <Info size={12} className="text-accent" /> THE PROBLEM
                            </span>
                            <p className="font-sans text-xs leading-relaxed text-muted-foreground bg-background/50 p-3 rounded-lg border border-border">
                              {project.problem}
                            </p>
                          </div>

                          <div className="flex flex-col gap-2">
                            <span className="font-heading text-xs font-bold text-foreground flex items-center gap-1.5 uppercase tracking-wider">
                              <List size={12} className="text-accent" /> THE SOLUTION & FEATURES
                            </span>
                            <p className="font-sans text-xs leading-relaxed text-muted-foreground bg-background/50 p-3 rounded-lg border border-border">
                              {project.solution}
                            </p>
                          </div>
                        </div>

                        {/* Column 2: Architecture & Challenges */}
                        <div className="flex flex-col gap-5">
                          <div className="flex flex-col gap-2">
                            <span className="font-heading text-xs font-bold text-foreground flex items-center gap-1.5 uppercase tracking-wider">
                              <Server size={12} className="text-accent" /> ARCHITECTURE
                            </span>
                            <p className="font-sans text-xs leading-relaxed text-muted-foreground bg-background/50 p-3 rounded-lg border border-border whitespace-pre-line">
                              {project.architecture}
                            </p>
                          </div>

                          <div className="flex flex-col gap-2">
                            <span className="font-heading text-xs font-bold text-foreground flex items-center gap-1.5 uppercase tracking-wider">
                              <FileText size={12} className="text-accent" /> CHALLENGES & LESSONS
                            </span>
                            <div className="font-sans text-xs leading-relaxed text-muted-foreground bg-background/50 p-3 rounded-lg border border-border flex flex-col gap-3">
                              <div>
                                <strong className="text-[10px] font-mono text-foreground block mb-1">CHALLENGES:</strong>
                                <span>{project.challenges}</span>
                              </div>
                              <div className="border-t border-border/50 pt-2.5">
                                <strong className="text-[10px] font-mono text-foreground block mb-1">LESSONS:</strong>
                                <span>{project.lessonsLearned}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
