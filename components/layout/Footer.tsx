"use client";

import { Mail, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#0d1117] py-10 mt-0">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
            <Terminal size={13} className="text-indigo-400" />
          </div>
          <span className="font-mono font-bold text-sm text-slate-300 tracking-wider">
            sanuth<span className="text-indigo-400">.</span>dev
          </span>
        </div>

        <p className="text-slate-500 text-sm text-center">
          © {year} Sanuth Dasanayaka. Built with Next.js & Framer Motion.
        </p>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/sanuth2001"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-slate-500 hover:text-slate-200 hover:border-indigo-500/30 transition-all"
          >
            <GithubIcon size={15} />
          </a>
          <a
            href="https://www.linkedin.com/in/sanuth-dasanayaka-386836266"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-slate-500 hover:text-slate-200 hover:border-indigo-500/30 transition-all"
          >
            <LinkedinIcon size={15} />
          </a>
          <a
            href="mailto:sanuthda@gmail.com"
            aria-label="Email"
            className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-slate-500 hover:text-slate-200 hover:border-indigo-500/30 transition-all"
          >
            <Mail size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
