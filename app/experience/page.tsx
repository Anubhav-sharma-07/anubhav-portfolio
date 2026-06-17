"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Briefcase, Calendar, MapPin, Sparkles, TrendingUp, Users, Terminal } from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "Contra / Fiverr Projects", value: "14+", icon: <Briefcase className="h-4 w-4 text-purple-400" /> },
  { label: "Community Developers", value: "8,500+", icon: <Users className="h-4 w-4 text-cyan-400" /> },
  { label: "Code Repositories", value: "25+", icon: <Terminal className="h-4 w-4 text-pink-400" /> },
  { label: "Channel Engagement", value: "9.2%", icon: <TrendingUp className="h-4 w-4 text-green-400" /> },
];

const history = [
  {
    role: "Web Developer (Freelance)",
    company: "Self-Employed (Fiverr & Contra)",
    period: "2024 – Present",
    location: "New Delhi, India",
    points: [
      "Designed and delivered 'Ember & Oak' - a dark/gold aesthetic React.js restaurant UI delivered as a freelance project.",
      "Developing highly custom Shopify landing sections, static landing loops, and dynamic full-stack React systems.",
      "Formulating tiered SaaS development layouts targeting local Delhi-NCR commercial enterprises.",
    ],
  },
  {
    role: "Developer Brand Creator",
    company: "@code_orbit7 (Instagram)",
    period: "2023 – Present",
    location: "New Delhi, India",
    points: [
      "Producing detailed tutorials on API setups, Next.js setups, and AI prompting strategies.",
      "Designing cheatsheets and code summaries explaining algorithms (A*, DFS, BFS) and statistics.",
      "Sharing open-source boilerplate layouts to help junior programmers kickstart full-stack products.",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Background patterns */}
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
            Professional History
          </h1>
          <p className="mt-4 text-sm text-cyan-400 font-semibold uppercase tracking-widest">// Work History & Brand Metrics</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((row) => (
            <div key={row.label} className="rounded-xl border border-neutral-850 bg-neutral-900/10 p-5 backdrop-blur-md">
              <div className="flex justify-between items-center text-neutral-500 mb-3">
                {row.icon}
              </div>
              <div className="text-2xl font-black text-white">{row.value}</div>
              <div className="mt-1 text-[10px] font-semibold text-neutral-500 uppercase tracking-wider leading-snug">
                {row.label}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline block */}
        <div className="mt-16 relative border-l border-neutral-800 ml-4 pl-8 space-y-12">
          {history.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              <span className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-purple-500 bg-[#050505] text-purple-400">
                <Briefcase className="h-3 w-3" />
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{item.role}</h3>
                  <p className="text-sm text-purple-400 font-semibold">{item.company}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {item.period}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {item.location}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5 text-xs text-neutral-400 leading-relaxed list-disc list-inside">
                {item.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
