"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Map, ExternalLink } from "lucide-react";
import Link from "next/link";

const sitemapData = [
  {
    category: "Main Hubs & Dashboards",
    pages: [
      { name: "Home Dashboard", href: "/" },
      { name: "Dynamic Sitemap", href: "/sitemap" },
      { name: "Search Console", href: "/search" },
      { name: "System Milestones", href: "/status" },
      { name: "Recruiter FAQ", href: "/faq" },
    ],
  },
  {
    category: "About Me & Academics",
    pages: [
      { name: "Biography Profile", href: "/about" },
      { name: "Coursework catalog", href: "/about/coursework" },
      { name: "Hobbies & Interests", href: "/about/interests" },
      { name: "Interactive CV", href: "/about/cv" },
      { name: "BVCOE Campus Info", href: "/about/bvcoe" },
      { name: "IP University details", href: "/about/ip-university" },
      { name: "Certifications Ledger", href: "/about/certifications" },
      { name: "SIH Achievements", href: "/about/achievements" },
      { name: "TCS NQT Prep Logs", href: "/about/tcs-nqt" },
      { name: "Languages Matrix", href: "/about/languages" },
    ],
  },
  {
    category: "XAI Research Wiki",
    pages: [
      { name: "Research Hub", href: "/research" },
      { name: "XAI Framework Paper", href: "/research/hybrid-xai-malware" },
      { name: "Drebin-215 Datasets", href: "/research/hybrid-xai-malware/dataset" },
      { name: "MITRE ATT&CK Mapping", href: "/research/hybrid-xai-malware/mitre-mapping" },
      { name: "SHAP Explainers", href: "/research/hybrid-xai-malware/shap-explainer" },
      { name: "LIME Surrey Models", href: "/research/hybrid-xai-malware/lime-explainer" },
      { name: "DiCE Counterfactuals", href: "/research/hybrid-xai-malware/dice-counterfactuals" },
      { name: "Random Forest Models", href: "/research/hybrid-xai-malware/random-forest" },
      { name: "Baselines Comparisons", href: "/research/hybrid-xai-malware/comparisons" },
      { name: "Collaborations Desk", href: "/research/collaborations" },
    ],
  },
  {
    category: "Projects Vault",
    pages: [
      { name: "Projects Catalog", href: "/projects" },
      { name: "SpendLens main", href: "/projects/spendlens" },
      { name: "SpendLens Architecture", href: "/projects/spendlens/architecture" },
      { name: "SpendLens Pricing audits", href: "/projects/spendlens/pricing-audit" },
      { name: "Brain Tumor CNN main", href: "/projects/brain-tumor" },
      { name: "EfficientNetB0 Layer Analysis", href: "/projects/brain-tumor/transfer-learning" },
      { name: "MRI Augmentations", href: "/projects/brain-tumor/dataset" },
      { name: "Aria Voice Agent", href: "/projects/aria" },
      { name: "Aria Telephony logs", href: "/projects/aria/telephony-twilio" },
      { name: "Aria Claude Reasoning", href: "/projects/aria/claude-reasoning" },
      { name: "Finance platform main", href: "/projects/finance-platform" },
      { name: "Prophet budget forecasting", href: "/projects/finance-platform/prophet-forecasting" },
      { name: "Hack2Hire interview engine", href: "/projects/hack2hire" },
      { name: "NLP grading metrics", href: "/projects/hack2hire/nlp-grading" },
      { name: "Archived code vault", href: "/projects/vault-archive" },
    ],
  },
  {
    category: "Skills & Playgrounds",
    pages: [
      { name: "Interactive Skill Grid", href: "/skills" },
      { name: "ML / AI Parameters", href: "/skills/ml-ai" },
      { name: "Languages compilers", href: "/skills/programming" },
      { name: "Web / CSS v4 styles", href: "/skills/web-frontend" },
      { name: "Backend APIs & tools", href: "/skills/backend-tools" },
      { name: "Seaborn & Pandas modules", href: "/skills/data-analysis" },
      { name: "Platforms & Figma layouts", href: "/skills/platforms" },
      { name: "Algorithms Vault", href: "/skills/algorithms" },
    ],
  },
  {
    category: "Tech Orbit & Contact",
    pages: [
      { name: "Tech Orbit Blog", href: "/blog" },
      { name: "Outreach Desk", href: "/contact" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl">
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
          <span className="rounded bg-purple-500/10 px-2.5 py-1 text-[10px] font-bold tracking-widest text-purple-300 uppercase">
            Console Indexes
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Directory Sitemap
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            A comprehensive overview indexing all 50 active routes within your portfolio.
          </p>
        </motion.div>

        {/* Directory Columns */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sitemapData.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-xl border border-neutral-850 bg-neutral-900/10 p-5 backdrop-blur-sm"
            >
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider border-b border-neutral-900 pb-2.5 mb-4">
                {cat.category}
              </h3>
              <ul className="space-y-3.5 text-xs">
                {cat.pages.map((p) => (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      className="group flex items-center justify-between text-neutral-400 hover:text-purple-400 transition-colors"
                    >
                      <span>{p.name}</span>
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
