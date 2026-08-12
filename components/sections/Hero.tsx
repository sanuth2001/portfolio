"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Download, ArrowDown, ChevronRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const keywords = [
  "Full-Stack Engineer",
  "AI Engineer",
  "AI Agent Developer",
  "Software Engineer",
];

function HeroVisual() {
  return (
    <div className="relative w-full h-80 md:h-[420px] flex items-center justify-center">
      {/* Outer ring */}
      <motion.div
        className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-indigo-500/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      {/* Middle ring */}
      <motion.div
        className="absolute w-56 h-56 md:w-72 md:h-72 rounded-full border border-cyan-400/12"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      {/* Inner ring */}
      <motion.div
        className="absolute w-40 h-40 md:w-52 md:h-52 rounded-full border border-violet-400/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      />

      {/* Orbiting dot 1 */}
      <motion.div
        className="absolute"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{ width: 288, height: 288 }}
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-indigo-400"
          style={{ boxShadow: "0 0 10px rgba(99,102,241,0.8)" }}
        />
      </motion.div>

      {/* Orbiting dot 2 */}
      <motion.div
        className="absolute"
        animate={{ rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        style={{ width: 224, height: 224 }}
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-400"
          style={{ boxShadow: "0 0 8px rgba(34,211,238,0.8)" }}
        />
      </motion.div>

      {/* Orbiting dot 3 */}
      <motion.div
        className="absolute"
        animate={{ rotate: 360 }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
          delay: 3,
        }}
        style={{ width: 160, height: 160 }}
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-violet-400"
          style={{ boxShadow: "0 0 8px rgba(167,139,250,0.8)" }}
        />
      </motion.div>

      {/* Center card */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 glass rounded-2xl p-5 w-44 text-center"
        style={{ boxShadow: "0 0 40px rgba(99,102,241,0.12)" }}
      >
        <div className="text-2xl mb-1">🤖</div>
        <div className="font-mono text-xs text-indigo-400 font-semibold">
          AI Agent
        </div>
        <div className="font-mono text-[10px] text-slate-500 mt-1">
          &gt; executing...
        </div>
        <div className="mt-2 flex gap-1 justify-center">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 h-1 rounded-full bg-indigo-400"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Floating labels */}
      <motion.div
        className="absolute top-6 right-6 md:right-12 glass rounded-lg px-3 py-1.5 text-xs font-mono text-cyan-400 border-cyan-400/20"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ boxShadow: "0 0 20px rgba(34,211,238,0.08)" }}
      >
        {"<AI />"}
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-6 md:left-12 glass rounded-lg px-3 py-1.5 text-xs font-mono text-violet-400 border-violet-400/20"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        style={{ boxShadow: "0 0 20px rgba(167,139,250,0.08)" }}
      >
        {"{ MCP }"}
      </motion.div>

      <motion.div
        className="absolute top-1/3 right-2 md:right-4 glass rounded-lg px-3 py-1.5 text-xs font-mono text-indigo-300"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        API ⚡
      </motion.div>

      {/* Glow */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.08) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

export default function Hero() {
  const [currentKeyword, setCurrentKeyword] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentKeyword((prev) => (prev + 1) % keywords.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-grid overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: "rgba(99,102,241,0.4)" }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ background: "rgba(34,211,238,0.3)" }}
        />
        <div
          className="absolute top-2/3 left-1/3 w-64 h-64 rounded-full blur-3xl opacity-10"
          style={{ background: "rgba(167,139,250,0.4)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <span className="section-label">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                  style={{ boxShadow: "0 0 6px rgba(52,211,153,0.8)" }}
                />
                Available for opportunities
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Hi, I&apos;m Sanuth{" "}
              <span className="inline-block" role="img" aria-label="Waving hand">
                👋
              </span>
            </motion.h1>

            {/* Animated keyword */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6 h-12 flex items-center"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentKeyword}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="text-2xl md:text-3xl font-bold gradient-text"
                >
                  {keywords[currentKeyword]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base md:text-lg mb-10 max-w-xl leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Results-driven Software Engineer building scalable full-stack
              applications, AI-powered systems, intelligent agents, and
              cloud-native solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <a href="#projects" className="btn-primary" id="hero-view-work">
                View My Work
                <ChevronRight size={16} />
              </a>
              <a
                href="/cv.pdf"
                download
                className="btn-secondary"
                id="hero-download-cv"
              >
                <Download size={16} />
                Download CV
              </a>
              <a href="#contact" className="btn-secondary" id="hero-contact">
                Contact Me
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <a
                href="https://github.com/sanuth2001"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors group"
                id="hero-github"
              >
                <GithubIcon
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
                <span className="text-sm font-medium">GitHub</span>
              </a>
              <div className="w-px h-4 bg-white/10" />
              <a
                href="https://www.linkedin.com/in/sanuth-dasanayaka-386836266"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors group"
                id="hero-linkedin"
              >
                <LinkedinIcon
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
              <div className="w-px h-4 bg-white/10" />
              <a
                href="mailto:sanuthda@gmail.com"
                aria-label="Email"
                className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors group"
                id="hero-email"
              >
                <Mail
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
                <span className="text-sm font-medium">Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right — animated visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:flex justify-center items-center"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-600 tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} className="text-slate-600" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
