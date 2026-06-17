"use client";
import React from "react";
import { BookOpen, Users } from "lucide-react";

export function ResearchSection() {
  const tags = ["Random Forest", "SHAP", "LIME", "DiCE", "Llama 2", "MITRE ATT&CK"];

  return (
    <section id="research" className="relative z-10 mx-auto mt-28 w-full max-w-7xl px-6 md:px-12 select-none">
      <div className="mb-10 text-center sm:text-left">
        <h2 className="font-display text-2xl font-bold text-white">
          <span className="text-indigoAccent mr-2">//</span> Research & Publications
        </h2>
        <p className="mt-1 text-sm text-neutral-400">
          Academic investigations on model explainability in adversarial cybersecurity spaces.
        </p>
      </div>

      <div className="glass-card rounded-2xl border border-white/10 p-6 md:p-8 backdrop-blur-md">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-indigoAccent/10 text-indigoAccent border border-indigoAccent/20">
                IEEE Conference Under Review
              </span>
              <span className="text-neutral-500 text-xs">•</span>
              <span className="text-neutral-400 text-xs font-mono">Mobile Security Research</span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
              Hybrid XAI Framework for Android Malware Detection
            </h3>

            {/* Author team list */}
            <div className="flex items-center gap-2 text-xs text-neutral-450 font-sans flex-wrap">
              <Users className="w-4 h-4 text-cyanAccent shrink-0" />
              <span>
                Co-authors: <strong>Saptarshi Pandit</strong>, <strong>Devang Kishore</strong>
              </span>
              <span className="text-neutral-600">|</span>
              <span>
                Mentor: <strong>Dr. Vishal Sharma</strong>
              </span>
            </div>

            <p className="text-xs text-neutral-350 leading-relaxed font-sans">
              Designed a verification dashboard resolving greybox predictions in mobile threat intelligence software. The proposed framework pairs a high-accuracy Random Forest classifier with game-theoretic Shapley contributions (SHAP) and local surrogate algorithms (LIME), parsing attribution matrices into the Llama 2 LLM to generate automated, readable threat reports corresponding to the MITRE ATT&CK security matrix.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-[#0a0a0a] border border-white/5 text-neutral-450 hover:text-neutral-300 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 self-end md:self-center">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-white text-black rounded-lg hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              View Paper <BookOpen className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export default ResearchSection;
