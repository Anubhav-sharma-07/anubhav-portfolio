"use client";
import React from "react";
import { motion } from "framer-motion";

interface MetricProps {
  label: string;
  value: number; // 0 to 1
  percentStr: string;
  color: string;
}

function MetricCircle({ label, value, percentStr, color }: MetricProps) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius; // 238.76
  const strokeDashoffset = circumference * (1 - value);

  return (
    <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 border border-white/5 text-center">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* SVG Progress Circle */}
        <svg className="w-full h-full -rotate-90">
          {/* Background circle */}
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke="rgba(255, 255, 255, 0.04)"
            strokeWidth="6"
          />
          {/* Animated Foreground circle */}
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        {/* Value Label overlay */}
        <div className="absolute flex flex-col items-center">
          <span className="text-base font-black font-mono text-white leading-none">
            {percentStr}
          </span>
        </div>
      </div>
      <span className="mt-3 text-xs font-mono font-bold text-neutral-450 tracking-wider">
        {label}
      </span>
    </div>
  );
}

export function ModelMetrics() {
  const metrics: MetricProps[] = [
    { label: "Accuracy", value: 0.9885, percentStr: "98.85%", color: "#6366f1" },
    { label: "F1 Score", value: 0.987, percentStr: "0.987", color: "#22d3ee" },
    { label: "Precision", value: 0.989, percentStr: "0.989", color: "#a855f7" },
    { label: "Recall", value: 0.985, percentStr: "0.985", color: "#f59e0b" }
  ];

  return (
    <div className="glass-card rounded-2xl border border-white/10 p-6 md:p-8 backdrop-blur-md">
      <div className="mb-6">
        <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyanAccent animate-pulse" />
          Model Performance Benchmarks
        </h3>
        <p className="text-xs text-neutral-400 mt-1">
          Cross-validation results achieved on Android malware datasets using Explainable AI pipeline configurations.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <MetricCircle key={m.label} {...m} />
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-neutral-500 font-mono">
        <span>Evaluated on 15,031 samples, 215 features (Drebin-215)</span>
        <span>Algorithm: Random Forest Classifier + Llama 2 Translation</span>
      </div>
    </div>
  );
}
export default ModelMetrics;
