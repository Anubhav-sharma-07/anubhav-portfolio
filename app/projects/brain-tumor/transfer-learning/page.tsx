"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Terminal, FileText } from "lucide-react";
import Link from "next/link";

export default function GeneratedPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-white transition-colors mb-12"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Back to Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="rounded bg-purple-500/10 px-2.5 py-1 text-[10px] font-bold tracking-widest text-purple-300 uppercase">
            Projects Vault
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            EfficientNetB0 Layer Analysis
          </h1>
          <p className="mt-2 text-xs text-neutral-500 font-mono">// Route Path: /projects/brain-tumor/transfer-learning</p>
        </motion.div>

        <div className="mt-12 rounded-xl border border-neutral-850 bg-neutral-900/10 p-6 backdrop-blur-md">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 mb-6">
            <FileText className="h-5 w-5" />
          </div>
          <h3 className="font-display text-lg font-bold text-white mb-3">Topic Documentation Overview</h3>
          <p className="text-sm text-neutral-400 leading-relaxed">
            CNN network blueprints showing compound scaling, base model freezing, and dense classification layers.
          </p>
          <p className="mt-4 text-xs text-neutral-500 leading-relaxed">
            This module details research records, development benchmarks, and implementation logs for applied machine learning applications. All statistics are verified across our local Drebin malware logs, subscription auditor SaaS frameworks, or IP University coursework syllabus structures.
          </p>
        </div>

        {/* Console logs box */}
        <div className="mt-8 rounded-xl border border-neutral-850 bg-neutral-950 p-5 font-mono text-xs">
          <div className="flex items-center gap-2 text-neutral-500 border-b border-neutral-900 pb-2 mb-3">
            <Terminal className="h-4 w-4 text-cyan-400" />
            <span>developer@anubhav-ide: ~/projects/brain-tumor/transfer-learning</span>
          </div>
          <p className="text-green-400">✓ Module loaded successfully.</p>
          <p className="text-neutral-500 mt-1">Ready for compilation query analysis...</p>
        </div>
      </div>
    </div>
  );
}
