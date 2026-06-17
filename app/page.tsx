"use client";
import React from "react";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ProjectDashboard } from "@/components/ProjectDashboard";
import { ResearchSection } from "@/components/ResearchSection";
import { Contact } from "@/components/Contact";
import { motion } from "framer-motion";

export default function Home() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 14,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="pb-28 bg-[#0a0a0a] min-h-screen"
    >
      <motion.div variants={itemVariants}>
        <Hero />
      </motion.div>

      <motion.div variants={itemVariants}>
        <About />
      </motion.div>

      <motion.div variants={itemVariants}>
        <ProjectDashboard />
      </motion.div>

      <motion.div variants={itemVariants}>
        <ResearchSection />
      </motion.div>

      <motion.div variants={itemVariants}>
        <Contact />
      </motion.div>
    </motion.div>
  );
}
