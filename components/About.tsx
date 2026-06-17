"use client";
import React from "react";
import { Award, Calendar, GraduationCap } from "lucide-react";

export function About() {
  const skills = [
    { name: "React", category: "frontend" },
    { name: "Next.js 14", category: "frontend" },
    { name: "TypeScript", category: "frontend" },
    { name: "Tailwind CSS", category: "frontend" },
    { name: "Framer Motion", category: "frontend" },
    { name: "Python", category: "ml" },
    { name: "Scikit-Learn", category: "ml" },
    { name: "SHAP", category: "ml" },
    { name: "LIME", category: "ml" },
    { name: "DiCE", category: "ml" },
    { name: "Llama 2", category: "ml" },
    { name: "FastAPI", category: "backend" },
    { name: "Supabase", category: "backend" },
    { name: "Docker", category: "backend" }
  ];

  return (
    <section id="about" className="relative z-10 mx-auto mt-28 w-full max-w-7xl px-6 md:px-12 select-none">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Column: Bio */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">
            <span className="text-indigoAccent mr-2">//</span> About Me
          </h2>
          <p className="text-sm text-neutral-355 leading-relaxed font-sans">
            I am a Web Developer and aspiring AI/ML engineer from New Delhi, currently pursuing a B.Tech in Computer Science and Engineering at BVCOE (Class of 2027). I specialize in designing and engineering premium web apps backed by explainable intelligence systems. Driven by mathematical logic and design aesthetics, I strive to turn complex machine learning operations into engaging user experiences.
          </p>

          {/* Metadata Chips */}
          <div className="pt-4 flex flex-wrap gap-2.5">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-neutral-300 font-mono">
              <GraduationCap className="w-3.5 h-3.5 text-indigoAccent" />
              <span>BVCOE Delhi (B.Tech CSE)</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-neutral-300 font-mono">
              <Award className="w-3.5 h-3.5 text-cyanAccent" />
              <span>7.7 CGPA</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-neutral-300 font-mono">
              <Calendar className="w-3.5 h-3.5 text-purple-400" />
              <span>Class of 2027</span>
            </div>
          </div>
        </div>

        {/* Right Column: Skills Grid */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">
            <span className="text-cyanAccent mr-2">//</span> Core Competencies
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#0f0f0f]/40 border border-white/5 hover:border-white/10 transition-colors"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    skill.category === "frontend"
                      ? "bg-cyanAccent"
                      : skill.category === "ml"
                      ? "bg-indigoAccent"
                      : "bg-purple-400"
                  }`}
                />
                <span className="text-xs text-neutral-300 font-mono font-semibold">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
