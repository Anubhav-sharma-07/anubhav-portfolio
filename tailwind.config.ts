import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        foreground: "#f0f0f0",
        indigoAccent: "#6366f1",
        cyanAccent: "#22d3ee",
        cardBg: "rgba(15, 15, 15, 0.45)",
        cardBorder: "rgba(255, 255, 255, 0.08)",
        cardBorderHover: "rgba(255, 255, 255, 0.18)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scroll-indicator": "scroll 2s ease-in-out infinite",
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translate(-50%, 0) scaleY(1)", opacity: "0" },
          "50%": { transform: "translate(-50%, 8px) scaleY(1.2)", opacity: "1" },
          "100%": { transform: "translate(-50%, 16px) scaleY(1)", opacity: "0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
