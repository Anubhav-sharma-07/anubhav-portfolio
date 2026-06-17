"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";

const blogPosts = [
  {
    id: "shap-lime-demystified",
    title: "Unpacking SHAP & LIME: Demystifying ML Explanations",
    category: "Explainable AI",
    date: "Jun 12, 2026",
    readTime: "6 min read",
    tagline: "A detailed breakdown of global Shapley attribution metrics versus local linear approximations in security classification logs.",
  },
  {
    id: "fastapi-vs-flask",
    title: "FastAPI vs Flask: Scaling AI Backends in Production",
    category: "Backend Development",
    date: "May 28, 2026",
    readTime: "5 min read",
    tagline: "Comparing dependency injection matrices and request validation bottlenecks when deploying Claude API voice calling systems.",
  },
  {
    id: "tailwind-v4-nextjs-15",
    title: "Structuring Tailwind CSS v4 in Next.js 15: Clean Variables",
    category: "Frontend Design",
    date: "Apr 15, 2026",
    readTime: "4 min read",
    tagline: "Ditching tailwind.config.js and implementing theme tokens natively inside globals.css using the new @theme syntax.",
  },
  {
    id: "prompt-engineering-llms",
    title: "The Power of Prompt Engineering in Large Language Models",
    category: "Generative AI",
    date: "Mar 02, 2026",
    readTime: "7 min read",
    tagline: "How structured prompt blueprints and context buffers enable Llama-2 models to write automated MITRE ATT&CK threat reports.",
  },
];

export default function BlogPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Grid background */}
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
            Orbit Blog
          </h1>
          <p className="mt-4 text-sm text-pink-400 font-semibold uppercase tracking-widest">// Tech Tutorials & Coding Tips</p>
        </motion.div>

        {/* Blog roll */}
        <div className="mt-12 space-y-6">
          {blogPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group rounded-xl border border-neutral-850 bg-neutral-900/10 p-6 hover:border-neutral-700 hover:bg-neutral-900/30 transition-all duration-300 cursor-pointer"
            >
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold text-neutral-500 uppercase">
                <span className="text-pink-400">{post.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> {post.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {post.readTime}
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-white group-hover:text-pink-400 transition-colors leading-tight">
                {post.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                {post.tagline}
              </p>

              <div className="mt-6 flex justify-end">
                <span className="group/btn inline-flex items-center gap-1 text-xs font-bold text-neutral-400 group-hover:text-white transition-colors">
                  Read Article <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
