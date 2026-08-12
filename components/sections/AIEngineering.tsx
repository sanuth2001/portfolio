"use client";

import { motion } from "framer-motion";
import { Bot, Sparkles, Zap, ArrowRight } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { aiCapabilities } from "@/lib/data";

const iconMap = {
  bot: Bot,
  sparkles: Sparkles,
  zap: Zap,
};

const capabilityColors = [
  {
    gradient: "from-violet-500/15 to-indigo-500/5",
    border: "border-violet-500/20",
    icon: "text-violet-400",
    iconBg: "bg-violet-500/15",
    dot: "bg-violet-400",
    glow: "rgba(167,139,250,0.08)",
  },
  {
    gradient: "from-indigo-500/15 to-cyan-500/5",
    border: "border-indigo-500/20",
    icon: "text-indigo-400",
    iconBg: "bg-indigo-500/15",
    dot: "bg-indigo-400",
    glow: "rgba(99,102,241,0.08)",
  },
  {
    gradient: "from-cyan-500/15 to-emerald-500/5",
    border: "border-cyan-500/20",
    icon: "text-cyan-400",
    iconBg: "bg-cyan-500/15",
    dot: "bg-cyan-400",
    glow: "rgba(34,211,238,0.08)",
  },
];

// Architecture flow nodes
const flowNodes = [
  { label: "User", emoji: "👤", color: "text-slate-300", bg: "bg-slate-800/60 border-slate-700/40" },
  { label: "AI Agent", emoji: "🤖", color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/25" },
  { label: "MCP / Tools", emoji: "⚙️", color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/25" },
  { label: "APIs", emoji: "🔌", color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/25" },
  { label: "Database", emoji: "🗄️", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/25" },
  { label: "Response", emoji: "💬", color: "text-slate-300", bg: "bg-slate-800/60 border-slate-700/40" },
];

export default function AIEngineering() {
  return (
    <SectionWrapper id="ai-engineering">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mb-4 inline-flex">
            <Bot size={12} />
            AI Engineering
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-4"
            style={{ color: "var(--text-primary)" }}
          >
            AI &{" "}
            <span className="gradient-text">Agent Engineering</span>
          </h2>
          <p
            className="mt-4 max-w-2xl mx-auto text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Beyond traditional web development — engineering intelligent autonomous
            systems, AI-powered applications, and agentic workflows.
          </p>
        </div>

        {/* Capability cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {aiCapabilities.map((cap, i) => {
            const cfg = capabilityColors[i];
            const IconComponent = iconMap[cap.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`relative glass rounded-2xl p-7 border ${cfg.border} group overflow-hidden`}
              >
                {/* BG gradient on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${cfg.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-400`}
                />

                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${cfg.iconBg} border border-white/[0.06]`}
                    style={{
                      boxShadow: `0 0 20px ${cfg.glow}`,
                    }}
                  >
                    <IconComponent size={22} className={cfg.icon} />
                  </div>

                  <h3
                    className="text-lg font-bold mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {cap.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {cap.description}
                  </p>

                  <ul className="space-y-2">
                    {cap.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Architecture diagram */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 border border-indigo-500/15"
        >
          <div className="text-center mb-8">
            <p
              className="text-xs font-semibold tracking-wider uppercase mb-2"
              style={{ color: "var(--text-muted)" }}
            >
              Agent Architecture
            </p>
            <h3
              className="text-lg font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              How My AI Agents Work
            </h3>
          </div>

          {/* Flow diagram */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-0">
            {flowNodes.map((node, i) => (
              <div key={node.label} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.06, transition: { duration: 0.15 } }}
                  className={`flex flex-col items-center gap-2 px-4 py-3 rounded-xl border ${node.bg} cursor-default w-28 text-center`}
                >
                  <span className="text-xl">{node.emoji}</span>
                  <span className={`text-xs font-semibold ${node.color}`}>
                    {node.label}
                  </span>
                </motion.div>

                {/* Arrow connector */}
                {i < flowNodes.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.1 }}
                    className="hidden md:flex items-center px-1"
                  >
                    <ArrowRight size={16} className="text-slate-600" />
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Labels row */}
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {[
              "Real-time voice interaction",
              "Autonomous tool execution",
              "Dynamic MCP orchestration",
              "LangGraph workflows",
              "Claude AI reasoning",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
