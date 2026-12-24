"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import MeshBackground from "@/components/MeshBackground";
import Timeline from "@/components/Timeline";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import GitHubActivity from "@/components/GitHubActivity";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { heroData, experienceData } from "@/content/portfolio";
import { Mail, GitBranch, Linkedin, FileText, MapPin, Sparkles, Code2, Server, Cpu } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 70,
        damping: 18,
      },
    },
  };

  return (
    <>
      <Navbar />
      <MeshBackground />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 flex flex-col gap-28">
        
        {/* HERO SECTION */}
        <section id="hero" className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[85vh]">
          {/* Hero Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col gap-6 select-text z-10"
          >
            <motion.div variants={itemVariants} className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/25 bg-accent/5 self-start text-xs font-mono font-bold tracking-wider text-accent uppercase">
                <Sparkles size={11} className="animate-spin" />
                <span>Available for Opportunities</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground font-heading leading-[1.05]">
                {heroData.name}
              </h1>
              
              <div className="flex flex-col gap-1.5 mt-2">
                <span className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent leading-none">
                  {heroData.role}
                </span>
                <span className="text-sm font-sans text-muted-foreground font-medium tracking-wide">
                  Backend & API Systems Engineer
                </span>
              </div>
            </motion.div>

            {/* Micro Tech Tags */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2 text-[10px] font-mono select-none">
              {["Java", "Kotlin", ".NET", "React", "Next.js", "TypeScript"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg border border-border bg-card/40 backdrop-blur-sm text-foreground font-medium"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            <motion.p variants={itemVariants} className="text-sm sm:text-base font-sans text-muted-foreground leading-relaxed max-w-xl">
              Software Engineer at <span className="text-foreground font-bold">{heroData.company}</span> based in {heroData.location}. Specializing in building scalable API systems, robust backend logic, and responsive Android modules. Designing high-quality product experiences with clean architectural patterns.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 font-mono text-xs select-none">
              <a
                href={heroData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-accent bg-accent text-[#0A0E17] font-bold hover:bg-accent/90 hover:border-accent-foreground hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 flex items-center gap-1.5 shadow-lg shadow-accent/10"
              >
                <FileText size={14} />
                <span>DOWNLOAD RESUME</span>
              </a>
              
              <a
                href={heroData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-border bg-card/40 backdrop-blur-sm text-foreground hover:text-accent hover:border-accent hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 flex items-center gap-1.5 shadow-sm"
              >
                <GitBranch size={14} />
                <span>GITHUB</span>
              </a>

              <a
                href={heroData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-border bg-card/40 backdrop-blur-sm text-foreground hover:text-accent hover:border-accent hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 flex items-center gap-1.5 shadow-sm"
              >
                <Linkedin size={14} />
                <span>LINKEDIN</span>
              </a>

              <a
                href="#contact"
                className="px-5 py-3 rounded-xl border border-border bg-card/40 backdrop-blur-sm text-foreground hover:text-accent hover:border-accent hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 flex items-center gap-1.5 shadow-sm"
              >
                <Mail size={14} />
                <span>CONTACT</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Hero Right Side - Beautiful Floating Cinematic Shapes */}
          <div className="lg:col-span-5 w-full flex items-center justify-center relative min-h-[300px] lg:min-h-[400px] select-none pointer-events-none z-0">
            {/* Elegant glowing mesh/glass orbs representing system nodes */}
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-64 h-64 rounded-2xl bg-gradient-to-tr from-blue-500/10 via-indigo-500/10 to-purple-500/10 border border-white/5 backdrop-blur-sm flex items-center justify-center shadow-2xl"
            >
              {/* Inner floating details */}
              <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(99,102,241,0.15),transparent_70%) blur-xl" />
              
              <div className="flex flex-col gap-2.5 items-center text-center">
                <Code2 size={40} className="text-accent/80 animate-pulse" />
                <span className="font-heading text-lg font-bold text-foreground tracking-wide">PRECISION ENGINE</span>
                <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-widest leading-none">SYS.INIT.OK // 200</span>
              </div>

              {/* Floating satellite mini-cards */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 p-3 rounded-xl border border-border bg-card/65 backdrop-blur-sm flex items-center gap-2 shadow-lg"
              >
                <Server size={14} className="text-indigo-400" />
                <span className="font-mono text-[9px] font-bold text-foreground">API_ACTIVE</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -left-8 p-3 rounded-xl border border-border bg-card/65 backdrop-blur-sm flex items-center gap-2 shadow-lg"
              >
                <Cpu size={14} className="text-purple-400" />
                <span className="font-mono text-[9px] font-bold text-foreground">ANDROID_SDK</span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT TIMELINE */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-4 flex flex-col gap-3 select-text">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">01 // Executive Summary</h2>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              My engineering path from academic studies to professional systems development. I focus on modular architectures, API robustness, and clean, scalable interfaces.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Timeline />
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-4 flex flex-col gap-3 select-text">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">02 // Technology Matrix</h2>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Clean taxonomy of languages, frameworks, environments, and databases utilized to construct production systems.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Skills />
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-4 flex flex-col gap-3 select-text">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">03 // Professional History</h2>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Industrial role mapping at ThoughtFocus, executing backend operations, API structures, and software solutions.
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-4 select-text">
            <div className="flex items-center gap-2 mb-4 font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span>ThoughtFocus Sprints // Milestones Logs</span>
            </div>

            {experienceData.map((exp) => (
              <div
                key={exp.company}
                className="p-6 rounded-xl border border-border bg-card/40 backdrop-blur-sm flex flex-col gap-4 hover:border-accent/40 transition-all duration-300 shadow-sm"
              >
                <div className="flex flex-wrap justify-between items-start gap-2">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-heading text-base font-bold text-foreground">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-mono">
                      <span className="font-bold text-accent">{exp.company}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin size={10} /> {exp.location}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded border border-border bg-background shrink-0">
                    {exp.period}
                  </span>
                </div>

                <div className="flex flex-col gap-2 font-sans text-sm leading-relaxed text-muted-foreground">
                  <span className="text-[10px] font-mono text-muted-foreground uppercase font-bold tracking-wider mb-1">
                    Key Tasks:
                  </span>
                  <ul className="list-disc pl-5 flex flex-col gap-2 text-xs">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border">
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono px-2.5 py-0.5 rounded bg-background border border-border text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-4 flex flex-col gap-3 select-text">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">04 // Product Case Studies</h2>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Deep dive into project architectures, specifications, and lessons learned. Click any case study to view.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Projects />
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-4 flex flex-col gap-3 select-text">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">05 // Technical Credentials</h2>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Technical training logs and verification documents. Click to enlarge credential.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Certificates />
          </div>
        </section>

        {/* GITHUB ACTIVITY */}
        <section id="github" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-4 flex flex-col gap-3 select-text">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">06 // Code Check-ins</h2>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Live updates directly from GitHub. Displaying recent commits and language distributions.
            </p>
          </div>
          <div className="lg:col-span-8">
            <GitHubActivity />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-4 flex flex-col gap-3 select-text">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">07 // Secure Inquiries</h2>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Transmit system queries, networking requests, or opportunities. Direct email is routed to {heroData.email}.
            </p>
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
