"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, MapPin, Award, ArrowLeft, GraduationCap, Globe } from "lucide-react";
import Link from "next/link";

const coursework = [
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Data Structures & Algorithms",
  "Probability & Statistics",
  "Linear Algebra",
  "Database Management Systems",
  "Web Technologies",
  "Computer Networks",
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl">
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
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            About Me & Education
          </h1>
          <p className="mt-4 text-sm text-purple-400 font-semibold uppercase tracking-widest">// Student Profile & Interests</p>
        </motion.div>

        {/* Bio Section */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6 text-sm text-neutral-400 leading-relaxed">
            <p>
              I am a pre-final year Computer Science & Engineering student at **Bharati Vidyapeeth’s College of Engineering (BVCOE)**, New Delhi. With a solid analytical grounding in mathematics and algorithms, I focus on building machine learning products and deploying them as modern, highly scalable full-stack applications.
            </p>
            <p>
              My interest lies in the intersection of **Explainable Machine Learning (XAI)** and **telephony systems**, creating models that are not only highly accurate but transparent in their decision-making process. I have co-authored research targeting Android malware detection models with advanced attribution techniques like SHAP, LIME, and counterfactual matrices.
            </p>

            <div className="rounded-xl border border-neutral-800 bg-neutral-900/10 p-6 backdrop-blur-md">
              <h3 className="font-display text-sm font-bold text-white flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-purple-400" /> Statement of Interest
              </h3>
              <p className="mt-3 text-xs leading-relaxed">
                Applying to the **ML Summer School 2026** to deepen my theoretical foundations in machine learning, connect with researchers, and accelerate my growth toward applied AI research and development.
              </p>
            </div>
          </div>

          {/* Quick Stats sidebar */}
          <div className="space-y-6">
            <div className="rounded-xl border border-neutral-800 bg-neutral-900/15 p-5 backdrop-blur-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Affiliation</span>
              <h4 className="mt-2 text-sm font-bold text-white leading-snug">
                Bharati Vidyapeeth’s College of Engineering
              </h4>
              <p className="mt-1 text-xs text-neutral-500">IP University, New Delhi</p>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-neutral-400">
                <MapPin className="h-3.5 w-3.5" /> New Delhi, India
              </div>
            </div>

            <div className="rounded-xl border border-neutral-800 bg-neutral-900/15 p-5 backdrop-blur-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Degree & CGPA</span>
              <h4 className="mt-2 text-sm font-bold text-white">B.Tech in CSE</h4>
              <p className="mt-1 text-xs text-purple-400 font-semibold">CGPA: 7.7 / 10</p>
              <p className="mt-3 text-xs text-neutral-500">Aug 2021 – Jun 2025 (Expected)</p>
            </div>

            <div className="rounded-xl border border-neutral-800 bg-neutral-900/15 p-5 backdrop-blur-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Languages</span>
              <div className="mt-3 space-y-2 text-xs text-neutral-400">
                <div className="flex justify-between items-center">
                  <span>English</span>
                  <span className="text-[10px] text-purple-400 font-bold">Professional</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Hindi</span>
                  <span className="text-[10px] text-purple-400 font-bold">Native</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Coursework details */}
        <div className="mt-16">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-purple-400" /> Relevant Engineering Coursework
          </h3>
          <p className="mt-1 text-xs text-neutral-500">Foundational computer science topics from my academic semesters</p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {coursework.map((course) => (
              <div
                key={course}
                className="rounded-lg border border-neutral-800/80 bg-neutral-900/10 px-4 py-3 text-xs text-neutral-300 hover:border-neutral-700 hover:bg-neutral-900/30 transition-all duration-200"
              >
                {course}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
