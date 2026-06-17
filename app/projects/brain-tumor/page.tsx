"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Cpu, Activity, BarChart2, CheckCircle } from "lucide-react";
import Link from "next/link";

const metrics = [
  { metric: "Precision (Glioma)", value: "97.4%", baseline: "92.1%" },
  { metric: "Recall (Meningioma)", value: "96.8%", baseline: "91.3%" },
  { metric: "F1-Score (Pituitary)", value: "98.2%", baseline: "93.5%" },
  { metric: "Overall ROC-AUC", value: "0.989", baseline: "0.942" },
];

export default function BrainTumorStudy() {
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

        {/* Hero Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="rounded bg-cyan-500/10 px-2.5 py-1 text-[10px] font-bold tracking-widest text-cyan-300 uppercase">
            Case Study - Deep Learning
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Brain Tumor CNN Classifier
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Automating diagnostic classification of MRI scans using transfer learning networks.
          </p>
        </motion.div>

        {/* Core details */}
        <div className="mt-12 space-y-6 text-sm text-neutral-400 leading-relaxed">
          <p>
            Developed a deep learning model for classification of MRI-based brain scans. Medical imaging datasets present substantial challenges such as sample scarcity and noise profiles. By leveraging transfer learning, we achieved diagnostic classification metrics suitable for clinical review pipelines.
          </p>

          {/* Model Breakdown */}
          <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-6">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider text-cyan-400 flex items-center gap-2">
              <Cpu className="h-4 w-4" /> The Network: EfficientNetB0
            </h3>
            <p className="mt-3 text-xs leading-relaxed">
              We selected **EfficientNetB0** pre-trained on ImageNet to build the base classification. The architecture uses compound scaling (balancing depth, width, and resolution), making it highly computationally efficient compared to ResNet architectures while avoiding overfitting on small medical datasets.
            </p>
          </div>
        </div>

        {/* Pipeline steps */}
        <div className="mt-16">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Activity className="h-5 w-5 text-cyan-400" /> Preprocessing & Fine-Tuning Pipeline
          </h3>
          <p className="mt-1 text-xs text-neutral-500">How the raw MRI images are loaded, cleaned, and categorized</p>

          <div className="mt-6 space-y-4">
            <div className="flex gap-4 items-start">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-xs font-bold text-cyan-400">1</span>
              <div>
                <h4 className="text-sm font-semibold text-white">Augmentation & Normalization</h4>
                <p className="mt-1 text-xs text-neutral-400">
                  Applied rotational transforms, horizontal flips, and pixel normalization to prevent base-model memorization.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-xs font-bold text-cyan-400">2</span>
              <div>
                <h4 className="text-sm font-semibold text-white">Global Average Pooling Layer</h4>
                <p className="mt-1 text-xs text-neutral-400">
                  Flattened spatial features into feature vectors, feeding them into dense layers with dropout filters (p=0.4).
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-xs font-bold text-cyan-400">3</span>
              <div>
                <h4 className="text-sm font-semibold text-white">Multi-Class Softmax Activation</h4>
                <p className="mt-1 text-xs text-neutral-400">
                  Categorized MRI scans into Glioma, Meningioma, Pituitary, or No Tumor classes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Section */}
        <div className="mt-16">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <BarChart2 className="h-5 w-5 text-cyan-400" /> Classification Metrics vs Baselines
          </h3>
          <p className="mt-1 text-xs text-neutral-500">Summary metrics compared against standard ResNet-50 configurations</p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {metrics.map((row) => (
              <div key={row.metric} className="rounded-lg border border-neutral-800 bg-neutral-950 p-4">
                <span className="text-[10px] font-bold text-neutral-500 uppercase">{row.metric}</span>
                <div className="mt-2 flex justify-between items-baseline">
                  <span className="text-2xl font-black text-white">{row.value}</span>
                  <span className="text-xs text-neutral-400">Baseline: {row.baseline}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
