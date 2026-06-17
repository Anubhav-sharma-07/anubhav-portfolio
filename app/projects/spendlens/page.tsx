"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, ShieldAlert, Award, PlayCircle, Layers, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const savingsData = [
  { tool: "GitHub Copilot", licenses: 12, inactive: 4, cost: 760, score: 66 },
  { tool: "Claude Professional", licenses: 8, inactive: 3, cost: 540, score: 58 },
  { tool: "ChatGPT Plus Team", licenses: 15, inactive: 7, cost: 1250, score: 45 },
  { tool: "Gemini Advanced", licenses: 6, inactive: 2, cost: 240, score: 72 },
];

export default function SpendLensStudy() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-white transition-colors mb-12"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Back to Projects
        </Link>

        {/* Hero title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="rounded bg-purple-500/10 px-2.5 py-1 text-[10px] font-bold tracking-widest text-purple-300 uppercase">
            Case Study - SaaS Auditor
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            SpendLens — AI Tool Auditor
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Automating cost efficiency and auditing corporate subscription redundances.
          </p>
        </motion.div>

        {/* Live CTA */}
        <div className="mt-8 flex gap-4">
          <a
            href="https://credex-audit-eight.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-black hover:bg-neutral-200 transition-colors"
          >
            Visit Live Project <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Problems & Solutions Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-6">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider text-red-400">The Problem</h3>
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">
              Teams often buy overlapping AI developer tool licenses (Cursor, GitHub Copilot, Claude, ChatGPT Team, Gemini Advanced) without clear visibility on who is using what. Inactive seats go unnoticed, running up software budgets.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-6">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider text-green-400">The Solution</h3>
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">
              SpendLens audits team license invitations, activity frequencies, and command scopes. It assigns a **Smart Usage Score** to each seat and automatically constructs saving profiles, trimming unutilized software expenses.
            </p>
          </div>
        </div>

        {/* Tech architecture */}
        <div className="mt-16">
          <h3 className="font-display text-lg font-bold text-white">System Architecture</h3>
          <p className="mt-1 text-xs text-neutral-500">FastAPI backend powering React.js dashboards</p>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-5">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">Frontend</span>
              <h4 className="mt-2 text-sm font-bold text-white">React & Tailwind</h4>
              <p className="mt-2 text-xs text-neutral-500">
                Responsive layouts displaying subscription dashboards, seat statuses, and potential cost cuts.
              </p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-5">
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">Backend Engine</span>
              <h4 className="mt-2 text-sm font-bold text-white">FastAPI & Python</h4>
              <p className="mt-2 text-xs text-neutral-500">
                Low-latency API loops fetching application logs, aggregating stats, and executing analysis reports.
              </p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-5">
              <span className="text-[10px] font-bold text-pink-400 uppercase tracking-widest">Auditing Pipeline</span>
              <h4 className="mt-2 text-sm font-bold text-white">Usage Analytics</h4>
              <p className="mt-2 text-xs text-neutral-500">
                Weighted analytical matrix that checks keyboard activities, editor ticks, and prompt submissions.
              </p>
            </div>
          </div>
        </div>

        {/* Visual mock UI element */}
        <div className="mt-16 rounded-xl border border-neutral-800 bg-neutral-950 p-6">
          <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
            SpendLens Audit Simulator
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-800 text-neutral-500 uppercase tracking-wider">
                  <th className="pb-3">AI Tool</th>
                  <th className="pb-3 text-center">Total Seats</th>
                  <th className="pb-3 text-center">Unused Seats</th>
                  <th className="pb-3 text-center">Score</th>
                  <th className="pb-3 text-right">Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900 text-neutral-300">
                {savingsData.map((row) => (
                  <tr key={row.tool} className="hover:bg-white/2 transition-colors">
                    <td className="py-3 font-semibold text-white">{row.tool}</td>
                    <td className="py-3 text-center">{row.licenses}</td>
                    <td className="py-3 text-center text-red-400 font-bold">{row.inactive}</td>
                    <td className="py-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.score > 70 ? "bg-green-500/10 text-green-400" : row.score > 55 ? "bg-yellow-500/10 text-yellow-400" : "bg-red-500/10 text-red-400"
                      }`}>
                        {row.score}%
                      </span>
                    </td>
                    <td className="py-3 text-right text-green-400 font-bold">${row.cost}/mo</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
