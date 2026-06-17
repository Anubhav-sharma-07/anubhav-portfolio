"use client";
import React, { useState } from "react";
import { Mail, Linkedin, Github, Instagram, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError("Please fill out all fields before submitting.");
      return;
    }
    setError("");

    // Trigger standard mailto redirection fallback as request has no backend
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    
    setIsSubmitted(true);
    setTimeout(() => {
      window.location.href = `mailto:anubhav8210@bvcoe.edu.in?subject=${subject}&body=${body}`;
      setName("");
      setEmail("");
      setMessage("");
      setIsSubmitted(false);
    }, 1000);
  };

  return (
    <section id="contact" className="relative z-10 mx-auto mt-28 w-full max-w-7xl px-6 md:px-12 select-none">
      <div className="mb-10 text-center sm:text-left">
        <h2 className="font-display text-2xl font-bold text-white">
          <span className="text-cyanAccent mr-2">//</span> Outreach Desk
        </h2>
        <p className="mt-1 text-sm text-neutral-400">
          Connect to review model source codes, contract frontend developments, or schedule recruitment rounds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Contact Info (Left) */}
        <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-mono">Get in Touch</h3>
            <p className="text-xs text-neutral-450 leading-relaxed font-sans max-w-sm">
              I am actively looking for frontend and AI/ML engineering internships for 2025. Send me a message and let's build something exceptional!
            </p>

            <div className="space-y-3.5 pt-4">
              <a
                href="mailto:anubhav8210@bvcoe.edu.in"
                className="flex items-center gap-3 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer w-fit"
              >
                <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyanAccent shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <span>anubhav8210@bvcoe.edu.in</span>
              </a>

              <a
                href="https://linkedin.com/in/anubhav8210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer w-fit"
              >
                <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-indigoAccent shrink-0">
                  <Linkedin className="w-4 h-4" />
                </span>
                <span>linkedin.com/in/anubhav8210</span>
              </a>

              <a
                href="https://github.com/Anubhav-sharma-07"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer w-fit"
              >
                <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 shrink-0">
                  <Github className="w-4 h-4" />
                </span>
                <span>github.com/Anubhav-sharma-07</span>
              </a>

              <a
                href="https://instagram.com/code_orbit7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer w-fit"
              >
                <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 shrink-0">
                  <Instagram className="w-4 h-4" />
                </span>
                <span>@code_orbit7</span>
              </a>
            </div>
          </div>

          {/* Internship Note */}
          <div className="bg-white/5 border border-white/5 rounded-xl p-4 font-mono text-[10px] text-neutral-500 max-w-sm mt-6 lg:mt-0">
            <p className="font-bold text-white uppercase tracking-wider mb-1">Internship Status</p>
            <p>Open to frontend and AI/ML internships. Available 2025.</p>
          </div>
        </div>

        {/* Contact Form (Right) */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl border border-white/10 p-6 md:p-8 space-y-4 backdrop-blur-md">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Send a Message</h3>

            {error && (
              <div className="p-3 text-xs font-semibold rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 font-mono">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Carter"
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-cyanAccent transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 font-mono">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-cyanAccent transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 font-mono">
                Message Content
              </label>
              <textarea
                id="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Let's collaborate on an explainable security system..."
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-cyanAccent transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitted}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white text-black font-bold text-xs rounded-lg hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-1.5 text-green-600"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Message Sent!
                  </motion.div>
                ) : (
                  <motion.div key="send" className="flex items-center gap-1.5">
                    Send Message <Send className="w-3.5 h-3.5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
export default Contact;
