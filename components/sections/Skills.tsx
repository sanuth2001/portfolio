"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Monitor,
  Server,
  Database,
  Settings,
  Brain,
} from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { skills, skillCategories, type SkillCategory } from "@/lib/data";

const categoryConfig: Record<
  SkillCategory,
  { icon: React.ComponentType<{ size?: number; className?: string }>; color: string; bg: string; border: string }
> = {
  Languages: {
    icon: Code,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },
  Frontend: {
    icon: Monitor,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  Backend: {
    icon: Server,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  Databases: {
    icon: Database,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  "DevOps & Tools": {
    icon: Settings,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
  },
  "AI & Automation": {
    icon: Brain,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | "All">(
    "All"
  );

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const allCategories: Array<SkillCategory | "All"> = [
    "All",
    ...skillCategories,
  ];

  return (
    <SectionWrapper
      id="skills"
      className="bg-[#0d1117]/60"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-label mb-4 inline-flex">Technical Skills</span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-4"
            style={{ color: "var(--text-primary)" }}
          >
            My Tech{" "}
            <span className="gradient-text">Stack</span>
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Technologies and tools I use to build production software systems.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {allCategories.map((cat) => {
            const isActive = activeCategory === cat;
            const config =
              cat !== "All" ? categoryConfig[cat as SkillCategory] : null;
            const Icon = config?.icon;
            return (
              <button
                key={cat}
                id={`skill-tab-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300"
                    : "bg-white/[0.03] border-white/[0.06] text-slate-500 hover:text-slate-300 hover:border-white/[0.12]"
                }`}
              >
                {Icon && <Icon size={13} className={isActive ? "text-indigo-400" : ""} />}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const config = categoryConfig[skill.category];
              const Icon = config.icon;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  whileHover={{ y: -3, transition: { duration: 0.15 } }}
                  className={`glass rounded-xl p-4 flex flex-col items-center gap-2 text-center group cursor-default border ${config.border} hover:border-opacity-60 transition-all`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${config.bg}`}
                  >
                    <Icon size={17} className={config.color} />
                  </div>
                  <span
                    className="text-xs font-medium leading-tight"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {skill.name}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Category overview */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat, i) => {
            const config = categoryConfig[cat];
            const Icon = config.icon;
            const count = skills.filter((s) => s.category === cat).length;
            return (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-4 flex items-center gap-4"
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.bg} shrink-0`}
                >
                  <Icon size={18} className={config.color} />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {cat}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {count} technologies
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
