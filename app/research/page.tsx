"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, AlertCircle, ShieldAlert, Cpu, BarChart2, FileText } from "lucide-react";
import Link from "next/link";

const shapData = [
  { feature: "android.permission.SEND_SMS", shapValue: 0.38, description: "Highly predictive of premium billing scams" },
  { feature: "android.permission.READ_PHONE_STATE", shapValue: 0.29, description: "Used for device fingerprinting and profiling" },
  { feature: "Ljava/lang/Runtime;->exec", shapValue: 0.22, description: "Execution of native shell commands" },
  { feature: "android.permission.RECEIVE_BOOT_COMPLETED", shapValue: 0.18, description: "Autostart persistence routines" },
  { feature: "android.permission.WRITE_SMS", shapValue: 0.14, description: "Concealing outgoing transactional trails" },
];

export default function ResearchPage() {
  const [selectedFeature, setSelectedFeature] = useState<any>(shapData[0]);

  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Grid overlay */}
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
            Research & Publications
          </h1>
          <p className="mt-4 text-sm text-pink-400 font-semibold uppercase tracking-widest">// Explainable AI & Security</p>
        </motion.div>

        {/* Paper Card */}
        <div className="mt-12 rounded-2xl border border-neutral-800 bg-neutral-900/10 p-6 md:p-8 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded bg-pink-500/10 px-2.5 py-1 text-xs font-semibold text-pink-300 uppercase">
              IEEE Format
            </span>
            <span className="text-xs text-neutral-500">•</span>
            <span className="text-xs text-neutral-400 font-medium">Under Submission (2024)</span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-white leading-tight">
            Hybrid Explainable AI Framework for Android Malware Detection
          </h2>

          <div className="mt-4 flex flex-wrap gap-2 text-xs text-neutral-400">
            <span>Co-Authors: <strong>Saptarshi Pandit</strong>, <strong>Devang Kishore</strong></span>
            <span>|</span>
            <span>Mentor: <strong>Prof. Vishal Sharma (BVCOE)</strong></span>
          </div>

          <p className="mt-6 text-sm text-neutral-300 leading-relaxed">
            This research presents a high-accuracy hybrid machine learning architecture that identifies malicious Android applications (APK signature payloads) and offers human-interpretable reasons for classifications. The pipeline combines a Random Forest base model with SHAP, LIME, and DiCE explainers, backed by a Llama 2 LLM translation layer mapping feature triggers to MITRE ATT&CK threat profiles.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 border-t border-neutral-800/80 pt-6">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">Base Accuracy</span>
              <p className="mt-1 text-xl font-black text-white">98.85%</p>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">Dataset</span>
              <p className="mt-1 text-xs font-bold text-neutral-300">Drebin-215 (APKs)</p>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">Methodology</span>
              <p className="mt-1 text-xs font-bold text-neutral-300">Random Forest + XAI</p>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">LLM Translator</span>
              <p className="mt-1 text-xs font-bold text-neutral-300">Llama 2 (MITRE Synthesis)</p>
            </div>
          </div>
        </div>

        {/* Explainability visualization section */}
        <div className="mt-16">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <BarChart2 className="h-5 w-5 text-pink-400" /> Interactive SHAP Feature Importance (Drebin-215)
          </h3>
          <p className="mt-1 text-xs text-neutral-500">
            Select a feature from the dataset below to see its statistical importance score.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-5">
            {/* Chart list */}
            <div className="md:col-span-3 space-y-3">
              {shapData.map((data) => (
                <div
                  key={data.feature}
                  onClick={() => setSelectedFeature(data)}
                  className={`cursor-pointer rounded-lg border p-4 transition-all ${
                    selectedFeature.feature === data.feature
                      ? "border-pink-500/50 bg-pink-500/5"
                      : "border-neutral-800 bg-neutral-900/10 hover:border-neutral-700"
                  }`}
                >
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="font-mono text-neutral-300">{data.feature.split(".").pop()}</span>
                    <span className="text-pink-400">SHAP: +{data.shapValue}</span>
                  </div>
                  {/* Bar */}
                  <div className="h-2 w-full rounded-full bg-neutral-900 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${data.shapValue * 100}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-gradient-to-r from-pink-500 to-purple-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Explanation box */}
            <div className="md:col-span-2 flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/20 p-5 backdrop-blur-md">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-pink-400">Feature Description</span>
                <h4 className="mt-2 font-mono text-xs font-bold text-white break-all">
                  {selectedFeature.feature}
                </h4>
                <p className="mt-4 text-xs text-neutral-400 leading-relaxed">
                  {selectedFeature.description}
                </p>
              </div>
              <div className="mt-6 border-t border-neutral-800/80 pt-4 text-[10px] text-neutral-500 flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5 text-pink-400 shrink-0" />
                <span>Malware models attribute high weight to unauthorized SMS interception loops.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Explainers definitions */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-5">
            <h4 className="font-display text-sm font-bold text-white">SHAP Explanations</h4>
            <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
              Provides game-theoretic Shapley values to measure the global contribution of permissions across all analyzed APK logs.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-5">
            <h4 className="font-display text-sm font-bold text-white">LIME (Local Explanations)</h4>
            <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
              Approximates the model locally around specific files to explain why a single target APK was classified as malware.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-5">
            <h4 className="font-display text-sm font-bold text-white">DiCE Counterfactuals</h4>
            <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
              Generates virtual applications with minimal changes (e.g. removing one permission) to observe when the malware tag flips.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
