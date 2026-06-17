"use client";
import React, { useState, useRef, useEffect } from "react";
import * as d3 from "d3";
import { limeData, LimeFeature } from "@/lib/xaiData";
import { AlertOctagon } from "lucide-react";

export function LimeExplainer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 450, height: 300 });
  const [hoveredBar, setHoveredBar] = useState<LimeFeature | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: Math.max(containerRef.current.clientWidth, 280),
          height: 300,
        });
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const margin = { top: 15, right: 35, bottom: 20, left: 15 };
  const chartWidth = dimensions.width - margin.left - margin.right;
  const chartHeight = dimensions.height - margin.top - margin.bottom;

  // Linear scales with D3 math
  const xScale = d3.scaleLinear()
    .domain([-0.5, 0.5])
    .range([0, chartWidth]);

  const yScale = d3.scaleBand<string>()
    .domain(limeData.map((d) => d.name))
    .range([0, chartHeight])
    .padding(0.35);

  const zeroX = xScale(0);

  return (
    <div className="glass-card rounded-2xl border border-white/10 p-6 md:p-8 backdrop-blur-md">
      <div className="mb-6">
        <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-pulse" />
          LIME Local Surrogate Explanation (Single Instance)
        </h3>
        <p className="text-xs text-neutral-400 mt-1">
          Diverging metrics showing how individual feature triggers push the model's prediction of a specific APK sample.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
        {/* Prediction Status Panel */}
        <div className="md:col-span-2 bg-white/5 rounded-xl p-5 border border-white/5 flex flex-col justify-center h-full">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shrink-0">
              <AlertOctagon className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] text-neutral-500 uppercase font-mono tracking-widest">
                Local Analysis
              </p>
              <h4 className="text-base font-black text-red-500 tracking-wide uppercase">
                MALWARE (94.2% confidence)
              </h4>
            </div>
          </div>

          <div className="mt-5 space-y-2 font-sans">
            <div className="flex justify-between items-center text-xs">
              <span className="text-neutral-450">Confidence Score:</span>
              <span className="font-mono font-bold text-red-455">94.2%</span>
            </div>
            <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
              <div className="h-full bg-red-500 rounded-full" style={{ width: "94.2%" }} />
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/5 text-[11px] text-neutral-450 leading-relaxed space-y-3">
            <p>
              <strong>Interpretation:</strong> The local linear surrogate determines that permissions like sending SMS and shell commands are highly active, overriding standard benign API flows.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span>Malware Pushing (+X)</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>Benign Pushing (-X)</span>
            </div>
          </div>
        </div>

        {/* Chart rendering in D3 SVG */}
        <div ref={containerRef} className="md:col-span-3 relative h-[300px] w-full">
          <svg width={dimensions.width} height={dimensions.height}>
            <g transform={`translate(${margin.left}, ${margin.top})`}>
              {/* Reference Gridlines */}
              {[-0.4, -0.2, 0, 0.2, 0.4].map((tick) => (
                <line
                  key={`grid-${tick}`}
                  x1={xScale(tick)}
                  y1={0}
                  x2={xScale(tick)}
                  y2={chartHeight}
                  stroke="rgba(255, 255, 255, 0.05)"
                  strokeWidth={1}
                />
              ))}

              {/* Zero Diverging Axis */}
              <line
                x1={zeroX}
                y1={0}
                x2={zeroX}
                y2={chartHeight}
                stroke="rgba(255, 255, 255, 0.25)"
                strokeDasharray="4 4"
                strokeWidth={1.5}
              />

              {/* X-axis tick labels */}
              {[-0.4, -0.2, 0, 0.2, 0.4].map((tick) => (
                <g key={`tick-${tick}`} transform={`translate(${xScale(tick)}, ${chartHeight + 12})`}>
                  <text fill="#666666" fontSize={8} textAnchor="middle" fontFamily="monospace">
                    {tick > 0 ? `+${tick}` : tick}
                  </text>
                </g>
              ))}

              {/* Diverging Bars */}
              {limeData.map((d) => {
                const y = yScale(d.name) || 0;
                const barHeight = yScale.bandwidth();
                const isPositive = d.value > 0;
                const x = isPositive ? zeroX : xScale(d.value);
                const barWidth = Math.abs(xScale(d.value) - zeroX);

                const isHovered = hoveredBar?.name === d.name;

                return (
                  <g
                    key={d.name}
                    onMouseEnter={() => setHoveredBar(d)}
                    onMouseLeave={() => setHoveredBar(null)}
                    className="cursor-pointer"
                  >
                    {/* Hover hotspot helper */}
                    <rect
                      x={0}
                      y={y - 2}
                      width={chartWidth}
                      height={barHeight + 4}
                      fill={isHovered ? "rgba(255, 255, 255, 0.02)" : "transparent"}
                      rx={4}
                    />

                    {/* Bar */}
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      fill={isPositive ? "#ef4444" : "#22c55e"}
                      opacity={isHovered ? 1.0 : 0.8}
                      rx={2}
                      className="transition-all duration-300"
                    />

                    {/* Bar Label */}
                    <text
                      x={isPositive ? zeroX - 8 : zeroX + 8}
                      y={y + barHeight / 2 + 3}
                      fill="#f0f0f0"
                      fontSize={8.5}
                      fontFamily="monospace"
                      textAnchor={isPositive ? "end" : "start"}
                      pointerEvents="none"
                      opacity={isHovered ? 1.0 : 0.7}
                    >
                      {d.name.length > 25 ? d.name.substring(0, 23) + ".." : d.name}
                    </text>

                    {/* Value text tag next to bar */}
                    <text
                      x={isPositive ? xScale(d.value) + 6 : xScale(d.value) - 26}
                      y={y + barHeight / 2 + 3}
                      fill={isPositive ? "#f87171" : "#4ade80"}
                      fontSize={9}
                      fontFamily="monospace"
                      fontWeight="bold"
                      pointerEvents="none"
                    >
                      {isPositive ? `+${d.value.toFixed(2)}` : d.value.toFixed(2)}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Render hover details tooltip */}
          {hoveredBar && (
            <div className="absolute top-2 right-2 bg-[#0f0f0f]/95 border border-white/10 p-3 rounded-lg shadow-xl text-[10px] max-w-[200px] pointer-events-none z-10 backdrop-blur-md font-sans">
              <p className="font-mono font-bold text-white break-all">{hoveredBar.name}</p>
              <p className="mt-1">
                LIME coefficient:{" "}
                <span className={`font-mono font-bold ${hoveredBar.value > 0 ? "text-red-400" : "text-green-400"}`}>
                  {hoveredBar.value > 0 ? `+${hoveredBar.value}` : hoveredBar.value}
                </span>
              </p>
              <p className="text-neutral-500 mt-1 leading-snug">
                {hoveredBar.value > 0
                  ? "Highly contributes toward classifying the sample as Malware."
                  : "Acts as evidence towards classifying the sample as Benign."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default LimeExplainer;
