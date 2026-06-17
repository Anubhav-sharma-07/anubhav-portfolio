"use client";
import React from "react";
import { useRecruiterMode } from "@/context/RecruiterContext";
import { Briefcase, Terminal } from "lucide-react";

export function RecruiterToggle() {
  const { mode, setMode } = useRecruiterMode();

  return (
    <div className="fixed top-6 right-6 z-[99] flex items-center bg-[#0a0a0a]/90 backdrop-blur-md border border-white/10 rounded-full p-1.5 shadow-xl select-none">
      <button
        onClick={() => setMode("recruiter")}
        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
          mode === "recruiter"
            ? "bg-indigoAccent text-white shadow-md shadow-indigo-500/20"
            : "text-neutral-400 hover:text-neutral-200"
        }`}
      >
        <Briefcase className="w-3.5 h-3.5" />
        <span>👔 Recruiter View</span>
      </button>
      <button
        onClick={() => setMode("dev")}
        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
          mode === "dev"
            ? "bg-cyanAccent text-black shadow-md shadow-cyan-500/20"
            : "text-neutral-400 hover:text-neutral-200"
        }`}
      >
        <Terminal className="w-3.5 h-3.5" />
        <span>{"</> Dev View"}</span>
      </button>
    </div>
  );
}
export default RecruiterToggle;
