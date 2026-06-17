"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, Linkedin, Github, Send, MessageSquare, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function ContactHub() {
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formErrors, setFormErrors] = useState<any>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: any = {};
    if (!formName.trim()) errors.name = "Name is required";
    if (!formEmail.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formEmail)) {
      errors.email = "Invalid email formatting";
    }
    if (!formMessage.trim()) errors.message = "Message is required";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormName("");
      setFormEmail("");
      setFormMessage("");
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-200 px-6 py-32 md:px-12 xl:px-24">
      {/* Background patterns */}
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
            Outreach Desk
          </h1>
          <p className="mt-4 text-sm text-cyan-400 font-semibold uppercase tracking-widest">// Let's Connect</p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Information & Links */}
          <div className="space-y-6">
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-cyan-400" /> Collaboration Channels
            </h2>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              I am open to research collaborations, applied machine learning internships, full-stack website setups, and software engineering opportunities.
            </p>

            <div className="space-y-4 pt-4">
              <a
                href="mailto:anubhav8210@bvcoe.edu.in"
                className="flex items-center gap-3 text-xs text-neutral-400 hover:text-white transition-colors"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-850 bg-neutral-900/40">
                  <Mail className="h-4 w-4 text-neutral-500" />
                </span>
                anubhav8210@bvcoe.edu.in
              </a>

              <a
                href="https://linkedin.com/in/anubhav8210"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-xs text-neutral-400 hover:text-white transition-colors"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-850 bg-neutral-900/40">
                  <Linkedin className="h-4 w-4 text-neutral-500" />
                </span>
                linkedin.com/in/anubhav8210
              </a>

              <a
                href="https://github.com/Anubhav-sharma-07"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-xs text-neutral-400 hover:text-white transition-colors"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-850 bg-neutral-900/40">
                  <Github className="h-4 w-4 text-neutral-500" />
                </span>
                github.com/Anubhav-sharma-07
              </a>
            </div>

            <div className="rounded-xl border border-neutral-900 bg-neutral-900/5 p-5 text-xs text-neutral-500 leading-relaxed max-w-sm">
              <strong>Availability Matrix:</strong> Active response within 12-24 hours. Located in New Delhi, India (GMT+5:30).
            </div>
          </div>

          {/* Form */}
          <div className="rounded-xl border border-neutral-850 bg-neutral-900/10 p-6 backdrop-blur-md">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Your Name"
                  className={`w-full rounded-lg border bg-neutral-950 px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:ring-1 transition-all ${
                    formErrors.name ? "border-red-500 focus:ring-red-500" : "border-neutral-800 focus:border-cyan-500 focus:ring-cyan-500"
                  }`}
                />
                {formErrors.name && (
                  <p className="mt-1 text-[10px] text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" /> {formErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="name@example.com"
                  className={`w-full rounded-lg border bg-neutral-950 px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:ring-1 transition-all ${
                    formErrors.email ? "border-red-500 focus:ring-red-500" : "border-neutral-800 focus:border-cyan-500 focus:ring-cyan-500"
                  }`}
                />
                {formErrors.email && (
                  <p className="mt-1 text-[10px] text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" /> {formErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder="Tell me about your research goals or product requirements..."
                  className={`w-full rounded-lg border bg-neutral-950 px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:ring-1 transition-all ${
                    formErrors.message ? "border-red-500 focus:ring-red-500" : "border-neutral-800 focus:border-cyan-500 focus:ring-cyan-500"
                  }`}
                />
                {formErrors.message && (
                  <p className="mt-1 text-[10px] text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" /> {formErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-white py-3 text-xs font-bold text-black hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"} <Send className="h-3.5 w-3.5" />
              </button>

              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg bg-green-500/10 border border-green-500/25 p-3 text-xs text-green-400 text-center"
                >
                  Your message has been successfully logged! I will connect with you soon.
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
