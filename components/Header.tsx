"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#work" },
    { name: "Research", href: "#research" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 z-[80] w-full px-4 pt-4 md:px-8">
      <motion.div
        animate={{
          backgroundColor: isScrolled ? "rgba(10, 10, 10, 0.85)" : "rgba(0, 0, 0, 0)",
          borderColor: isScrolled ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0)",
          backdropFilter: isScrolled ? "blur(16px)" : "blur(0px)",
          paddingLeft: isScrolled ? "24px" : "16px",
          paddingRight: isScrolled ? "24px" : "16px",
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-transparent py-3 transition-all duration-300 shadow-xl"
      >
        {/* Logo */}
        <Link href="#" className="group flex items-center gap-2 text-md font-bold tracking-tight">
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigoAccent to-cyanAccent text-xs font-black text-black">
            AS
          </span>
          <span className="text-white hover:text-cyanAccent transition-colors duration-300 font-mono text-sm">
            anubhav.dev
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-450 hover:text-white transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="#contact"
            className="group flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-[10px] font-bold text-white border border-white/5 transition-all duration-300 hover:bg-white hover:text-black hover:border-white"
          >
            Hire Me
            <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900/50 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </motion.div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-4 right-4 z-40 rounded-2xl border border-neutral-800 bg-neutral-950/95 p-5 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-mono font-bold uppercase tracking-wider py-1 border-b border-white/5 text-neutral-300 hover:text-white"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-black hover:bg-neutral-200 transition-colors"
              >
                Hire Me
                <ArrowUpRight className="h-4.5 w-4.5" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
export default Header;
