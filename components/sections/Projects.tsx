"use client";

import { motion } from "framer-motion";
import { ExternalLink, Cpu, Smartphone, Globe, Layers, Star } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { projects, type Project } from "@/lib/data";

const typeConfig = {
  ai: {
    label: "AI System",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/25",
    glow: "rgba(167,139,250,0.15)",
    icon: Cpu,
  },
  mobile: {
    label: "Mobile App",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/25",
    glow: "rgba(34,211,238,0.12)",
    icon: Smartphone,
  },
  web: {
    label: "Web App",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/25",
    glow: "rgba(52,211,153,0.12)",
    icon: Globe,
  },
  fullstack: {
    label: "Full-Stack",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/25",
    glow: "rgba(99,102,241,0.12)",
    icon: Layers,
  },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cfg = typeConfig[project.type];
  const Icon = cfg.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`relative glass rounded-2xl overflow-hidden border ${cfg.border} group`}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 60px ${cfg.glow}` }}
      />

      {/* Top bar */}
      <div
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${
            project.type === "ai"
              ? "#a78bfa, #6366f1"
              : project.type === "mobile"
              ? "#22d3ee, #0ea5e9"
              : project.type === "web"
              ? "#34d399, #10b981"
              : "#6366f1, #818cf8"
          })`,
        }}
      />

      <div className="p-7 relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${cfg.bg} border border-white/[0.06]`}
            >
              <Icon size={18} className={cfg.color} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3
                  className="font-bold text-lg leading-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  {project.title}
                </h3>
                {project.highlight && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-[10px] font-semibold">
                    <Star size={9} fill="currentColor" />
                    Featured
                  </span>
                )}
              </div>
              <p
                className="text-xs font-medium mt-0.5"
                style={{ color: "var(--text-muted)" }}
              >
                {project.subtitle}
              </p>
            </div>
          </div>
          <span
            className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.color} border border-white/[0.06]`}
          >
            {cfg.label}
          </span>
        </div>

        {/* Description */}
        <p
          className="text-sm leading-relaxed mb-5"
          style={{ color: "var(--text-secondary)" }}
        >
          {project.description}
        </p>

        {/* Features */}
        <div className="mb-5">
          <p
            className="text-xs font-semibold tracking-wider uppercase mb-2"
            style={{ color: "var(--text-muted)" }}
          >
            Key Features
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.features.map((f) => (
              <span
                key={f}
                className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06]"
                style={{ color: "var(--text-secondary)" }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Tech badges */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className={`text-xs px-2.5 py-1 rounded-full font-mono font-medium ${cfg.bg} ${cfg.color}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs px-4 py-2"
              id={`project-github-${project.id}`}
            >
              <GithubIcon size={14} />
              GitHub
            </a>
          ) : null}
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs px-4 py-2"
              id={`project-demo-${project.id}`}
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          ) : null}
          {!project.githubUrl && !project.demoUrl && (
            <span className="text-xs px-4 py-2 rounded-lg border border-white/[0.05] text-slate-600 cursor-default">
              Private / Internal
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <SectionWrapper id="projects" className="bg-[#0d1117]/60">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mb-4 inline-flex">Projects</span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-4"
            style={{ color: "var(--text-primary)" }}
          >
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            A selection of real-world projects spanning AI systems, mobile apps,
            and full-stack web applications.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/sanuth2001"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
            id="projects-github-link"
          >
            <GithubIcon size={16} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
