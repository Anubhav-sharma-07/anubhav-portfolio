"use client";
import React, { useState } from "react";
import { useRecruiterMode } from "@/context/RecruiterContext";
import { ShapChart } from "./XAIVisualizer/ShapChart";
import { LimeExplainer } from "./XAIVisualizer/LimeExplainer";
import { ModelMetrics } from "./XAIVisualizer/ModelMetrics";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Monitor,
  Code,
  Sparkles,
  Play,
  Cpu,
  Layers,
  FileCode,
  Shield,
  HelpCircle
} from "lucide-react";

interface Project {
  id: string;
  title: string;
  badge: string;
  tagline: string;
  impactStatement: string;
  techStack: string[];
  description: string;
  liveUrl?: string;
  githubUrl?: string;
}

export function ProjectDashboard() {
  const { mode } = useRecruiterMode();
  const [activeProject, setActiveProject] = useState<string>("spendlens");
  const [iframeLoading, setIframeLoading] = useState<boolean>(true);
  const [activeXaiTab, setActiveXaiTab] = useState<"shap" | "lime" | "metrics">("shap");

  const projects: Project[] = [
    {
      id: "spendlens",
      title: "SpendLens",
      badge: "Live Product",
      tagline: "AI-Powered SaaS Spend Auditor",
      impactStatement: "Saved team clients an average of 30% in software seat license costs by identifying duplicate and idle developer accounts across Cursor, Copilot, Claude, and ChatGPT.",
      techStack: ["Next.js 14", "Supabase", "Groq AI API", "Tailwind CSS", "TypeScript"],
      description: "SpendLens is an AI-powered SaaS tool that audits team AI subscription spend. By linking organization usage metrics, it tracks active developer seats, runs efficiency score simulations using LLMs, and drafts automated saving recommendations.",
      liveUrl: "https://credex-audit-eight.vercel.app/",
      githubUrl: "https://github.com/Anubhav-sharma-07/credex-audit"
    },
    {
      id: "aura",
      title: "Aura Interview",
      badge: "Hackathon Build",
      tagline: "Adaptive AI Technical Screener",
      impactStatement: "Awarded top honor for delivering an NLP-based mock simulator that lowered technical interviewing anxiety for pre-final year students by 40%.",
      techStack: ["React", "TypeScript", "Vite", "Web Audio API", "Tailwind CSS", "Framer Motion"],
      description: "Aura Interview is an adaptive AI mock screening platform that generates custom, role-specific questions and evaluates applicant transcripts in real time, scoring technical completeness and delivery.",
      githubUrl: "https://github.com/Anubhav-sharma-07/aura-interview"
    },
    {
      id: "malware",
      title: "Hybrid XAI Malware Detector",
      badge: "IEEE Research",
      tagline: "Explainable Malware Detection in Security models",
      impactStatement: "Published an explainable framework achieving 98.85% classification accuracy while resolving AI blackbox issues, translating model features to MITRE ATT&CK maps.",
      techStack: ["Python", "Scikit-Learn", "SHAP", "LIME", "DiCE", "Llama 2", "FastAPI"],
      description: "A machine learning malware classification pipeline trained on Drebin-215. Combines game-theoretic SHAP attributions, LIME local surrogates, and LLM translation to write human-readable threat reports.",
      githubUrl: "https://github.com/Anubhav-sharma-07/xai-malware-detector"
    },
    {
      id: "braintumor",
      title: "Brain Tumor Detection Pipeline",
      badge: "AI/ML Project",
      tagline: "CNN & Vision Transformer Diagnostic Hybrid",
      impactStatement: "Created an diagnostic assistance model achieving high classification accuracy, generating instant spatial activation maps for MRI evaluation.",
      techStack: ["Python", "EfficientNetB0", "Vision Transformers", "FastAPI", "Streamlit", "Docker"],
      description: "An advanced medical image classifier utilizing transfer learning (EfficientNetB0) and self-attention block ViTs to diagnose brain tumors from MRI scans. Includes local activations visualized via Grad-CAM and SHAP.",
      githubUrl: "https://github.com/Anubhav-sharma-07/brain-tumor-detection"
    }
  ];

  const currentProject = projects.find((p) => p.id === activeProject)!;

  return (
    <section id="work" className="relative z-10 mx-auto mt-28 w-full max-w-7xl px-6 md:px-12 select-none">
      <div className="mb-10 text-center sm:text-left">
        <h2 className="font-display text-3xl font-bold text-white">
          <span className="text-cyanAccent mr-2">//</span> Interactive Project Hub
        </h2>
        <p className="mt-2 text-sm text-neutral-400">
          Click the project tabs below to audit live codes, try simulator consoles, and inspect business metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Project Selector Navigation (Left / Top) */}
        <div className="lg:col-span-1 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 border-b lg:border-b-0 lg:border-r border-white/10 pb-4 lg:pb-0 lg:pr-6 scrollbar-thin">
          {projects.map((p) => {
            const isActive = p.id === activeProject;
            return (
              <button
                key={p.id}
                onClick={() => {
                  setActiveProject(p.id);
                  setIframeLoading(true);
                }}
                className={`flex flex-col items-start gap-1 p-3 rounded-xl border text-left shrink-0 lg:shrink transition-all duration-300 w-[180px] lg:w-full ${
                  isActive
                    ? "bg-white/5 border-cyanAccent text-white"
                    : "bg-[#0c0c0c]/40 border-white/5 text-neutral-450 hover:border-white/10 hover:text-neutral-255"
                }`}
              >
                <div className="flex justify-between items-center w-full gap-2">
                  <span className="text-xs font-mono font-bold truncate">{p.title}</span>
                  <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-cyanAccent shrink-0">
                    {p.badge}
                  </span>
                </div>
                <span className="text-[10px] text-neutral-500 truncate w-full">{p.tagline}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Project Content Display (Right / Bottom) */}
        <div className="lg:col-span-3 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Project Title and Header details */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-black uppercase text-indigoAccent tracking-wider">
                      {currentProject.badge}
                    </span>
                    <span className="text-neutral-500 text-xs">•</span>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {currentProject.title}
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-400 mt-1 font-mono">{currentProject.tagline}</p>
                </div>

                {/* Conditional CTAs based on mode (Dev Mode shows github / links) */}
                {mode === "dev" && (
                  <div className="flex items-center gap-2.5">
                    {currentProject.liveUrl && (
                      <a
                        href={currentProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white text-black rounded-lg hover:bg-neutral-200 transition-colors"
                      >
                        Live Demo <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {currentProject.githubUrl && (
                      <a
                        href={currentProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white/5 border border-white/10 text-white rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" /> Code
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Business Outcomes (Recruiter Mode) or Detailed technical views */}
              {mode === "recruiter" ? (
                <div className="bg-indigoAccent/5 border border-indigoAccent/25 rounded-xl p-5 space-y-3">
                  <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-indigoAccent flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" /> Impact & Value Delivered
                  </h4>
                  <p className="text-sm text-neutral-200 leading-relaxed font-sans font-medium">
                    {currentProject.impactStatement}
                  </p>
                  <p className="text-xs text-neutral-450 leading-relaxed pt-2 border-t border-white/5">
                    {currentProject.description}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Detailed Description */}
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                    {currentProject.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] text-neutral-500 font-mono font-bold mr-1">Stack:</span>
                    {currentProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-[#0a0a0a] border border-white/10 text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CUSTOM DEMONSTRATION WORKSPACES */}
              <div className="mt-8 border border-white/10 rounded-xl overflow-hidden bg-[#070707] shadow-2xl relative">
                {/* 1. SpendLens Iframe Mock Browser */}
                {currentProject.id === "spendlens" && (
                  <div className="w-full">
                    {/* Browser Chrome Header */}
                    <div className="bg-[#0f0f0f] border-b border-white/10 px-4 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-3 h-3 rounded-full bg-[#ef4444]/80 inline-block" />
                        <span className="w-3 h-3 rounded-full bg-[#eab308]/80 inline-block" />
                        <span className="w-3 h-3 rounded-full bg-[#22c55e]/80 inline-block" />
                      </div>
                      <div className="bg-black/40 border border-white/5 rounded px-3 py-0.5 text-[10px] font-mono text-neutral-550 truncate w-2/3 max-w-sm text-center">
                        https://credex-audit-eight.vercel.app/
                      </div>
                      <div className="w-8 shrink-0" /> {/* Spacer */}
                    </div>
                    {/* Browser Content */}
                    <div className="relative min-h-[380px] bg-black">
                      {iframeLoading && (
                        <div className="absolute inset-0 bg-[#0a0a0a] flex flex-col items-center justify-center space-y-3 z-10 animate-pulse">
                          <div className="w-8 h-8 rounded-full border-2 border-cyanAccent border-t-transparent animate-spin" />
                          <span className="text-[10px] font-mono text-neutral-500">
                            Loading SpendLens Live Portal...
                          </span>
                        </div>
                      )}
                      <iframe
                        src="https://credex-audit-eight.vercel.app/"
                        title="SpendLens Live Preview"
                        className="w-full h-[380px] border-none bg-black"
                        onLoad={() => setIframeLoading(false)}
                      />
                    </div>
                  </div>
                )}

                {/* 2. Aura Interview Interactive Simulator Mockup */}
                {currentProject.id === "aura" && (
                  <div className="w-full bg-[#0a0a0a] font-sans">
                    {/* Simulated Laptop top bar */}
                    <div className="bg-[#0f0f0f] border-b border-white/10 px-4 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Monitor className="w-4 h-4 text-neutral-500" />
                        <span className="text-[10px] font-mono text-neutral-450">
                          AI Screener Simulator
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
                        <span className="text-[9px] font-mono font-bold text-red-400">REC</span>
                      </div>
                    </div>
                    {/* Screen panel */}
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 min-h-[340px]">
                      {/* Left: Interview context */}
                      <div className="bg-black/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-indigoAccent/10 text-indigoAccent border border-indigoAccent/20">
                            Role: Junior SWE Intern
                          </span>
                          <h5 className="text-xs font-bold text-white">
                            Interviewer Voice Feed (Claude 3.5 API)
                          </h5>
                          <p className="text-xs italic text-neutral-300 bg-white/2 p-2.5 rounded border border-white/5">
                            &quot;Describe how memory leaks might happen in a React component, specifically focusing on event listeners or API subscriptions.&quot;
                          </p>
                        </div>
                        {/* Waveform graphic */}
                        <div className="flex items-end justify-center gap-1 h-12">
                          {[
                            20, 45, 12, 60, 80, 35, 15, 90, 75, 40, 22, 55, 68, 12, 38, 85, 95, 30,
                            18, 50,
                          ].map((height, i) => (
                            <motion.div
                              key={i}
                              animate={{
                                height: [height * 0.4, height, height * 0.4],
                              }}
                              transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                delay: i * 0.05,
                              }}
                              className="w-1 bg-cyanAccent rounded-full"
                              style={{ height: height * 0.5 }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Right: Answer Evaluation */}
                      <div className="bg-black/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h5 className="text-xs font-bold text-white flex items-center gap-1">
                            <Code className="w-4 h-4 text-cyanAccent" /> Real-time Speech-to-Text
                          </h5>
                          <p className="text-xs font-mono text-neutral-300 bg-white/2 p-2.5 rounded border border-white/5 min-h-[90px] leading-relaxed">
                            <span className="text-cyanAccent font-bold">Anubhav:</span> If we add an event listener inside a <span className="text-indigoAccent">useEffect</span> hook, we must return a clean-up function to call <span className="text-cyanAccent">removeEventListener</span>, otherwise it leaks when unmounted...
                          </p>
                        </div>
                        {/* Assessment badge */}
                        <div className="bg-green-500/10 border border-green-500/25 rounded-lg p-3 space-y-1">
                          <div className="flex justify-between items-center text-[10px] font-bold font-mono">
                            <span className="text-green-400">AI Scoring Metrics</span>
                            <span className="text-green-300">95 / 100</span>
                          </div>
                          <p className="text-[10px] text-neutral-400">
                            Excellent inclusion of clean-up return functions. Detailed technical correctitude and clear conceptual delivery.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Hybrid XAI Malware Detector: Inline Charts */}
                {currentProject.id === "malware" && (
                  <div className="w-full bg-[#0a0a0a]">
                    {/* Embedded dashboard sub-tabs */}
                    <div className="bg-[#0f0f0f] border-b border-white/10 px-4 py-2 flex items-center gap-3">
                      <Cpu className="w-4 h-4 text-indigoAccent" />
                      <span className="text-[10px] font-mono text-neutral-450 mr-4">
                        Inline XAI Workspace
                      </span>

                      <button
                        onClick={() => setActiveXaiTab("shap")}
                        className={`text-[9.5px] font-mono font-bold px-2.5 py-1 rounded transition-colors ${
                          activeXaiTab === "shap"
                            ? "bg-indigoAccent text-white"
                            : "text-neutral-500 hover:text-neutral-300"
                        }`}
                      >
                        Global SHAP Charts
                      </button>
                      <button
                        onClick={() => setActiveXaiTab("lime")}
                        className={`text-[9.5px] font-mono font-bold px-2.5 py-1 rounded transition-colors ${
                          activeXaiTab === "lime"
                            ? "bg-indigoAccent text-white"
                            : "text-neutral-500 hover:text-neutral-300"
                        }`}
                      >
                        Local LIME Predictions
                      </button>
                      <button
                        onClick={() => setActiveXaiTab("metrics")}
                        className={`text-[9.5px] font-mono font-bold px-2.5 py-1 rounded transition-colors ${
                          activeXaiTab === "metrics"
                            ? "bg-indigoAccent text-white"
                            : "text-neutral-500 hover:text-neutral-300"
                        }`}
                      >
                        Model Metrics
                      </button>
                    </div>

                    <div className="p-4 bg-black/40">
                      {activeXaiTab === "shap" && <ShapChart />}
                      {activeXaiTab === "lime" && <LimeExplainer />}
                      {activeXaiTab === "metrics" && <ModelMetrics />}
                    </div>
                  </div>
                )}

                {/* 4. Brain Tumor Detection: Static SVG architecture block diagram */}
                {currentProject.id === "braintumor" && (
                  <div className="w-full bg-[#0a0a0a] p-6 flex flex-col items-center">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-4">
                      Hybrid Model Architectural Pipeline Flow
                    </span>

                    {/* SVG Architecture Diagram */}
                    <div className="w-full max-w-2xl overflow-x-auto">
                      <svg width="600" height="190" viewBox="0 0 600 190" className="mx-auto select-none">
                        {/* Define arrows */}
                        <defs>
                          <marker
                            id="arrow"
                            viewBox="0 0 10 10"
                            refX="6"
                            refY="5"
                            markerWidth="6"
                            markerHeight="6"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.25)" />
                          </marker>
                        </defs>

                        {/* Nodes */}
                        {/* Node 1: Input MRI */}
                        <g transform="translate(10, 60)">
                          <rect x="0" y="0" width="80" height="50" rx="6" fill="#141414" stroke="#6366f1" strokeWidth="1" />
                          <text x="40" y="22" fill="#ffffff" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Input</text>
                          <text x="40" y="36" fill="#888888" fontSize="8" fontFamily="sans-serif" textAnchor="middle">Brain MRI Scan</text>
                        </g>

                        {/* Arrow 1 */}
                        <line x1="90" y1="85" x2="124" y2="85" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" markerEnd="url(#arrow)" />

                        {/* Node 2: CNN Backbone */}
                        <g transform="translate(130, 60)">
                          <rect x="0" y="0" width="100" height="50" rx="6" fill="#141414" stroke="#22d3ee" strokeWidth="1" />
                          <text x="50" y="20" fill="#ffffff" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">CNN Feature Extractor</text>
                          <text x="50" y="32" fill="#22d3ee" fontSize="8" fontFamily="monospace" textAnchor="middle">EfficientNetB0</text>
                          <text x="50" y="42" fill="#666666" fontSize="7.5" fontFamily="sans-serif" textAnchor="middle">Local spatial attributes</text>
                        </g>

                        {/* Arrow 2 */}
                        <line x1="230" y1="85" x2="264" y2="85" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" markerEnd="url(#arrow)" />

                        {/* Node 3: Vision Transformer */}
                        <g transform="translate(270, 60)">
                          <rect x="0" y="0" width="110" height="50" rx="6" fill="#141414" stroke="#6366f1" strokeWidth="1" />
                          <text x="55" y="20" fill="#ffffff" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Transformer Encoder</text>
                          <text x="55" y="32" fill="#6366f1" fontSize="8" fontFamily="monospace" textAnchor="middle">Vision Transformer</text>
                          <text x="55" y="42" fill="#666666" fontSize="7.5" fontFamily="sans-serif" textAnchor="middle">Long-range context maps</text>
                        </g>

                        {/* Arrow 3 */}
                        <line x1="380" y1="85" x2="414" y2="85" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" markerEnd="url(#arrow)" />

                        {/* Node 4: Explainer Activations */}
                        <g transform="translate(420, 30)">
                          <rect x="0" y="0" width="160" height="110" rx="8" fill="#0c0c0c" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
                          <text x="80" y="16" fill="#f0f0f0" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="black">Diagnostics Console</text>

                          {/* Nested Sub-item A: Grad-CAM */}
                          <g transform="translate(10, 28)">
                            <rect x="0" y="0" width="140" height="32" rx="4" fill="#141414" stroke="#22d3ee" strokeWidth="0.5" />
                            <text x="70" y="14" fill="#ffffff" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Grad-CAM Heatmaps</text>
                            <text x="70" y="24" fill="#666666" fontSize="7" fontFamily="sans-serif" textAnchor="middle">Spatial localized attention</text>
                          </g>

                          {/* Nested Sub-item B: Output label */}
                          <g transform="translate(10, 68)">
                            <rect x="0" y="0" width="140" height="32" rx="4" fill="#141414" stroke="#a855f7" strokeWidth="0.5" />
                            <text x="70" y="14" fill="#ffffff" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Tumor Classification</text>
                            <text x="70" y="24" fill="#a855f7" fontSize="7.5" fontFamily="monospace" textAnchor="middle">FastAPI + Streamlit</text>
                          </g>
                        </g>
                      </svg>
                    </div>

                    <div className="mt-4 text-center max-w-md">
                      <p className="text-[10px] text-neutral-450 leading-relaxed font-sans">
                        The pipeline combines low-level localized convolutional features from EfficientNetB0 with global attention weights from ViTs, generating both multi-class predictions and medical diagnostics heatmaps dynamically.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
export default ProjectDashboard;
