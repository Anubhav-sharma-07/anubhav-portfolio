"use client";
import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import { shapMalwareData, shapBenignData, ShapFeature } from "@/lib/xaiData";
import { motion, AnimatePresence } from "framer-motion";
import { Info } from "lucide-react";

export function ShapChart() {
  const [isMalware, setIsMalware] = useState(true);
  const [hoveredFeature, setHoveredFeature] = useState<ShapFeature | null>(null);

  const data = isMalware ? shapMalwareData : shapBenignData;

  const getColor = (category: string) => {
    switch (category) {
      case "permissions":
        return "#6366f1"; // electric indigo
      case "api_calls":
        return "#22d3ee"; // soft cyan
      case "urls":
        return "#f59e0b"; // amber
      default:
        return "#a855f7";
    }
  };

  return (
    <div className="glass-card rounded-2xl border border-white/10 p-6 md:p-8 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigoAccent animate-pulse" />
            SHAP Feature Importance (Global Attributions)
          </h3>
          <p className="text-xs text-neutral-400 mt-1">
            Attribution values indicate contribution weighting toward malware classification on Drebin-215.
          </p>
        </div>

        {/* Toggle buttons */}
        <div className="flex bg-[#0a0a0a] border border-white/10 rounded-full p-1 self-start sm:self-auto select-none">
          <button
            onClick={() => {
              setIsMalware(true);
              setHoveredFeature(null);
            }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
              isMalware
                ? "bg-[#6366f1] text-white"
                : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            Malware Sample
          </button>
          <button
            onClick={() => {
              setIsMalware(false);
              setHoveredFeature(null);
            }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
              !isMalware
                ? "bg-[#22d3ee] text-black"
                : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            Benign Sample
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Chart Column */}
        <div className="lg:col-span-3 h-[420px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              onMouseMove={(state) => {
                if (state && state.activePayload && state.activePayload.length > 0) {
                  setHoveredFeature(state.activePayload[0].payload as ShapFeature);
                }
              }}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <XAxis type="number" stroke="#888888" fontSize={10} domain={[0, 0.2]} />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#888888"
                fontSize={9}
                width={130}
                tickFormatter={(val) => {
                  if (val.length > 22) {
                    return val.substring(0, 20) + "..";
                  }
                  return val;
                }}
              />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.03)" }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const dataPoint = payload[0].payload as ShapFeature;
                    return (
                      <div className="bg-[#0f0f0f]/90 border border-white/10 p-3 rounded-lg backdrop-blur-md shadow-xl text-xs max-w-xs font-sans">
                        <p className="font-bold font-mono text-white mb-1">{dataPoint.name}</p>
                        <p className="text-neutral-400">
                          SHAP Value:{" "}
                          <span className="font-mono text-indigoAccent font-semibold">
                            {dataPoint.value.toFixed(3)}
                          </span>
                        </p>
                        <p className="text-[10px] text-neutral-500 capitalize mt-1">
                          Category: {dataPoint.category.replace("_", " ")}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={15}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getColor(entry.category)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detail Inspector Column */}
        <div className="lg:col-span-2 flex flex-col justify-between border-l border-white/10 lg:pl-8">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-indigoAccent" />
              Feature Inspector
            </span>

            <AnimatePresence mode="wait">
              {hoveredFeature ? (
                <motion.div
                  key={hoveredFeature.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3 font-sans animate-fade-in"
                >
                  <div>
                    <h4 className="text-sm font-bold text-white font-mono break-all">
                      {hoveredFeature.name}
                    </h4>
                    <span
                      className="inline-block text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded mt-1.5"
                      style={{
                        backgroundColor: `${getColor(hoveredFeature.category)}20`,
                        color: getColor(hoveredFeature.category),
                        border: `1px solid ${getColor(hoveredFeature.category)}40`
                      }}
                    >
                      {hoveredFeature.category.replace("_", " ")}
                    </span>
                  </div>

                  <div className="bg-white/5 rounded-lg p-3 border border-white/5">
                    <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-mono">
                      SHAP Contribution Weight
                    </p>
                    <p className="text-xl font-bold text-white font-mono mt-0.5">
                      +{hoveredFeature.value.toFixed(4)}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-mono">
                      Explainable AI Interpretation
                    </p>
                    <p className="text-xs text-neutral-300 leading-relaxed mt-1">
                      {hoveredFeature.explanation}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex items-center justify-center py-20 text-center text-neutral-550 text-xs border border-dashed border-white/5 rounded-xl p-6"
                >
                  <p>Hover over any bar in the SHAP chart to inspect its contribution and security explanation in real time.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Color Guide Legend */}
          <div className="pt-6 border-t border-white/5 space-y-2 mt-6 lg:mt-0 font-mono text-[10px]">
            <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider block mb-1">
              Legend Categories
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6366f1]" />
              <span className="text-neutral-300">Android Permissions</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22d3ee]" />
              <span className="text-neutral-300">System API Calls</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
              <span className="text-neutral-300">Requested Network Domains</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ShapChart;
