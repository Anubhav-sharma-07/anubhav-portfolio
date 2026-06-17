"use client";
import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, FileText } from "lucide-react";

// Lazy load the Three.js particles background to keep initial bundle light and prevent SSR errors
const ThreeParticles = dynamic(() => import("./ThreeParticles"), { ssr: false });

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] w-full flex-col justify-center px-6 md:px-12 xl:px-24 overflow-hidden select-none bg-[#0a0a0a] border-b border-white/5">
      {/* 3D background */}
      <ThreeParticles />

      {/* Subtle coordinate grid overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-[0.06] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-indigoAccent/25 bg-indigoAccent/5 px-4 py-1.5 text-xs font-semibold text-indigoAccent"
        >
          <span className="w-2 h-2 rounded-full bg-cyanAccent animate-pulse" />
          <span>Open to internships 2025</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 font-display text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
        >
          Web Developer.
          <br />
          <span className="bg-gradient-to-r from-indigoAccent via-purple-400 to-cyanAccent bg-clip-text text-transparent">
            Building AI-powered
          </span>{" "}
          web experiences.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 max-w-2xl text-sm sm:text-base text-neutral-450 leading-relaxed font-sans"
        >
          B.Tech CSE @ BVCOE Delhi · React · XAI · Open to internships 2025
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#work"
            className="group flex items-center gap-2 rounded-full bg-indigoAccent px-6 py-3.5 text-xs font-bold text-white shadow-lg hover:shadow-indigo-500/15 transition-all duration-300"
          >
            View My Work <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-xs font-bold text-neutral-200 hover:border-white/20 hover:text-white transition-all duration-300"
          >
            <FileText className="w-3.5 h-3.5" /> Download Resume
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-[8px] font-mono uppercase tracking-widest text-neutral-500">View Work</span>
        <div className="w-5 h-9 border border-white/20 rounded-full relative">
          <div className="w-1.5 h-2 bg-indigoAccent rounded-full absolute left-1/2 -translate-x-1/2 top-1.5 animate-scroll-indicator" />
        </div>
      </div>
    </section>
  );
}
export default Hero;
