"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Search, ExternalLink, ArrowRight, Layers, Cpu } from "lucide-react";
import Link from "next/link";

const projectsList = [
  {
    id: "spendlens",
    title: "SpendLens",
    subtitle: "AI Tool Spend Auditor",
    category: "Full-Stack",
    tagline: "SaaS micro-product auditing team tool subscriptions for cost efficiency",
    tech: ["React.js", "FastAPI", "Vercel", "Tailwind CSS"],
    caseStudyUrl: "/projects/spendlens",
    isCaseStudy: true,
  },
  {
    id: "brain-tumor",
    title: "Brain Tumor CNN Classifier",
    subtitle: "Deep Learning Medical Imaging",
    category: "AI & ML",
    tagline: "MRI-based tumor classification using transfer learning models",
    tech: ["Python", "TensorFlow", "EfficientNetB0", "Keras"],
    caseStudyUrl: "/projects/brain-tumor",
    isCaseStudy: true,
  },
  {
    id: "aria",
    title: "Aria - Voice Agent",
    subtitle: "Real-time Telephony Conversational AI",
    category: "AI & ML",
    tagline: "Telephony agent merging Twilio voice with Claude API reasoning",
    tech: ["Flask", "Twilio", "Claude API", "Python"],
    caseStudyUrl: "#",
    isCaseStudy: false,
  },
  {
    id: "finance-platform",
    title: "Personal Finance Platform",
    subtitle: "Predictive Budget & Forecasting",
    category: "Full-Stack",
    tagline: "Forecasting future cashflows via Facebook Prophet time-series models",
    tech: ["Next.js", "FastAPI", "Prophet", "Python"],
    caseStudyUrl: "#",
    isCaseStudy: false,
  },
  {
    id: "hack2hire",
    title: "Hack2Hire Mock Engine",
    subtitle: "AI-Powered Technical Evaluator",
    category: "AI & ML",
    tagline: "NLP pipeline scoring student answers for mock hiring trials",
    tech: ["React.js", "Python", "NLP Pipeline", "NLTK"],
    caseStudyUrl: "#",
    isCaseStudy: false,
  },
];

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState("All");

  const filtered = projectsList.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedTab === "All" ||
      project.category.toLowerCase().replace("& ", "") === selectedTab.toLowerCase().replace("& ", "");

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-white transition-colors mb-12"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Back to Dashboard
        </Link>

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Projects Vault
            </h1>
            <p className="mt-2 text-sm text-neutral-400">Teasers, SaaS models, and core AI architectures</p>
          </div>

          {/* Search bar */}
          <div className="relative w-full max-w-xs">
            <Search className="absolute top-3 left-3 h-4 w-4 text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech stack or title..."
              className="w-full rounded-full border border-neutral-800 bg-neutral-900/40 py-2.5 pr-4 pl-9 text-xs text-white placeholder-neutral-500 focus:border-purple-500 focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-2 border-b border-neutral-900 pb-3">
          {["All", "AI & ML", "Full-Stack"].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedTab === tab
                  ? "bg-white text-black font-bold"
                  : "border border-neutral-800 bg-neutral-900/30 text-neutral-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layoutId={`proj-${project.id}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col justify-between rounded-xl border border-neutral-850 bg-neutral-900/10 p-5 backdrop-blur-sm hover:border-neutral-700/80 hover:bg-neutral-900/30 transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-center text-[10px] font-semibold text-neutral-400 uppercase">
                    <span className="flex items-center gap-1">
                      {project.category.includes("AI") ? <Cpu className="h-3 w-3 text-purple-400" /> : <Layers className="h-3 w-3 text-cyan-400" />}
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-500">{project.subtitle}</p>
                  <p className="mt-3.5 text-xs leading-relaxed text-neutral-400 line-clamp-3">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-800/40">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="rounded bg-neutral-950 px-2 py-0.5 text-[9px] text-neutral-300">
                        {t}
                      </span>
                    ))}
                  </div>

                  {project.isCaseStudy ? (
                    <Link
                      href={project.caseStudyUrl}
                      className="group inline-flex w-full items-center justify-between rounded-lg bg-white/5 border border-white/5 py-2 px-3 text-xs font-bold text-white hover:bg-white hover:text-black transition-all"
                    >
                      Read Case Study <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  ) : (
                    <span className="inline-block w-full text-center py-2 text-[10px] text-neutral-500 font-semibold border border-neutral-900 rounded-lg select-none bg-neutral-950/20">
                      Standard Preview Only
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
