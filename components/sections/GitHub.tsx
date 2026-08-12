"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitFork, Star } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function GitHubSection() {
  return (
    <SectionWrapper id="github">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-10 md:p-14 text-center border border-indigo-500/15"
          style={{
            background:
              "linear-gradient(135deg, rgba(99,102,241,0.06) 0%, rgba(34,211,238,0.04) 50%, rgba(167,139,250,0.06) 100%)",
          }}
        >
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/[0.05] border border-white/[0.08]"
              style={{ boxShadow: "0 0 30px rgba(99,102,241,0.15)" }}
            >
              <GithubIcon size={32} className="text-slate-300" />
            </div>
          </div>

          <h2
            className="text-2xl md:text-3xl font-bold mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            Explore My Code on{" "}
            <span className="gradient-text">GitHub</span>
          </h2>
          <p
            className="text-base max-w-lg mx-auto mb-8 leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Browse my public repositories — from AI systems and full-stack
            applications to mobile apps and developer tools.
          </p>

          {/* Stats decorative */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            {[
              { icon: GitFork, label: "Open Source Work" },
              { icon: Star, label: "Public Repositories" },
              { icon: ExternalLink, label: "Active Projects" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.07]"
                >
                  <Icon size={14} className="text-indigo-400" />
                  <span
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <a
            href="https://github.com/sanuth2001"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex text-sm px-8"
            id="github-section-link"
          >
            <GithubIcon size={17} />
            View GitHub Profile
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
