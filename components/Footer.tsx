"use client";

import { heroData } from "@/content/portfolio";
import { GitBranch, Linkedin, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-card/10 backdrop-blur-sm text-muted-foreground select-none py-8 mt-16 font-mono text-[10px]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-1.5 font-heading text-xs font-bold text-foreground">
          <span>KARTHIK A</span>
          <span className="text-muted-foreground font-sans font-normal">|</span>
          <span className="text-muted-foreground font-sans font-normal text-[10px]">Software Engineer</span>
        </div>

        {/* Location Info */}
        <div className="flex items-center gap-1 text-muted-foreground font-sans text-xs">
          <MapPin size={11} className="text-accent animate-pulse" />
          <span>{heroData.location}</span>
        </div>

        {/* Links and Copyright */}
        <div className="flex items-center gap-5">
          <a
            href={heroData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent flex items-center gap-1 transition-colors uppercase tracking-wider"
            aria-label="GitHub Profile"
          >
            <GitBranch size={11} />
            <span>GITHUB</span>
          </a>
          <a
            href={heroData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent flex items-center gap-1 transition-colors uppercase tracking-wider"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={11} />
            <span>LINKEDIN</span>
          </a>
          <span>© {currentYear}</span>
        </div>
      </div>
    </footer>
  );
}
