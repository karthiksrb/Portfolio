"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MeshBackground() {
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for mouse follower
  const springX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 25 });

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate mouse coordinates relative to window viewport
      const { clientX, clientY } = e;
      mouseX.set(clientX - 200); // offset to center the 400px light sphere
      mouseY.set(clientY - 200);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 -z-30 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Soft Base Background Grid */}
      <div className="absolute inset-0 bg-background transition-colors duration-300" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px]" />

      {/* Static Radial Vignette to focus the center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,hsl(var(--background))_80%)]" />

      {/* Soft Animated Floating Mesh Orbs */}
      <div className="absolute inset-0 opacity-20 dark:opacity-30">
        {/* Orb 1: Indigo/Blue drifting */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-40 -left-20 w-[450px] h-[450px] rounded-full bg-gradient-to-r from-blue-500/30 to-indigo-500/30 blur-[100px]"
        />

        {/* Orb 2: Purple drifting */}
        <motion.div
          animate={{
            x: [0, -30, 50, 0],
            y: [0, 60, -40, 0],
            scale: [1.1, 0.8, 1.2, 1.1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 -right-20 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/25 blur-[120px]"
        />

        {/* Orb 3: Subtle Emerald highlight drifting */}
        <motion.div
          animate={{
            x: [0, 50, -40, 0],
            y: [0, -30, 50, 0],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-20 left-1/3 w-[380px] h-[380px] rounded-full bg-gradient-to-r from-emerald-500/10 to-blue-500/20 blur-[90px]"
        />
      </div>

      {/* Interactive Flashlight Glow (Mouse follower) */}
      <motion.div
        style={{
          x: springX,
          y: springY,
        }}
        className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-indigo-500/8 via-purple-500/5 to-transparent blur-[60px] hidden sm:block pointer-events-none"
      />
    </div>
  );
}
