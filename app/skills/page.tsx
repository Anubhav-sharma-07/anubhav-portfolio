"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Cpu, Terminal, Layers, BarChart2, ShieldAlert, Sparkles } from "lucide-react";
import Link from "next/link";

const skillsCatalog = [
  {
    category: "ML & AI",
    skills: ["TensorFlow", "Keras", "Scikit-learn", "EfficientNetB0", "Random Forest", "SHAP", "LIME", "DiCE", "Llama 2", "Prompt Engineering", "Azure ML"],
  },
  {
    category: "Programming",
    skills: ["Python", "JavaScript (ES6+)", "Java", "PHP", "SQL"],
  },
  {
    category: "Web & Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3"],
  },
  {
    category: "Backend & Devops",
    skills: ["FastAPI", "Flask", "Node.js", "MySQL", "REST APIs", "Twilio", "Docker", "Git", "GitHub"],
  },
];

export default function SkillsPage() {
  // Simulator State
  const [sendSms, setSendSms] = useState(true);
  const [readPhone, setReadPhone] = useState(false);
  const [execCmd, setExecCmd] = useState(true);
  const [bootStart, setBootStart] = useState(false);

  const [probability, setProbability] = useState(0.15);
  const [prediction, setPrediction] = useState("BENIGN");

  // Recalculate prediction
  useEffect(() => {
    let score = 0.12; // Base risk
    if (sendSms) score += 0.38;
    if (readPhone) score += 0.25;
    if (execCmd) score += 0.20;
    if (bootStart) score += 0.12;

    const finalProb = Math.min(score, 0.99);
    setProbability(finalProb);
    setPrediction(finalProb >= 0.5 ? "MALICIOUS" : "BENIGN");
  }, [sendSms, readPhone, execCmd, bootStart]);

  const activeFeatures = [
    { name: "SEND_SMS", active: sendSms, value: 0.38, color: "from-red-500 to-pink-500" },
    { name: "READ_PHONE_STATE", active: readPhone, value: 0.25, color: "from-orange-500 to-red-500" },
    { name: "EXEC_COMMAND", active: execCmd, value: 0.20, color: "from-yellow-500 to-orange-500" },
    { name: "BOOT_START", active: bootStart, value: 0.12, color: "from-blue-500 to-indigo-500" },
  ];

  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl">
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
            Skills & XAI Playground
          </h1>
          <p className="mt-4 text-sm text-purple-400 font-semibold uppercase tracking-widest">// Technical Catalog & Live Simulator</p>
        </motion.div>

        {/* XAI Simulator Panel */}
        <div className="mt-12 rounded-2xl border border-neutral-800 bg-neutral-900/10 p-6 md:p-8 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-purple-400" />
            <h2 className="font-display text-lg font-bold text-white uppercase tracking-wider">
              Explainable AI Malware Predictor
            </h2>
          </div>
          <p className="mt-1 text-xs text-neutral-500">
            Interactive demonstration showing how feature attributions (SHAP) explain binary classifier output.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Toggles */}
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block mb-2">
                Toggle APK Feature Triggers
              </span>

              <label className="flex items-center justify-between rounded-lg border border-neutral-850 bg-neutral-950 px-4 py-3 cursor-pointer select-none hover:border-neutral-800 transition-colors">
                <div className="text-xs">
                  <p className="font-bold text-white">Request SEND_SMS</p>
                  <p className="text-[10px] text-neutral-500">Allows target app to transmit outbound SMS loops</p>
                </div>
                <input
                  type="checkbox"
                  checked={sendSms}
                  onChange={(e) => setSendSms(e.target.checked)}
                  className="rounded border-neutral-800 bg-neutral-900 text-purple-500 focus:ring-purple-500 h-4 w-4"
                />
              </label>

              <label className="flex items-center justify-between rounded-lg border border-neutral-850 bg-neutral-950 px-4 py-3 cursor-pointer select-none hover:border-neutral-800 transition-colors">
                <div className="text-xs">
                  <p className="font-bold text-white">Request READ_PHONE_STATE</p>
                  <p className="text-[10px] text-neutral-500">Accesses device IMEI profiles and unique IDs</p>
                </div>
                <input
                  type="checkbox"
                  checked={readPhone}
                  onChange={(e) => setReadPhone(e.target.checked)}
                  className="rounded border-neutral-800 bg-neutral-900 text-purple-500 focus:ring-purple-500 h-4 w-4"
                />
              </label>

              <label className="flex items-center justify-between rounded-lg border border-neutral-850 bg-neutral-950 px-4 py-3 cursor-pointer select-none hover:border-neutral-800 transition-colors">
                <div className="text-xs">
                  <p className="font-bold text-white">Execute Exec Commands</p>
                  <p className="text-[10px] text-neutral-500">Spawns system commands or shell variables</p>
                </div>
                <input
                  type="checkbox"
                  checked={execCmd}
                  onChange={(e) => setExecCmd(e.target.checked)}
                  className="rounded border-neutral-800 bg-neutral-900 text-purple-500 focus:ring-purple-500 h-4 w-4"
                />
              </label>

              <label className="flex items-center justify-between rounded-lg border border-neutral-850 bg-neutral-950 px-4 py-3 cursor-pointer select-none hover:border-neutral-800 transition-colors">
                <div className="text-xs">
                  <p className="font-bold text-white">Persistence on Boot</p>
                  <p className="text-[10px] text-neutral-500">Launches application listener on device boot</p>
                </div>
                <input
                  type="checkbox"
                  checked={bootStart}
                  onChange={(e) => setBootStart(e.target.checked)}
                  className="rounded border-neutral-800 bg-neutral-900 text-purple-500 focus:ring-purple-500 h-4 w-4"
                />
              </label>
            </div>

            {/* Dashboard / SHAP chart output */}
            <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                    Model Analysis
                  </span>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${
                    prediction === "MALICIOUS" ? "bg-red-500/10 text-red-400 border border-red-500/10" : "bg-green-500/10 text-green-400 border border-green-500/10"
                  }`}>
                    {prediction}
                  </span>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] text-neutral-500">Malware Probability Score</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-black text-white">{(probability * 100).toFixed(0)}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-neutral-900 overflow-hidden mt-2">
                    <motion.div
                      animate={{ width: `${probability * 100}%` }}
                      transition={{ duration: 0.4 }}
                      className={`h-full bg-gradient-to-r ${prediction === "MALICIOUS" ? "from-red-500 to-pink-500" : "from-green-500 to-emerald-500"}`}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                    Attributed SHAP Contributions
                  </p>
                  {activeFeatures.filter(f => f.active).map((feat) => (
                    <div key={feat.name} className="text-[11px]">
                      <div className="flex justify-between font-mono mb-1">
                        <span className="text-neutral-400">{feat.name}</span>
                        <span className="text-red-400 font-bold">+{feat.value}</span>
                      </div>
                      <div className="h-1 w-full bg-neutral-900 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${feat.value * 200}%` }} // Scale factor for presentation
                          className={`h-full bg-gradient-to-r ${feat.color}`}
                        />
                      </div>
                    </div>
                  ))}
                  {activeFeatures.filter(f => f.active).length === 0 && (
                    <p className="text-xs text-neutral-500 italic">No features activated. Base risk attributes only.</p>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-neutral-850 pt-4 text-[10px] text-neutral-500 leading-relaxed">
                <strong>MITRE Threat Log Summary:</strong> {prediction === "MALICIOUS" ? "Trigger permissions profile shows active access behaviors mapping to Android premium fraud signatures." : "Application parameters are aligned with standard benign application profiles."}
              </div>
            </div>
          </div>
        </div>

        {/* Complete Skills Catalog */}
        <div className="mt-20">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Cpu className="h-5 w-5 text-purple-400" /> Technologies Catalog
          </h3>
          <p className="mt-1 text-xs text-neutral-500">A detailed breakdown of my engineering tools</p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skillsCatalog.map((catalog) => (
              <div key={catalog.category} className="rounded-xl border border-neutral-850 bg-neutral-900/10 p-5">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-widest block mb-4 border-b border-neutral-900 pb-2">
                  {catalog.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {catalog.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded bg-neutral-950 border border-neutral-800 px-3 py-1.5 text-xs text-neutral-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
