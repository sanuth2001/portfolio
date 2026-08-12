"use client";

import { motion } from "framer-motion";
import { Code2, Brain, Smartphone, Cloud, CheckCircle2 } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";

const expertiseAreas = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building scalable web applications end-to-end with React/Next.js frontends and Spring Boot/Node.js backends.",
    color: "indigo",
    gradient: "from-indigo-500/20 to-indigo-600/5",
    border: "border-indigo-500/20",
    iconColor: "text-indigo-400",
  },
  {
    icon: Brain,
    title: "AI & Agent Systems",
    description:
      "Engineering real-time AI agents with MCP orchestration, voice interaction, and autonomous tool execution.",
    color: "violet",
    gradient: "from-violet-500/20 to-violet-600/5",
    border: "border-violet-500/20",
    iconColor: "text-violet-400",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Creating cross-platform iOS and Android applications using React Native, Flutter, and Expo.",
    color: "cyan",
    gradient: "from-cyan-500/20 to-cyan-600/5",
    border: "border-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Managing Kubernetes workloads, CI/CD pipelines, and cloud-native deployments in production environments.",
    color: "emerald",
    gradient: "from-emerald-500/20 to-emerald-600/5",
    border: "border-emerald-500/20",
    iconColor: "text-emerald-400",
  },
];

const highlights = [
  "Full-stack web applications with React, Next.js, Spring Boot & Node.js",
  "AI-powered applications and intelligent chatbot systems",
  "Conversational AI agents with real-time voice interaction",
  "MCP orchestration and autonomous tool execution",
  "Mobile applications for iOS and Android platforms",
  "RESTful API design and integration",
  "Kubernetes workload monitoring and management",
  "Cloud-native application deployment",
];

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="section-label mb-4 inline-flex">About Me</span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-4"
            style={{ color: "var(--text-primary)" }}
          >
            Building Real-World{" "}
            <span className="gradient-text">Engineering Solutions</span>
          </h2>
          <p
            className="mt-4 max-w-2xl mx-auto text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            A passionate Software Engineer with hands-on experience across
            the full software development lifecycle.
          </p>
        </div>

        {/* Bio + Highlights */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16 items-start">
          {/* Bio */}
          <div>
            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: "var(--text-secondary)" }}
            >
              I&apos;m a Software Engineer passionate about building products
              that make a real difference. My work spans full-stack web
              development, AI-powered applications, mobile development, and
              cloud infrastructure — giving me a broad perspective on how
              modern software systems are built end-to-end.
            </p>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--text-secondary)" }}
            >
              At CodeGen International, I engineer real-time conversational AI
              agents with dynamic MCP orchestration, implement voice-enabled AI
              interactions, and build full-stack applications across web and
              mobile platforms. I thrive in fast-paced Agile environments where
              quality and delivery both matter.
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              My goal is to work at the intersection of software engineering
              and AI — building intelligent, scalable systems that push the
              boundaries of what software can do.
            </p>
          </div>

          {/* Highlights */}
          <div className="glass rounded-2xl p-6">
            <h3
              className="text-sm font-semibold mb-5 tracking-wider uppercase"
              style={{ color: "var(--color-primary-light)" }}
            >
              Hands-On Experience With
            </h3>
            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <CheckCircle2
                    size={16}
                    className="text-indigo-400 mt-0.5 shrink-0"
                  />
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Expertise cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {expertiseAreas.map((area, i) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative glass rounded-2xl p-6 border ${area.border} group cursor-default overflow-hidden`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${area.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`}
                />
                <div className="relative z-10">
                  <div
                    className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center bg-white/[0.05] border border-white/[0.08]`}
                  >
                    <Icon size={20} className={area.iconColor} />
                  </div>
                  <h3
                    className="font-semibold text-sm mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {area.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {area.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
